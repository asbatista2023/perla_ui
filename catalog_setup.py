"""Additive, idempotent setup. Never overwrites unrelated DocTypes."""
import frappe

SETTINGS = 'Perla Catalog Settings'
REQUEST = 'Perla Catalog Request'
OWNER = 'Grupo Perla Catalog 0.6.1'
PREVIOUS_OWNER = 'Grupo Perla Catalog 0.6.0'
PREVIOUS_FIELDS = {'Perla Catalog Product': [('item_code', 'Link', 'Item'), ('public_name', 'Data', ''), ('public_description', 'Small Text', '')], 'Perla Catalog Line': [('item_code', 'Link', 'Item'), ('item_name', 'Data', ''), ('qty', 'Float', ''), ('uom', 'Link', 'UOM'), ('currency', 'Link', 'Currency'), ('rate', 'Currency', 'currency'), ('amount', 'Currency', 'currency')], 'Perla Catalog Settings': [('enabled', 'Check', ''), ('store_name', 'Data', ''), ('company', 'Link', 'Company'), ('warehouse', 'Link', 'Warehouse'), ('price_list', 'Link', 'Price List'), ('public_contact', 'Small Text', ''), ('products', 'Table', 'Perla Catalog Product'), ('manual_conversion_rate', 'Float', '')], 'Perla Catalog Request': [('status', 'Select', 'New\nIn Review\nDraft Created\nAwaiting Approval\nApproved\nQuotation Cancelled'), ('assigned_to', 'Link', 'User'), ('customer_name', 'Data', ''), ('email', 'Data', ''), ('phone', 'Data', ''), ('address', 'Small Text', ''), ('tax_id', 'Data', ''), ('notes', 'Small Text', ''), ('company', 'Link', 'Company'), ('warehouse', 'Link', 'Warehouse'), ('price_list', 'Link', 'Price List'), ('currency', 'Link', 'Currency'), ('items', 'Table', 'Perla Catalog Line'), ('total', 'Currency', 'currency'), ('payload_hash', 'Data', ''), ('sales_invoice', 'Link', 'Sales Invoice'), ('quotation', 'Link', 'Quotation'), ('approved_by', 'Link', 'User'), ('approved_on', 'Datetime', ''), ('approved_hash', 'Data', '')]}
LEGACY_OWNER = 'Grupo Perla Catalog 0.5.9'
LEGACY_FIELDS = {'Perla Catalog Product': [('item_code', 'Link', 'Item'), ('public_name', 'Data', ''), ('public_description', 'Small Text', '')], 'Perla Catalog Line': [('item_code', 'Link', 'Item'), ('item_name', 'Data', ''), ('qty', 'Float', ''), ('uom', 'Link', 'UOM'), ('currency', 'Link', 'Currency'), ('rate', 'Currency', 'currency'), ('amount', 'Currency', 'currency')], 'Perla Catalog Settings': [('enabled', 'Check', ''), ('store_name', 'Data', ''), ('company', 'Link', 'Company'), ('warehouse', 'Link', 'Warehouse'), ('price_list', 'Link', 'Price List'), ('public_contact', 'Small Text', ''), ('products', 'Table', 'Perla Catalog Product')], 'Perla Catalog Request': [('status', 'Select', 'New\nIn Review\nDraft Created'), ('assigned_to', 'Link', 'User'), ('customer_name', 'Data', ''), ('email', 'Data', ''), ('phone', 'Data', ''), ('address', 'Small Text', ''), ('tax_id', 'Data', ''), ('notes', 'Small Text', ''), ('company', 'Link', 'Company'), ('warehouse', 'Link', 'Warehouse'), ('price_list', 'Link', 'Price List'), ('currency', 'Link', 'Currency'), ('items', 'Table', 'Perla Catalog Line'), ('total', 'Currency', 'currency'), ('payload_hash', 'Data', ''), ('sales_invoice', 'Link', 'Sales Invoice')]}


