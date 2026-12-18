"""One transactional email queue entry per newly submitted quotation. No historical sends."""
import hashlib
import html
from contextlib import contextmanager
import frappe

OUTBOX = 'Perla Quotation Delivery'
OWNER = 'Grupo Perla quotation delivery 0.7.8'
LEGACY = 'Grupo Perla - Enviar cotizacion confirmada'


def key(name):
    return 'PQ-' + hashlib.sha256(name.encode()).hexdigest()[:40]


def install():
    if frappe.session.user != 'Administrator':
        frappe.throw('Administrator required', frappe.PermissionError)
    fields = [
        dict(fieldname='quotation', label='Quotation', fieldtype='Link', options='Quotation', unique=1, reqd=1),
        dict(fieldname='recipient', label='Recipient', fieldtype='Data'),
        dict(fieldname='language', label='Language', fieldtype='Select', options='es\nen'),
        dict(fieldname='approved_by', label='Approved by', fieldtype='Link', options='User'),
        dict(fieldname='queue_name', label='Email queue', fieldtype='Data'),
        dict(fieldname='delivery_state', label='Delivery state', fieldtype='Data'),
    ]
    if frappe.db.exists('DocType', OUTBOX):
        doc = frappe.get_doc('DocType', OUTBOX)
        actual = [(f.fieldname, f.fieldtype, f.get('options') or '') for f in doc.fields]
        expected = [(f['fieldname'], f['fieldtype'], f.get('options') or '') for f in fields]
        if doc.description != OWNER or not doc.custom or actual != expected:
            frappe.throw('Existing delivery schema requires review')
    else:
        frappe.get_doc(dict(doctype='DocType', name=OUTBOX, module='Custom', custom=1,
                            description=OWNER, autoname='prompt', fields=fields,
                            permissions=[dict(role='System Manager', read=1)])).insert(ignore_permissions=True)
    # No scans of old quotations, no emails, no changes to existing Notification rules.
    frappe.clear_cache()
    frappe.db.commit()
    return {'installed': OUTBOX, 'historical_emails': 0}


def clean_email(value):
    from frappe.utils import validate_email_address
    value = str(value or '').strip()
    if not value or any(c in value for c in ('\r', '\n', ',', ';', '<', '>')):
        return None
    try:
        return validate_email_address(value, throw=True)
    except frappe.ValidationError:
        return None


def own_legacy(rule):
    from perla_ui.automation import rule_document
    spec = rule_document('Quotation', True)
    scalar = ('channel', 'document_type', 'event', 'condition', 'condition_type', 'subject', 'message', 'message_type', 'attach_print')
    return (rule.name == LEGACY and all(rule.get(k) == spec[k] for k in scalar)
            and len(rule.recipients or []) == 1
            and rule.recipients[0].get('receiver_by_document_field') == 'contact_email'
            and not rule.recipients[0].get('receiver_by_role') and not rule.recipients[0].get('cc')
            and not rule.recipients[0].get('bcc') and not rule.recipients[0].get('condition')
            and not rule.get('send_to_all_assignees') and not rule.get('attach_files')
            and not rule.get('send_system_notification') and not rule.get('print_format')
            and not rule.get('set_property_after_alert') and not rule.get('sender')
            and not rule.get('sender_email'))


def notification_guard(doc):
    """Suppress only the unchanged previous Perla rule for this event, not globally."""
    conflicts = False
    names = frappe.get_all('Notification', filters={'enabled': 1, 'document_type': 'Quotation', 'channel': 'Email'}, pluck='name')
    for name in names:
        rule = frappe.get_doc('Notification', name)
        if rule.event != 'Submit' and not (rule.event == 'Method' and rule.get('method') == 'on_submit'):
            continue
        if own_legacy(rule):
            executed = list(doc.flags.notifications_executed or [])
            if name not in executed:
                executed.append(name)
            doc.flags.notifications_executed = executed
        else:
            conflicts = True
    return conflicts


@contextmanager
def language_context(language):
    previous = getattr(frappe.local, 'perla_approved_email_language', None)
    old_lang = getattr(frappe.local, 'lang', None)
    frappe.local.perla_approved_email_language = language
    from frappe.translate import print_language
    try:
        with print_language(language):
            yield
    finally:
        frappe.local.perla_approved_email_language = previous
        frappe.local.lang = old_lang
        frappe.local.jenv_restricted = None
        frappe.local.jenv_unrestricted = None


def notify(out, state):
    es = out.language != 'en'
    subject = ('Revisar correo de cotización ' if es else 'Review quotation email ') + out.quotation
    # No SMTP diagnostics, credentials or customer addresses in the bell notification.
    frappe.get_doc(dict(doctype='Notification Log', for_user=out.approved_by,
                        from_user=out.approved_by, type='Alert', document_type='Quotation',
                        document_name=out.quotation, subject=html.escape(subject))).insert(ignore_permissions=True)


def mark_failure(out, state):
    previous = out.delivery_state
    out.db_set('delivery_state', state, update_modified=True)
    if previous != state:
        notify(out, state)


