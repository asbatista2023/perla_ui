app_name = "perla_ui"
app_title = "Grupo Perla · Diseño"
app_publisher = "Grupo Perla"
app_description = "Apariencia opcional para el escritorio de Grupo Perla"
app_email = ""
app_license = "Proprietary"
required_apps = ["frappe", "erpnext"]

app_include_css = ["/assets/perla_ui/css/perla_ui.css?v=0.7.8"]
app_include_js = ["/assets/perla_ui/js/compact_graphs.js?v=0.7.8","/assets/perla_ui/js/perla_ui.2a7c364ba2a5.js"]

pdf_body_html = "perla_ui.language.pdf_body_html"
before_request = ["perla_ui.language.before_request"]

doc_events = {dt: {"before_print": "perla_ui.language.before_print"} for dt in ("Sales Invoice", "Purchase Invoice", "Quotation")}

jinja = {"methods": ["perla_ui.language.perla_hide_duplicate_number"]}

# Catalog and desktop additions; preserve the existing language and payment hooks.
app_include_css += ["/assets/perla_ui/css/desktop.css?v=0.7.8"]
doctype_js = {"Perla Catalog Settings": "public/js/catalog_desk.js", "Perla Catalog Request": "public/js/catalog_desk.js"}
doc_events["Perla Catalog Settings"] = {"validate": "perla_ui.catalog.settings_validate"}
doc_events["User"] = {"on_update": "perla_ui.catalog.user_changed"}
has_permission = {"Perla Catalog Request": "perla_ui.catalog.request_permission"}
permission_query_conditions = {"Perla Catalog Request": "perla_ui.catalog.request_query"}
notification_skip_email_types = ["Perla Catalog"]

app_include_js += ["/assets/perla_ui/js/catalog_share.js?v=0.7.8"]
app_include_css += ["/assets/perla_ui/css/catalog_share.css?v=0.7.8"]

doc_events['Quotation'].update({'before_submit':'perla_ui.catalog_quotes.before_submit','before_cancel':'perla_ui.catalog_quotes.before_cancel','on_cancel':'perla_ui.catalog_quotes.on_cancel','on_update_after_submit':'perla_ui.catalog_quotes.after_submit_update'})
doc_events['Sales Invoice']['validate']='perla_ui.catalog_quotes.validate_invoice'

doctype_js['Quotation'] = 'public/js/catalog_desk.js'

app_include_js += ["/assets/perla_ui/js/overview.7604de9d32c5.js"]
app_include_css += ["/assets/perla_ui/css/overview.css?v=0.7.8"]

app_include_js += ['/assets/perla_ui/js/report_explorer.js?v=0.7.8']
app_include_css += ['/assets/perla_ui/css/report_explorer.css?v=0.7.8']

app_include_js += ['/assets/perla_ui/js/inventory_reports.js?v=0.7.8']
app_include_css += ['/assets/perla_ui/css/inventory_reports.css?v=0.7.8']

# Approved quotations: transactional PDF queue, no historical batch.
doc_events['Quotation']['on_submit'] = 'perla_ui.quotation_mail.on_submit'
app_include_js += ['/assets/perla_ui/js/quotation_mail.js?v=0.7.8']

# Access controls for dedicated treasury identities.
auth_hooks = list(globals().get("auth_hooks", [])) + ["perla_ui.treasury_gate.request_allowed"]

on_session_creation = [*([on_session_creation] if isinstance(globals().get("on_session_creation"), str) else globals().get("on_session_creation", [])), "perla_ui.admin_desk.after_login"]