V061_FIELDS = {'Perla Catalog Product': [('item_code', 'Link', 'Item'), ('public_name', 'Data', ''), ('public_description', 'Small Text', '')], 'Perla Catalog Line': [('item_code', 'Link', 'Item'), ('item_name', 'Data', ''), ('qty', 'Float', ''), ('uom', 'Link', 'UOM'), ('currency', 'Link', 'Currency'), ('rate', 'Currency', 'currency'), ('amount', 'Currency', 'currency'), ('warehouse', 'Link', 'Warehouse')], 'Perla Catalog Warehouse': [('warehouse', 'Link', 'Warehouse')], 'Perla Catalog Settings': [('enabled', 'Check', ''), ('store_name', 'Data', ''), ('company', 'Link', 'Company'), ('warehouse', 'Link', 'Warehouse'), ('price_list', 'Link', 'Price List'), ('public_contact', 'Small Text', ''), ('products', 'Table', 'Perla Catalog Product'), ('manual_conversion_rate', 'Float', ''), ('warehouse_mode', 'Select', 'Single\nSelected\nAll'), ('warehouses', 'Table', 'Perla Catalog Warehouse'), ('show_out_of_stock', 'Check', ''), ('opening_hours', 'Small Text', ''), ('delivery_methods', 'Small Text', '')], 'Perla Catalog Request': [('status', 'Select', 'New\nIn Review\nDraft Created\nAwaiting Approval\nApproved\nQuotation Cancelled'), ('assigned_to', 'Link', 'User'), ('customer_name', 'Data', ''), ('email', 'Data', ''), ('phone', 'Data', ''), ('address', 'Small Text', ''), ('tax_id', 'Data', ''), ('notes', 'Small Text', ''), ('company', 'Link', 'Company'), ('warehouse', 'Link', 'Warehouse'), ('price_list', 'Link', 'Price List'), ('currency', 'Link', 'Currency'), ('items', 'Table', 'Perla Catalog Line'), ('total', 'Currency', 'currency'), ('payload_hash', 'Data', ''), ('sales_invoice', 'Link', 'Sales Invoice'), ('quotation', 'Link', 'Quotation'), ('approved_by', 'Link', 'User'), ('approved_on', 'Datetime', ''), ('approved_hash', 'Data', ''), ('warehouse_scope', 'Small Text', '')]}

def field(name, label, kind='Data', **kw):
    return dict(fieldname=name, label=label, fieldtype=kind, **kw)