def prepare_email(doc, out):
    if out.queue_name:
        return  # Never create another queue for an existing attempt, including SMTP Error.
    email = clean_email(out.recipient)
    if not email:
        mark_failure(out, 'Missing Email')
        return
    frappe.db.savepoint('perla_quote_email')
    try:
        with language_context(out.language):
            pdf = frappe.get_print('Quotation', doc.name, doc=doc, as_pdf=True, no_letterhead=0)
            if not isinstance(pdf, bytes) or not pdf.startswith(b'%PDF'):
                raise ValueError('PDF was not generated')
            es = out.language != 'en'
            subject = ('Cotización aprobada ' if es else 'Approved quotation ') + doc.name + ' · ' + doc.company
            message = ('<p>Hola,</p><p>Adjuntamos su cotización aprobada <strong>{}</strong>.</p><p>Gracias.<br>{}</p>' if es else '<p>Hello,</p><p>Your approved quotation <strong>{}</strong> is attached.</p><p>Thank you.<br>{}</p>').format(html.escape(doc.name), html.escape(doc.company))
            queue = frappe.sendmail(recipients=[email], subject=subject, message=message,
                                    attachments=[{'fname': 'Quotation-' + hashlib.sha256(doc.name.encode()).hexdigest()[:12] + '.pdf', 'fcontent': pdf}],
                                    reference_doctype='Quotation', reference_name=doc.name,
                                    delayed=True, now=False, queue_separately=False, is_notification=True)
            if not queue or not queue.name:
                raise ValueError('No email queue was created')
            # Native Frappe alerts Email Queue.owner if SMTP exhausts its retries.
            queue.db_set('owner', out.approved_by, update_modified=False)
            out.db_set({'queue_name': queue.name, 'delivery_state': 'Queued'}, update_modified=True)
    except Exception:
        # PDF/queue failure cannot leave a half-created queue or undo seller approval.
        # A transaction-fatal DB error still propagates if savepoint rollback fails.
        frappe.db.rollback(save_point='perla_quote_email')
        out.reload()
        mark_failure(out, 'Preparation Error')


def on_submit(doc, method=None):
    if frappe.flags.in_import or frappe.flags.in_patch or frappe.flags.in_install:
        return
    if doc.docstatus != 1:
        return
    # Submit permissions are enforced by the normal Quotation lifecycle.
    frappe.db.sql('SELECT name FROM `tabQuotation` WHERE name=%s FOR UPDATE', (doc.name,))
    conflict = notification_guard(doc)
    if frappe.db.exists(OUTBOX, key(doc.name)):
        return
    from perla_ui.language import user_language
    out = frappe.get_doc(dict(doctype=OUTBOX, name=key(doc.name), quotation=doc.name,
                              recipient=doc.get('contact_email') or '', language=user_language(),
                              approved_by=frappe.session.user, delivery_state='Pending'))
    out.insert(ignore_permissions=True)
    if conflict:
        mark_failure(out, 'Notification Conflict')
    else:
        prepare_email(doc, out)
    if not out.queue_name:
        frappe.msgprint(frappe._('Quotation approved. Review the email delivery status.'), indicator='orange')


def current_status(out):
    state = out.delivery_state
    if out.queue_name:
        native = frappe.db.get_value('Email Queue', out.queue_name, 'status')
        state = {'Not Sent': 'Queued', 'Partially Sent': 'Queued', 'Sending': 'Sending', 'Sent': 'Sent', 'Error': 'Error'}.get(native, 'History Unavailable')
    return {'state': state, 'recipient': out.recipient, 'language': out.language,
            'can_prepare': not bool(out.queue_name) and state in ('Missing Email', 'Preparation Error'),
            'quotation': out.quotation}


def authorized_quote(quotation, submit=False):
    from perla_ui.overview import internal
    internal()
    doc = frappe.get_doc('Quotation', quotation)
    doc.check_permission('read')
    if submit:
        doc.check_permission('write')
        doc.check_permission('submit')
        if doc.docstatus != 1:
            frappe.throw(frappe._('Only approved quotations can be emailed.'))
    return doc


@frappe.whitelist(methods=['GET'])
def status(quotation):
    authorized_quote(quotation)
    if not frappe.db.exists(OUTBOX, key(quotation)):
        return {'state': 'Not Tracked', 'can_prepare': False}
    return current_status(frappe.get_doc(OUTBOX, key(quotation)))


@frappe.whitelist(methods=['POST'])
def retry(quotation, recipient=None):
    doc = authorized_quote(quotation, submit=True)
    frappe.db.sql('SELECT name FROM `tabQuotation` WHERE name=%s FOR UPDATE', (quotation,))
    if not frappe.db.exists(OUTBOX, key(quotation)):
        frappe.throw(frappe._('This quotation has no automatic delivery record.'))
    out = frappe.get_doc(OUTBOX, key(quotation))
    if out.queue_name:
        return current_status(out)
    if out.delivery_state not in ('Missing Email', 'Preparation Error'):
        frappe.throw(frappe._('Review the existing notification rules before retrying.'))
    if notification_guard(doc):
        mark_failure(out, 'Notification Conflict')
        return current_status(out)
    if recipient is not None:
        email = clean_email(recipient)
        if not email:
            frappe.throw(frappe._('Enter one valid customer email address.'))
        out.db_set('recipient', email, update_modified=True)
    prepare_email(doc, out)
    return current_status(out)