def definitions():
    internal = [dict(role='Perla Catalog User', read=1, report=1), dict(role='System Manager', read=1, report=1)]
    return [
      dict(name='Perla Catalog Product', istable=1, fields=[
        field('item_code', 'Product', 'Link', options='Item', reqd=1, in_list_view=1),
        field('public_name', 'Public name', in_list_view=1),
        field('public_description', 'Public description', 'Small Text')]),
      dict(name='Perla Catalog Line', istable=1, fields=[
        field('item_code','Product','Link',options='Item',reqd=1,in_list_view=1),
        field('item_name','Product name'), field('qty','Quantity','Float',precision='3',in_list_view=1),
        field('uom','Unit','Link',options='UOM'), field('currency','Currency','Link',options='Currency',default='USD',hidden=1), field('rate','Unit price USD','Currency',options='currency',precision='9',in_list_view=1),
        field('amount','Amount USD','Currency',options='currency',precision='2'),
        field('warehouse','Warehouse','Link',options='Warehouse',read_only=1,in_list_view=1)]),
      dict(name='Perla Catalog Warehouse', istable=1, fields=[field('warehouse','Warehouse','Link',options='Warehouse',reqd=1,in_list_view=1)]),
      dict(name=SETTINGS, issingle=1, permissions=[dict(role='System Manager',read=1,write=1,create=1)], fields=[
        field('enabled','Public catalog enabled','Check',default='0'),
        field('store_name','Store name',default='Grupo Perla',reqd=1),
        field('company','Company','Link',options='Company'),
        field('warehouse','Warehouse','Link',options='Warehouse'),
        field('price_list','USD selling price list','Link',options='Price List',default='Standard Selling',reqd=1),
        field('public_contact','Public contact and opening hours','Small Text'),
        field('products','Published products','Table',options='Perla Catalog Product'),
        field('manual_conversion_rate','Manual rate: company currency per USD','Float',precision='9'),
        field('warehouse_mode','Warehouses to publish','Select',options='Single\nSelected\nAll',default='Single',reqd=1),
        field('warehouses','Selected warehouses','Table',options='Perla Catalog Warehouse'),
        field('show_out_of_stock','Show out-of-stock products','Check',default='1'),
        field('opening_hours','Opening hours','Small Text'),
        field('delivery_methods','Delivery methods','Small Text'),
        field('stock_display','Out-of-stock display','Select',options='Hide\nSoldOut\nNormal'),
        field('opening_schedule','Weekly opening schedule','Small Text',hidden=1),
        field('delivery_options','Delivery options','Small Text',hidden=1)]),
      dict(name=REQUEST, autoname='hash', title_field='customer_name', search_fields='customer_name,email,phone', permissions=internal, fields=[
        field('status','Status','Select',options='New\nIn Review\nDraft Created\nAwaiting Approval\nApproved\nQuotation Cancelled',default='New',in_list_view=1,read_only=1),
        field('assigned_to','Assigned to','Link',options='User',read_only=1),
        field('customer_name','Customer name',reqd=1,in_list_view=1,read_only=1),
        field('email','Email',read_only=1),field('phone','Phone',read_only=1),
        field('address','Address','Small Text',read_only=1),field('tax_id','Tax ID',read_only=1),
        field('notes','Notes','Small Text',read_only=1),
        field('company','Company','Link',options='Company',read_only=1),
        field('warehouse','Warehouse','Link',options='Warehouse',read_only=1),
        field('price_list','Price list','Link',options='Price List',read_only=1),
        field('currency','Currency','Link',options='Currency',default='USD',read_only=1),
        field('items','Requested products','Table',options='Perla Catalog Line',read_only=1),
        field('total','Requested total USD','Currency',options='currency',precision='2',read_only=1,in_list_view=1),
        field('payload_hash','Payload hash',hidden=1,read_only=1),
        field('sales_invoice','Draft invoice','Link',options='Sales Invoice',read_only=1),
        field('quotation','Quotation','Link',options='Quotation',read_only=1,in_list_view=1),
        field('approved_by','Approved by','Link',options='User',read_only=1),
        field('approved_on','Approved on','Datetime',read_only=1),
        field('approved_hash','Approval signature',hidden=1,read_only=1),
        field('warehouse_scope','Requested warehouses','Small Text',read_only=1),
        field('delivery_method','Delivery method','Data',read_only=1)])]


def install():
    had_stock_setting = bool(frappe.db.exists('DocType', SETTINGS) and frappe.get_meta(SETTINGS).has_field('show_out_of_stock'))
    specs = definitions()
    required = {
        'Quotation': ['quotation_to','party_name','items','currency','conversion_rate','grand_total'],
        'Lead': ['first_name','email_id','phone','status'],
        'Sales Invoice': ['customer','items','currency','conversion_rate'],
        'Item Price': ['item_code','price_list_rate','uom','currency','price_list','valid_from','valid_upto','customer','supplier','batch_no'],
        'Notification Type': ['type_name','enabled'],
        'Notification Log': ['for_user','type','document_type','document_name'],
        'Item': ['stock_uom','has_variants','is_sales_item','is_stock_item'],
        'Bin': ['item_code','warehouse','actual_qty','reserved_qty']}
    for doctype, fields in required.items():
        meta = frappe.get_meta(doctype)
        missing = [name for name in fields if not meta.has_field(name)]
        if missing:
            frappe.throw('Esquema incompatible: ' + doctype + ': ' + ', '.join(missing))
    if frappe.db.exists('Role', 'Perla Catalog User') and not frappe.db.exists('DocType', REQUEST) and frappe.db.get_value('DocType', SETTINGS, 'description') not in (OWNER, PREVIOUS_OWNER, LEGACY_OWNER):
        frappe.throw('Ya existe el rol Perla Catalog User sin un catálogo reconocido. Requiere revisión.')
    for dt in ('Quotation','Sales Invoice'):
        name=dt+'-custom_perla_catalog_request'
        if frappe.db.exists('Custom Field', name):
            existing=frappe.get_doc('Custom Field',name)
            if (existing.description not in (OWNER, PREVIOUS_OWNER) or existing.fieldtype != 'Link' or existing.options != REQUEST or not existing.unique or not existing.read_only or not existing.no_copy):
                frappe.throw('Campo existente ajeno al catálogo: '+name)
    # All collision checks precede schema mutation (DDL cannot be rolled back).
    for spec in specs:
        if frappe.db.exists('DocType', spec['name']):
            doc = frappe.get_doc('DocType', spec['name'])
            if doc.description not in (OWNER, PREVIOUS_OWNER, LEGACY_OWNER) or not doc.custom:
                frappe.throw('DocType existente ajeno al catálogo: ' + spec['name'])
            expected = [(f['fieldname'], f['fieldtype'], f.get('options') or '') for f in spec['fields']]
            actual = [(f.fieldname, f.fieldtype, f.options or '') for f in doc.fields]
            if actual not in (expected, V061_FIELDS.get(spec['name']), LEGACY_FIELDS.get(spec['name']), PREVIOUS_FIELDS.get(spec['name'])):
                frappe.throw('Esquema del catálogo modificado; requiere revisión: ' + spec['name'])
    for spec in specs:
        if spec['name'] == REQUEST and not frappe.db.exists('Role', 'Perla Catalog User'):
            frappe.get_doc({'doctype':'Role','role_name':'Perla Catalog User','desk_access':1}).insert(ignore_permissions=True)
        if not frappe.db.exists('DocType', spec['name']):
            frappe.get_doc(dict(doctype='DocType', module='Custom', custom=1, description=OWNER, **spec)).insert(ignore_permissions=True)
        else:
            existing=frappe.get_doc('DocType',spec['name'])
            existing.set('fields',spec['fields'])
            existing.description=OWNER
            existing.save(ignore_permissions=True)
    for dt in ('Quotation','Sales Invoice'):
        if not frappe.db.exists('Custom Field',dt+'-custom_perla_catalog_request'):
            frappe.get_doc(dict(doctype='Custom Field',dt=dt,fieldname='custom_perla_catalog_request',label='Catalog request',fieldtype='Link',options=REQUEST,insert_after='company',read_only=1,no_copy=1,unique=1,description=OWNER)).insert(ignore_permissions=True)
    request = frappe.get_doc('DocType', REQUEST)
    request.set('permissions', specs[-1]['permissions'])
    request.save(ignore_permissions=True)
    if not frappe.db.exists('Notification Type', 'Perla Catalog'):
        frappe.get_doc({'doctype':'Notification Type','type_name':'Perla Catalog', 'enabled':1}).insert(ignore_permissions=True)
    from perla_ui.catalog import user_changed
    for user in frappe.get_all('User', filters={'enabled':1,'user_type':'System User'}, pluck='name'):
        user_changed(frappe.get_doc('User', user))
    conf=frappe.get_doc(SETTINGS)
    if not conf.get('warehouse_mode'):
        frappe.db.set_single_value(SETTINGS, 'warehouse_mode', 'Single')
    if not had_stock_setting or conf.get('show_out_of_stock') is None:
        frappe.db.set_single_value(SETTINGS, 'show_out_of_stock', 1)
    if conf.enabled and frappe.db.get_value('Company',conf.company,'default_currency') != 'USD' and not conf.get('manual_conversion_rate'):
        frappe.db.set_single_value(SETTINGS,'enabled',0)
        print('Antes de volver a habilitar el catálogo, configure la tasa manual de USD a la moneda contable.')
    frappe.clear_cache()
    frappe.db.commit()
    print('Catálogo instalado. Configure empresa, almacén y productos antes de habilitarlo.')


def disable():
    """Rollback keeps all requests but revokes catalog access before old hooks return."""
    if frappe.db.exists('DocType', SETTINGS):
        frappe.db.set_single_value(SETTINGS, 'enabled', 0)
    if frappe.db.exists('DocType', REQUEST):
        doc = frappe.get_doc('DocType', REQUEST)
        if doc.description in (OWNER, PREVIOUS_OWNER, LEGACY_OWNER):
            doc.permissions = [p for p in doc.permissions if p.role == 'System Manager']
            doc.save(ignore_permissions=True)
    frappe.clear_cache()
    frappe.db.commit()
