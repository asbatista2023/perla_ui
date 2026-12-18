/* One persisted user preference. Only application literals are translated. */
(() => {
 'use strict';
 const catalog={"Inicio": "Home", "Inicio Grupo Perla": "Grupo Perla Home", "Inicio de sesión": "User account", "Inicio ↗": "Home ↗", "Inventario": "Inventory", "Venta": "Sales", "Ventas": "Sales", "Compra": "Purchases", "Compras": "Purchases", "Cuentas": "Accounts", "Reporte": "Reports", "Reportes": "Reports", "Más": "More", "Configuración": "Settings", "Idioma": "Language", "Facturación": "Invoicing", "Contabilidad": "Accounting", "Divisas": "Currencies", "Contactos": "Contacts", "Proveedores": "Suppliers", "Productos": "Products", "Cotizaciones": "Quotations", "Almacén": "Warehouse", "Módulo de Grupo Perla": "Grupo Perla Module", "GRUPO PERLA · GESTIÓN COMERCIAL": "GRUPO PERLA · BUSINESS MANAGEMENT", "Navegación principal": "Main navigation", "Existencias": "Stock levels", "Movimientos de inventario": "Stock movements", "Compras y ventas": "Purchases and sales", "Finanzas y activos": "Finance and assets", "Activos fijos": "Fixed assets", "Base de datos": "Master data", "Clientes": "Customers", "Usuarios": "Users", "Sin permiso para este módulo": "You do not have access to this module", "Módulos y herramientas": "Modules and tools", "Cerrar barra lateral": "Close sidebar", "Navegación inferior": "Bottom navigation", "factura": "invoice", "facturas": "invoices", "Calculando…": "Calculating…", "No disponible": "Unavailable", "Resumen de facturas": "Invoice summary", "Estado de las facturas": "Invoice status", "Todas": "All", "Por cobrar": "Receivable", "Por pagar": "Payable", "Pagadas": "Paid", "Reintentar": "Retry", "Serie ": "Series ", "Gastos": "Expenses", "Utilidad": "Profit", "Utilidades": "Profit", "Distribución de las ventas · ": "Sales breakdown · ", "Sin fecha": "No date", "Proveedor": "Supplier", "Factura de compra": "Purchase invoice", "Cliente": "Customer", "Cotización": "Quotation", "Factura": "Invoice", "Tasa manual: 1 ": "Manual exchange rate: 1 ", "moneda de pago": "payment currency", "Importe del pago (": "Payment amount (", "Se descontará de la factura: ": "Amount applied to the invoice: ", "Saldo restante estimado: ": "Estimated remaining balance: ", "Cobro con tasa manual": "Receive payment with a manual rate", "Pago con tasa manual": "Make payment with a manual rate", "Tipo de pago": "Payment type", "Moneda del pago": "Payment currency", "Tasa manual": "Manual exchange rate", "Tasa manual adicional: 1 ": "Additional manual exchange rate: 1 ", "Importe del pago": "Payment amount", "Cuenta que recibe el dinero": "Receiving account", "Cuenta de la que sale el dinero": "Paying account", "Forma de pago": "Payment method", "Fecha del pago": "Payment date", "Referencia / comprobante": "Reference / receipt", "Obligatoria para cuentas bancarias.": "Required for bank accounts.", "Notas": "Notes", "Revisar pago": "Review payment", "Validando conversión y saldo…": "Validating conversion and balance…", "Respuesta incompleta": "Incomplete response", "Revisar ": "Review ", "cobro": "receipt", "pago": "payment", " y tasa": " and exchange rate", "Confirmar registro": "Confirm entry", "El saldo cambió; vuelve a revisar": "The balance changed; review it again", "Sin identificador": "Missing identifier", "Confirmación pendiente": "Confirmation pending", "Pago y tasa registrados. Saldo actualizado.": "Payment and exchange rate recorded. Balance updated.", "Revisa la entrada ": "Review entry ", " antes de repetir el pago.": " before repeating the payment.", "Revisar entrada": "Review entry", "Abrir / editar": "Open / edit", "Abrir factura": "Open invoice", "Añadir pago": "Add payment", "Vista previa / imprimir": "Preview / print", "Historial": "History", "Válida hasta ": "Valid until ", "Vence el ": "Due on ", "Selecciona primero la empresa y ": "First select the company and ", "Producto": "Product", "Cantidad": "Quantity", "Precio unitario (": "Unit price (", "Si lo dejas vacío, se utiliza el precio de ERPNext.": "Leave blank to use the ERPNext price.", "Consultando disponibilidad por almacén…": "Checking availability by warehouse…", "Disponibilidad por almacén": "Availability by warehouse", " disponibles": " available", "Existencia: ": "On hand: ", " · Reservado: ": " · Reserved: ", "Editar producto": "Edit product", "Añadir producto": "Add product", "Aplicar cambios": "Apply changes", "Gráficas de reportes": "Report charts", "Total de Ventas": "Total Sales", "Ventas, gastos y utilidad": "Sales, expenses and profit", "Cargando las cifras del panel…": "Loading dashboard figures…", "Cuentas por cobrar": "Accounts receivable", "Cargando saldos por cliente…": "Loading customer balances…", "No hay saldos pendientes.": "No outstanding balances.", "Sin nombre": "Unnamed", "Saldo pendiente · ": "Outstanding balance · ", "Actualizar gráfica": "Refresh chart", "Volver al modelo Simple": "Back to the Simple layout", "Serie de numeración": "Numbering series", "Empresa": "Company", "Artículos": "Items", "+ Añadir producto": "+ Add product", "Editar tabla de artículos": "Edit items table", "Almacén y movimiento de inventario": "Warehouse and stock movement", "Notas y condiciones": "Notes and terms", "Opcional": "Optional", "Totales": "Totals", "Cobros": "Receipts", "Pagos": "Payments", "Continuar → Revisar": "Continue → Review", "Modelo completo de ERPNext": "Full ERPNext form", "Nueva ": "New ", "Vencimiento pendiente": "Due date not set", "Selecciona la empresa": "Select the company", "Seleccionar ": "Select ", "Añade los artículos de este documento.": "Add the items for this document.", "1 · Editar": "1 · Edit", "Documento": "Document", "2 · Revisar y confirmar": "2 · Review and confirm", "Vista previa": "Preview", "Subtotal": "Subtotal", "Total": "Total", "Crear factura de venta": "Create sales invoice", "Documento anulado.": "Document cancelled.", "Saldo pendiente": "Outstanding balance", "Liquidada · Sin saldo pendiente": "Settled · No outstanding balance", "Pago completo": "Full payment", "Pago parcial": "Partial payment", "Ver pagos registrados": "View recorded payments", "Consultando pagos…": "Loading payments…", "Movimiento completo: ": "Full transaction: ", "Borrador · Sin consecutivo asignado": "Draft · Number not assigned", "Sin seleccionar": "Not selected", "Volver a editar": "Back to editing", "Guardar borrador": "Save draft", "Confirmar documento": "Confirm document", "Correo del cliente: ": "Customer email: ", "Comprobando envío automático…": "Checking automatic delivery…", "Abrir impresión / PDF": "Open print / PDF", "Edición de ": "Editing ", "Editar": "Edit", "Distribución": "Breakdown", "Sin datos para representar.": "No data to display.", "Sin valores positivos para esta gráfica.": "No positive values for this chart.", "Gráfica de pastel: ": "Pie chart: ", "Facturas de venta y seguimiento de cobros.": "Sales invoices and payment tracking.", "Facturas de compra y gestión de proveedores.": "Purchase invoices and supplier management.", "Entradas de pago, cobros y pagos.": "Payment entries, receipts and payments.", "Consulta y registro de tasas de cambio.": "View and record exchange rates.", "Clientes y sus datos comerciales.": "Customers and their business details.", "Proveedores y relaciones de compra.": "Suppliers and purchasing relationships.", "Catálogo de productos y referencias.": "Product catalogue and references.", "Entradas, salidas y movimientos de mercancías.": "Incoming, outgoing and stock movements.", "Propuestas comerciales y seguimiento de ventas.": "Quotations and sales tracking.", "Existencias y mercancías.": "Stock levels and goods.", "Ventas, gastos, utilidad e inventario.": "Sales, expenses, profit and inventory.", "Consulta y análisis de la información.": "View and analyse information.", "Indicadores y resultados del negocio.": "Business indicators and results.", "Productos, existencias y movimientos.": "Products, stock levels and movements.", "Cuentas y operaciones del negocio.": "Business accounts and operations.", "Clientes, cotizaciones y facturas.": "Customers, quotations and invoices.", "Proveedores y documentos de compra.": "Suppliers and purchasing documents.", "Gestión y herramientas de tu negocio.": "Management and tools for your business.", "Tipo de factura no compatible.": "Unsupported invoice type.", "El resumen no está disponible con filtros de tablas de detalle.": "The summary is unavailable with child-table filters.", "No se recibió el resumen completo.": "The complete summary was not received.", "No se pudo validar el importe o su moneda.": "The amount or its currency could not be validated.", "No se pudo aplicar el filtro. Puedes utilizar los filtros de la lista.": "The filter could not be applied. You can use the list filters.", "No se pudieron calcular los totales con estos filtros. La lista sigue disponible.": "Totals could not be calculated with these filters. The list remains available.", "Facturas confirmadas, sin anuladas ni devoluciones · Según los filtros de fecha y contacto · Pendiente: saldo por liquidar.": "Submitted invoices, excluding cancellations and returns · Based on date and contact filters · Pending: outstanding balance.", "No se pudo consultar la moneda base de la empresa.": "The company base currency could not be retrieved.", "Indica la moneda, la tasa manual y el importe para ver la conversión.": "Enter the currency, manual rate and amount to see the conversion.", "Necesaria cuando la moneda base de la empresa es distinta de las dos monedas del pago.": "Required when the company base currency differs from both payment currencies.", "Debe ser una cuenta de la empresa en la moneda del pago.": "Must be a company account in the payment currency.", "Introduce una tasa y un importe mayores que cero.": "Enter a rate and amount greater than zero.", "El importe convertido supera el saldo pendiente.": "The converted amount exceeds the outstanding balance.", "No se confirmó el resultado. Revisa el saldo y las entradas de pago antes de repetir.": "The result was not confirmed. Check the balance and payment entries before repeating.", "No se pudo preparar el pago. Revisa los datos indicados. No se ha enviado ningún registro de pago.": "The payment could not be prepared. Check the details. No payment entry was sent.", "Sin existencias registradas en los almacenes que puedes consultar.": "No stock recorded in the warehouses you can access.", "Existencia menos reserva física, en la unidad de inventario. Se vuelve a validar al confirmar.": "On-hand stock minus physical reservations, in the stock unit. Validated again on submission.", "No se pudo consultar el inventario con tus permisos. Puedes continuar y ERPNext validará el movimiento.": "Your permissions did not allow a stock lookup. You can continue; ERPNext will validate the movement.", "Selecciona un producto, una cantidad mayor que cero y un precio válido.": "Select a product, a quantity greater than zero and a valid price.", "No se pudo completar el producto. Revisa los datos y vuelve a intentar.": "The item could not be completed. Check the details and try again.", "Estas cifras no forman un total comparable.": "These figures do not form a comparable total.", "Gastos y utilidad del período incluido en el resumen. Gastos + utilidad = ventas.": "Expenses and profit for the summary period. Expenses + profit = sales.", "No se pudo cargar la gráfica de cuentas por cobrar.": "The accounts receivable chart could not be loaded.", "El historial estará disponible después de guardar.": "History will be available after saving.", "Actividad y cambios registrados en ERPNext.": "Activity and changes recorded in ERPNext.", "Abre los detalles completos para consultar la actividad del documento.": "Open the full form to view document activity.", "Convierte la cotización confirmada en factura para registrar cobros completos o parciales.": "Convert the submitted quotation into an invoice to record full or partial payments.", "Al confirmar la factura podrás registrar un pago completo o varios pagos parciales aquí mismo.": "After submitting the invoice, you can record a full payment or several partial payments here.", "No hay entradas de pago confirmadas visibles para tu usuario. Los abonos también pueden proceder de anticipos o ajustes contables.": "No submitted payment entries are visible to your user. Credits may also come from advances or accounting adjustments.", "Se muestran hasta 100 entradas. Cada entrada puede incluir varias facturas.": "Up to 100 entries are shown. Each entry may cover several invoices.", "No se pudo consultar el historial con tus permisos. El saldo pendiente sigue siendo el saldo contable de ERPNext.": "Your permissions did not allow a history lookup. The outstanding balance is still the ERPNext accounting balance.", "Vista de trabajo. El PDF utiliza el formato de impresión configurado en ERPNext.": "Working view. The PDF uses the print format configured in ERPNext.", "Confirmar registra la factura y, si está marcado, el movimiento de inventario.": "Submitting records the invoice and, if selected, the stock movement.", "No indicado. Añádelo antes de confirmar para recibir el envío automático.": "Not specified. Add it before submitting for automatic delivery.", "Al confirmar se pondrá en cola el PDF para el correo indicado.": "On submission, the PDF will be queued for the specified email.", "Envío automático pendiente: instalar la actualización y configurar una cuenta de correo saliente.": "Automatic delivery pending: install the update and configure an outgoing email account.", "Estos datos incluyen valores negativos o incompletos; se muestran en tabla para conservar su significado.": "These figures include negative or incomplete values; a table is shown to preserve their meaning.", "Tu negocio, en un solo lugar.": "Your business, all in one place.", "Inventario, facturas y cuentas al alcance de tu mano.": "Inventory, invoices and accounts at your fingertips.", "¿Qué necesitas hacer?": "What would you like to do?", "Ver resumen ↗": "View summary ↗", "Herramientas": "Tools", "Valor del Inventario": "Inventory Value", "Cuentas x Cobrar": "Accounts Receivable", "Inventario x Mercancias": "Inventory by Product", "Tus accesos principales": "Your main shortcuts", "Existencias y movimientos de mercancías.": "Stock levels and goods movements.", "Facturas de compra y proveedores.": "Purchase invoices and suppliers.", "Cobros, pagos y movimientos de dinero.": "Receipts, payments and money movements.", "Registros contables e informes financieros.": "Accounting entries and financial reports.", "Clientes, proveedores y usuarios.": "Customers, suppliers and users.", "Activos Fijos Tangibles (AFT).": "Tangible Fixed Assets.", "Accesos rápidos": "Quick links", "Inicio de Grupo Perla": "Grupo Perla Home", "Factura de Venta": "Sales Invoice", "Factura de venta": "Sales Invoice", "Fecha de Contabilización": "Posting Date", "Fecha de pago": "Payment Date", "Sitio Web:": "Website:", "Correo electrónico:": "Email:", "Contacto:": "Contact:", "Precio": "Price", "Importe": "Amount", "Sub Total": "Subtotal", "Descripción": "Description", "Condiciones": "Terms", "Dirección": "Address", "Número de factura": "Invoice number", "Vencimiento": "Due date", "Saldo de la factura: ": "Invoice balance: ", "Registra dinero ya recibido o pagado. La tasa se introduce manualmente para este pago.": "Record money already received or paid. Enter the exchange rate manually for this payment.", "Pago: ": "Payment: ", "Se descontará: ": "Amount applied: ", "Saldo restante: ": "Remaining balance: ", "Cuenta: ": "Account: ", "Diferencia de cambio contable: ": "Accounting exchange difference: ", "Confirmar registra la entrada de pago; no realiza una transferencia bancaria.": "Confirming records a payment entry; it does not make a bank transfer.", "Opciones de ": "Options for ", "Solo se admiten facturas de venta o compra": "Only sales or purchase invoices are supported", "La factura debe estar confirmada y tener saldo pendiente": "The invoice must be submitted and have an outstanding balance", "Selecciona una cuenta bancaria o caja de la empresa": "Select a company bank or cash account", "La cuenta debe estar en la moneda seleccionada para el pago": "The account must use the selected payment currency", "Indica la referencia bancaria del pago": "Enter the payment bank reference", "Configura la cuenta de diferencias de cambio y el centro de coste de la empresa": "Configure the company exchange difference account and cost centre", "Este pago contiene retenciones o ajustes que requieren el formulario completo": "This payment contains deductions or adjustments that require the full form", "Configura la cuenta de diferencias de cambio y el centro de coste de la empresa antes de registrar este pago": "Configure the company exchange difference account and cost centre before recording this payment", "Falta la cuenta de diferencias de cambio o el centro de coste": "The exchange difference account or cost centre is missing", "La asignación cambió al validar. Revisa el pago en el formulario completo": "The allocation changed during validation. Review the payment in the full form", "La tasa entre la misma moneda debe ser 1": "The exchange rate for the same currency must be 1", "La moneda de la cuenta del tercero requiere el formulario completo": "The party account currency requires the full form", "Selecciona pago completo o parcial": "Select full or partial payment", "El importe convertido debe ser mayor que cero y no superar el saldo": "The converted amount must be greater than zero and not exceed the balance", "Saldo": "Balance", "Tasa contable de la factura": "Invoice accounting exchange rate", "Tasa a moneda base": "Base currency exchange rate", "Opciones · ": "Options · ", "Entrada de pago": "Payment Entry", "Cambio de Divisas": "Currency Exchange", "Gestión comercial · Inventario, facturación y cuentas": "Business management · Inventory, invoicing and accounts", "Elemento": "Item", "Código": "Code", "Facturar a": "Billed To", "En palabras": "In Words", "Cuenta": "Account", "Ver resumen": "View summary", "Tamaño del papel": "Paper Size"};
 const language=()=>String(window.frappe?.boot?.lang||window.frappe?.boot?.user?.language||'es').split('-')[0]==='en'?'en':'es';
 const t=s=>language()==='en'?(catalog[s]??s):s;
 window.PerlaI18n={t,language,locale:()=>language()==='en'?'en-US':'es-ES',catalog};
})();

/* Grupo Perla 0.5.8. Opt-in local, separado para cada usuario. */
(() => {
  "use strict";
  if (window.__perla_ui_loaded) return;
  window.__perla_ui_loaded = true;
  let attempts = 0;
  function start() {
    const user = window.frappe?.boot?.user?.name || window.frappe?.session?.user;
    if (!user) {
      if (++attempts < 50) window.setTimeout(start, 200);
      return;
    }
    if (user === "Guest") return;
    const key = `grupo_perla_ui:v1:${user}`;
    const url = new URL(window.location.href);
    const requested = url.searchParams.get("perla_ui");
    let enabled = false;
    try { enabled = window.localStorage.getItem(key) === "1"; } catch (_) {}
    if (requested === "1" || requested === "0") {
      enabled = requested === "1";
      try { window.localStorage.setItem(key, enabled ? "1" : "0"); } catch (_) {}
      url.searchParams.delete("perla_ui");
      window.history.replaceState(window.history.state, "", url.href);
    }
    document.documentElement.classList.toggle("perla-ui", enabled);
    window.addEventListener("storage", (event) => {
      if (event.key === key || event.key === null) {
        let active = false;
        try { active = window.localStorage.getItem(key) === "1"; } catch (_) {}
        document.documentElement.classList.toggle("perla-ui", active);
      }
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();

/* Module presentation only: native links, fields and actions stay in place. */
(() => {
  'use strict';
  if (window.__perla_module_design) return;
  window.__perla_module_design = true;
  const HOME = '/desk/accounts/inicio-grupo-perla';
  const MODULES = {
    'sales-invoice': [(window.PerlaI18n.language()==='en'?"Invoicing":"Facturación"), (window.PerlaI18n.language()==='en'?"Sales invoices and payment tracking.":"Facturas de venta y seguimiento de cobros.")],
    'purchase-invoice': [(window.PerlaI18n.language()==='en'?"Purchases":"Compras"), (window.PerlaI18n.language()==='en'?"Purchase invoices and supplier management.":"Facturas de compra y gestión de proveedores.")],
    'payment-entry': [(window.PerlaI18n.language()==='en'?"Accounting":"Contabilidad"), (window.PerlaI18n.language()==='en'?"Payment entries, receipts and payments.":"Entradas de pago, cobros y pagos.")],
    'currency-exchange': [(window.PerlaI18n.language()==='en'?"Currencies":"Divisas"), (window.PerlaI18n.language()==='en'?"View and record exchange rates.":"Consulta y registro de tasas de cambio.")],
    'customer': [(window.PerlaI18n.language()==='en'?"Contacts":"Contactos"), (window.PerlaI18n.language()==='en'?"Customers and their business details.":"Clientes y sus datos comerciales.")],
    'supplier': [(window.PerlaI18n.language()==='en'?"Suppliers":"Proveedores"), (window.PerlaI18n.language()==='en'?"Suppliers and purchasing relationships.":"Proveedores y relaciones de compra.")],
    'item': [(window.PerlaI18n.language()==='en'?"Products":"Productos"), (window.PerlaI18n.language()==='en'?"Product catalogue and references.":"Catálogo de productos y referencias.")],
    'stock-entry': [(window.PerlaI18n.language()==='en'?"Inventory":"Inventario"), (window.PerlaI18n.language()==='en'?"Incoming, outgoing and stock movements.":"Entradas, salidas y movimientos de mercancías.")],
    'quotation': [(window.PerlaI18n.language()==='en'?"Quotations":"Cotizaciones"), (window.PerlaI18n.language()==='en'?"Quotations and sales tracking.":"Propuestas comerciales y seguimiento de ventas.")],
    'Inventario_Mercancias': [(window.PerlaI18n.language()==='en'?"Inventory":"Inventario"), (window.PerlaI18n.language()==='en'?"Stock levels and goods.":"Existencias y mercancías.")],
    'dashboard.': [(window.PerlaI18n.language()==='en'?"Reports":"Reportes"), (window.PerlaI18n.language()==='en'?"Sales, expenses, profit and inventory.":"Ventas, gastos, utilidad e inventario.")],
    'query-report': [(window.PerlaI18n.language()==='en'?"Reports":"Reportes"), (window.PerlaI18n.language()==='en'?"View and analyse information.":"Consulta y análisis de la información.")],
    'dashboard-view': [(window.PerlaI18n.language()==='en'?"Reports":"Reportes"), (window.PerlaI18n.language()==='en'?"Business indicators and results.":"Indicadores y resultados del negocio.")],
    'stock': [(window.PerlaI18n.language()==='en'?"Warehouse":"Almacén"), (window.PerlaI18n.language()==='en'?"Products, stock levels and movements.":"Productos, existencias y movimientos.")],
    'asset': [(window.PerlaI18n.language()==='en'?"Fixed assets":"Activos fijos"), (window.PerlaI18n.language()==='en'?"Tangible Fixed Assets.":"Activos Fijos Tangibles (AFT).")],
    'user': [(window.PerlaI18n.language()==='en'?"Users":"Usuarios"), (window.PerlaI18n.language()==='en'?"Customers, suppliers and users.":"Clientes, proveedores y usuarios.")],
    'accounts': [(window.PerlaI18n.language()==='en'?"Accounting":"Contabilidad"), (window.PerlaI18n.language()==='en'?"Business accounts and operations.":"Cuentas y operaciones del negocio.")],
    'selling': [(window.PerlaI18n.language()==='en'?"Sales":"Ventas"), (window.PerlaI18n.language()==='en'?"Customers, quotations and invoices.":"Clientes, cotizaciones y facturas.")],
    'buying': [(window.PerlaI18n.language()==='en'?"Purchases":"Compras"), (window.PerlaI18n.language()==='en'?"Suppliers and purchasing documents.":"Proveedores y documentos de compra.")]
  };
  let pending = false;
  function textNode(tag, cls, text) {
    const node = document.createElement(tag);
    node.className = cls;
    node.textContent = text;
    return node;
  }
  function clean(page) {
    page.querySelectorAll(':scope > .page-body > .gp-module-header').forEach(e => e.remove());
    page.classList.remove('gp-module-page');
  }
  function paint() {
    pending = false;
    const root = document.documentElement;
    const enabled = root.classList.contains('perla-ui') && root.getAttribute('data-theme') !== 'dark';
    let parts;
    try { parts = window.location.pathname.split('/').filter(Boolean).map(decodeURIComponent); }
    catch (_) { return; }
    const skip = parts.includes('inicio-grupo-perla') || parts.includes('print') || parts.includes('printview');
    for (const page of document.querySelectorAll('.page-container')) {
      if (!enabled) { clean(page); continue; }
      if (!page.getClientRects().length || window.getComputedStyle(page).display === 'none') continue;
      if (skip) { clean(page); continue; }
      const body = page.querySelector(':scope > .page-body');
      if (!body) continue;
      let descriptor;
      for (let i = parts.length - 1; i >= 0; i--) {
        if (MODULES[parts[i]]) { descriptor = MODULES[parts[i]]; break; }
      }
      const nativeTitle = page.querySelector('.page-title')?.textContent.trim().replace(/\s+/g, ' ');
      if (!descriptor) descriptor = [nativeTitle || 'Grupo Perla', (window.PerlaI18n.language()==='en'?"Management and tools for your business.":"Gestión y herramientas de tu negocio.")];
      let banner = body.querySelector(':scope > .gp-module-header');
      if (!banner) {
        banner = document.createElement('section');
        banner.className = 'gp-module-header';
        banner.setAttribute('aria-label', (window.PerlaI18n.language()==='en'?"Grupo Perla Module":"Módulo de Grupo Perla"));
        const intro = textNode('div', 'gp-module-intro', '');
        intro.append(textNode('div', 'gp-module-eyebrow', (window.PerlaI18n.language()==='en'?"GRUPO PERLA · BUSINESS MANAGEMENT":"GRUPO PERLA · GESTIÓN COMERCIAL")));
        intro.append(textNode('h1', 'gp-module-title', descriptor[0]));
        intro.append(textNode('p', 'gp-module-description', descriptor[1]));
        const home = textNode('a', 'gp-module-home', (window.PerlaI18n.language()==='en'?"Home ↗":"Inicio ↗"));
        home.href = HOME;
        banner.append(intro, home);
        body.prepend(banner);
      } else {
        const title = banner.querySelector('.gp-module-title');
        const description = banner.querySelector('.gp-module-description');
        if (title.textContent !== descriptor[0]) title.textContent = descriptor[0];
        if (description.textContent !== descriptor[1]) description.textContent = descriptor[1];
      }
      if (!page.classList.contains('gp-module-page')) page.classList.add('gp-module-page');
    }
  }
  function schedule() {
    if (!pending) { pending = true; window.requestAnimationFrame(paint); }
  }
  function start() {
    // A field, a grid row or a chart animation does not change the module header.
    // Keep observing route containers, title replacement and theme changes.
    const anchors = '.page-container,.page-body,.page-title';
    const hasAnchor = node => node.nodeType === 1 &&
      (node.matches(anchors) || !!node.querySelector(anchors));
    const observer = new MutationObserver(records => {
      const relevant = records.some(record => {
        if (record.type === 'attributes') {
          return record.target === document.documentElement ||
            record.target.matches?.('.page-container,.page-body,.main-section');
        }
        if (record.target.closest?.('.page-title')) return true;
        return Array.from(record.addedNodes).some(hasAnchor) ||
          Array.from(record.removedNodes).some(hasAnchor);
      });
      if (relevant) schedule();
    });
    observer.observe(document.body, {childList: true, subtree: true, attributes: true, attributeFilter: ['style']});
    if (window.frappe?.router?.on) frappe.router.on('change', schedule);
    observer.observe(document.documentElement, {attributes: true, attributeFilter: ['class', 'data-theme']});
    window.addEventListener('popstate', schedule);
    window.addEventListener('hashchange', schedule);
    schedule();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once:true});
  else start();
})();

/* Grupo Perla 0.5.8: primary navigation, using Frappe's existing permissions. */
(() => {
  'use strict';
  if (window.__perla_navigation) return;
  window.__perla_navigation = true;
  const HOME = '/desk/accounts/inicio-grupo-perla';
  const entries = [
    [(window.PerlaI18n.language()==='en'?"Home":"Inicio"), null, 'home'],
    [(window.PerlaI18n.language()==='en'?"Warehouse":"Almacén"), 'Stock', 'stock'],
    [(window.PerlaI18n.language()==='en'?"Purchases":"Compra"), 'Buying', 'shopping-cart'],
    [(window.PerlaI18n.language()==='en'?"Sales":"Venta"), 'Selling', 'sell'],
    [(window.PerlaI18n.language()==='en'?"Accounts":"Cuentas"), 'Accounts', 'calculator']
  ];
  let frame = 0, sidebarElement, nav, user, placeholder, linkedRouter;
  const enabled = () => document.documentElement.classList.contains('perla-ui');
  function setClass(node, name, on) {
    if (node.classList.contains(name) !== on) node.classList.toggle(name, on);
  }
  function schedule() {
    if (!frame) frame = window.requestAnimationFrame(paint);
  }
  function icon(name) {
    const paths = {
      home: '<path d="m3 10 9-7 9 7v10H3zM9 20v-7h6v7"/>',
      stock: '<path d="M3 21V8l9-5 9 5v13M3 8h18M7 21V11h10v10M7 16h10M12 11v10"/>',
      'shopping-cart': '<path d="M3 3h2l3 12h11l2-9H6M9 19h.01M18 19h.01"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',
      sell: '<path d="M3 9h18l-2-6H5zM5 9v12h14V9M9 21v-7h6v7"/>',
      calculator: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 10h2M14 10h2M8 14h2M14 14h2M8 18h2M14 18h2"/>'
    };
    const span = document.createElement('span');
    span.className = 'gp-nav-icon';
    span.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths[name] + '</svg>';
    return span;
  }
  function hasHome(sidebar) {
    return Object.values(sidebar.all_sidebar_items || {}).some(s =>
      (s.items || []).some(i => i.link_type === 'Workspace' && i.link_to === 'Inicio Grupo Perla'));
  }
  function destination(module, sidebar) {
    if (!module) return hasHome(sidebar) ? HOME : null;
    if (!window.frappe?.boot?.module_sidebars?.[module]) return null;
    // Accounts' current landing is also Home; keep its useful payment screen distinct.
    if (module === 'Accounts') {
      const items = window.frappe.boot.module_sidebars.Accounts.items || [];
      const payments = items.some(i => i.link_to === 'Payment Entry' ||
        (i.url || '').replace(/\/$/, '') === '/desk/accounts/payment-entry');
      if (payments) return '/desk/accounts/payment-entry';
    }
    const route = sidebar.module_landing_route(module);
    return route?.startsWith('/desk/') ? route : null;
  }
  function install(sidebar) {
    sidebarElement = document.querySelector('.body-sidebar');
    if (!sidebarElement) return false;
    nav = document.createElement('nav');
    nav.className = 'gp-primary-nav';
    nav.setAttribute('aria-label', (window.PerlaI18n.language()==='en'?"Main navigation":"Navegación principal"));
    user = sidebarElement.querySelector('.dropdown-navbar-user');
    if (user) {
      placeholder = document.createComment('Grupo Perla: original account menu position');
      user.before(placeholder);
      const label = document.createElement('span');
      label.className = 'gp-session-label';
      label.textContent = (window.PerlaI18n.language()==='en'?"User account":"Inicio de sesión");
      user.querySelector('.sidebar-user-button')?.append(label);
    }
    for (const [label, module, symbol] of entries) {
      const a = document.createElement('a');
      a.className = 'gp-nav-link';
      a.dataset.module = module || '';
      const text = document.createElement('span');
      text.textContent = label;
      a.append(icon(symbol), text);
      a.addEventListener('click', event => {
        if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const current = window.frappe?.app?.sidebar;
        const route = destination(module, current);
        if (!route) return;
        event.preventDefault();
        if (current.panel_can_close()) current.close();
        if (module) current.select_shell(module);
        window.frappe.set_route(route);
      });
      nav.append(a);
    }
    sidebarElement.prepend(nav);
    new MutationObserver(schedule).observe(sidebarElement, {attributes: true, attributeFilter: ['data-title']});
    new MutationObserver(schedule).observe(sidebarElement.parentElement, {attributes: true, attributeFilter: ['class']});
    return true;
  }
  function paint() {
    frame = 0;
    const sidebar = window.frappe?.app?.sidebar;
    if (!sidebar) return;
    if (!nav && !install(sidebar)) return;
    if (linkedRouter !== window.frappe.router) {
      window.frappe.router?.on('change', schedule);
      linkedRouter = window.frappe.router;
    }
    const header = sidebar.sidebar_header;
    if (header && !header.__gpSwitcher) {
      const original = header.switcher_items;
      header.switcher_items = function () {
        const items = original.call(this);
        return sidebarElement.classList.contains('gp-nav-active') ?
          items.filter(item => item.name !== 'switch-module') : items;
      };
      header.__gpSwitcher = true;
    }
    const current = sidebar.current_module;
    const active = enabled() && window.innerWidth < 1024 && ['Accounts', 'Stock', 'Buying', 'Selling'].includes(current);
    setClass(sidebarElement, 'gp-nav-active', active);
    setClass(document.documentElement, 'gp-navigation-active', active);
    if (active && !sidebarElement.parentElement.classList.contains('expanded') && sidebarElement.scrollTop) sidebarElement.scrollTop = 0;
    if (user && active && user.parentNode !== nav) nav.prepend(user);
    if (user && !active && user.parentNode === nav) placeholder.after(user);
    const onHome = window.location.pathname.replace(/\/$/, '') === HOME;
    nav.querySelectorAll('.gp-nav-link').forEach(a => {
      const module = a.dataset.module || null;
      const route = destination(module, sidebar);
      if(a.hidden !== !route)a.hidden = !route;
      if (route && a.getAttribute('href') !== route) a.setAttribute('href', route);
      const selected = onHome ? !module : module === current;
      setClass(a, 'gp-current', selected);
      if (selected && a.getAttribute('aria-current') !== 'page') a.setAttribute('aria-current', 'page');
      else if (!selected && a.hasAttribute('aria-current')) a.removeAttribute('aria-current');
    });
  }
  function start() {
    window.matchMedia('(min-width: 1024px)').addEventListener('change', schedule);
    new MutationObserver(schedule).observe(document.documentElement, {attributes: true, attributeFilter: ['class']});
    // Startup only: stop observing the body as soon as the sidebar exists.
    const startup = new MutationObserver(() => {
      if (window.frappe?.app?.sidebar && document.querySelector('.body-sidebar')) {
        startup.disconnect();
        schedule();
      }
    });
    if (window.frappe?.app?.sidebar && document.querySelector('.body-sidebar')) schedule();
    else startup.observe(document.body, {childList: true, subtree: true});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once: true});
  else start();
})();

/* Read-only invoice summary rules shared by the interface and its tests. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.PerlaInvoiceCore = api;
})(typeof window === 'undefined' ? this : window, function () {
  'use strict';
  const controlled = new Set(['status', 'outstanding_amount', 'docstatus', 'is_return']);
  function baseFilters(doctype, filters) {
    return (filters || []).filter(f => !(f[0] === doctype && controlled.has(f[1]))).map(f => f.slice(0, 4));
  }
  function scopeFilters(doctype, filters, bucket) {
    const out = baseFilters(doctype, filters);
    out.push([doctype, 'docstatus', '=', 1], [doctype, 'is_return', '=', 0]);
    if (bucket === 'pending') out.push([doctype, 'outstanding_amount', '>', 0]);
    if (bucket === 'paid') out.push([doctype, 'status', '=', 'Paid']);
    return out;
  }
  function summaryArgs(doctype, filters, bucket) {
    if (!['Sales Invoice', 'Purchase Invoice'].includes(doctype)) throw new Error((window.PerlaI18n.language()==='en'?"Unsupported invoice type.":"Tipo de factura no compatible."));
    if ((filters || []).some(f => f[0] !== doctype)) throw new Error((window.PerlaI18n.language()==='en'?"The summary is unavailable with child-table filters.":"El resumen no está disponible con filtros de tablas de detalle."));
    const currency = bucket === 'pending' ? 'party_account_currency' : 'currency';
    const amount = bucket === 'pending' ? 'outstanding_amount' : 'grand_total';
    return {doctype, filters: scopeFilters(doctype, filters, bucket),
      fields: [currency, {COUNT:'name',as:'invoice_count'}, {SUM:amount,as:'amount'}],
      group_by: currency, order_by: currency + ' asc', limit_page_length: 501};
  }
  function totals(rows, bucket) {
    if (!Array.isArray(rows) || rows.length >= 501) throw new Error((window.PerlaI18n.language()==='en'?"The complete summary was not received.":"No se recibió el resumen completo."));
    let count = 0;
    const amounts = new Map();
    for (const row of rows) {
      const n = Number(row.invoice_count), amount = Number(row.amount || 0);
      const currency = row[bucket === 'pending' ? 'party_account_currency' : 'currency'];
      if (!Number.isSafeInteger(n) || n < 0 || !Number.isFinite(amount) || !currency) throw new Error((window.PerlaI18n.language()==='en'?"The amount or its currency could not be validated.":"No se pudo validar el importe o su moneda."));
      count += n;
      amounts.set(currency, (amounts.get(currency) || 0) + amount);
    }
    return {count, amounts: Array.from(amounts).sort((a,b) => a[0].localeCompare(b[0]))};
  }
  function selected(doctype, filters) {
    const own = (filters || []).filter(f => f[0] === doctype && controlled.has(f[1]));
    const has = (field, op, value) => own.some(f => f[1] === field && f[2] === op && String(f[3]) === String(value));
    if (!has('docstatus', '=', 1) || !has('is_return', '=', 0)) return null;
    if (has('status', '=', 'Paid') && own.length === 3) return 'paid';
    if (has('outstanding_amount', '>', 0) && own.length === 3) return 'pending';
    return own.length === 2 ? 'all' : null;
  }
  return {baseFilters, scopeFilters, summaryArgs, totals, selected};
});

/* Grupo Perla 0.5.8. Five shortcuts and grouped native sidebar. */
(() => {
  'use strict';
  if (window.__gpModuleNavigation041) return;
  window.__gpModuleNavigation041 = true;
  const core = window.PerlaInvoiceCore;
  const HOME = '/desk/accounts/inicio-grupo-perla';
  const entries = [
    [(window.PerlaI18n.language()==='en'?"Home":"Inicio"), HOME, null, 'home'],
    [(window.PerlaI18n.language()==='en'?"Inventory":"Inventario"), '/desk/query-report/Inventario_Mercancias', 'Item', 'stock'],
    [(window.PerlaI18n.language()==='en'?"Sales":"Ventas"), '/desk/selling/sales-invoice', 'Sales Invoice', 'sell'],
    [(window.PerlaI18n.language()==='en'?"Reports":"Reporte"), '/desk/accounts/dashboard.', null, 'report'],
    [(window.PerlaI18n.language()==='en'?"More":"Más"), null, null, 'more']
  ];
  const groups = [
    [(window.PerlaI18n.language()==='en'?"Inventory":"Inventario"),'stock',[
      [(window.PerlaI18n.language()==='en'?"Stock levels":"Existencias"),'/desk/query-report/Inventario_Mercancias','Item'],
      [(window.PerlaI18n.language()==='en'?"Products":"Productos"),'/desk/buying/item','Item'],
      [(window.PerlaI18n.language()==='en'?"Stock movements":"Movimientos de inventario"),'/desk/stock/stock-entry','Stock Entry']]],
    [(window.PerlaI18n.language()==='en'?"Purchases and sales":"Compras y ventas"),'sell',[
      [(window.PerlaI18n.language()==='en'?"Purchases":"Compras"),'/desk/buying/purchase-invoice','Purchase Invoice'],
      [(window.PerlaI18n.language()==='en'?"Sales":"Ventas"),'/desk/selling/sales-invoice','Sales Invoice'],
      [(window.PerlaI18n.language()==='en'?"Quotations":"Cotizaciones"),'/desk/selling/quotation','Quotation']]],
    [(window.PerlaI18n.language()==='en'?"Finance and assets":"Finanzas y activos"),'ledger',[
      [(window.PerlaI18n.language()==='en'?"Accounts":"Cuentas"),'/desk/accounts/payment-entry','Payment Entry'],
      [(window.PerlaI18n.language()==='en'?"Accounting":"Contabilidad"),'/desk/accounts/Workspaces/Accounting','GL Entry'],
      [(window.PerlaI18n.language()==='en'?"Currencies":"Divisas"),'/desk/accounts/currency-exchange','Currency Exchange'],
      [(window.PerlaI18n.language()==='en'?"Fixed assets":"Activos fijos"),'/desk/accounts/asset','Asset']]],
    [(window.PerlaI18n.language()==='en'?"Master data":"Base de datos"),'database',[
      [(window.PerlaI18n.language()==='en'?"Customers":"Clientes"),'/desk/selling/customer','Customer'],
      [(window.PerlaI18n.language()==='en'?"Suppliers":"Proveedores"),'/desk/buying/supplier','Supplier'],
      [(window.PerlaI18n.language()==='en'?"Users":"Usuarios"),'/desk/user','User']]]
  ];
  const paths = {
    home:'<path d="m3 10 9-7 9 7v10H3zM9 20v-7h6v7"/>',
    stock:'<path d="M3 21V8l9-5 9 5v13M3 8h18M7 21V11h10v10M7 16h10M12 11v10"/>',
    buy:'<path d="M3 3h2l3 12h11l2-9H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',
    sell:'<path d="M3 9h18l-2-6H5zM5 9v12h14V9M9 21v-7h6v7"/>',
    accounts:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 10h2M14 10h2M8 14h2M14 14h2M8 18h2M14 18h2"/>',
    ledger:'<path d="M12 5c-3-2-6-2-9-1v16c3-1 6-1 9 1m0-16c3-2 6-2 9-1v16c-3-1-6-1-9 1V5"/>',
    report:'<path d="M5 3h14v18H5zM8 16v2M12 12v6M16 8v10"/>',
    more:'<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',
    database:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 4 18 4 18 0V5M3 12c0 4 18 4 18 0"/>'
  };
  const money = new Intl.NumberFormat(window.PerlaI18n.locale(),{minimumFractionDigits:2,maximumFractionDigits:2});
  let nav, toolsNav, toolsSidebar, lastToolsPath, frame = 0, resizeObserver, boundRouter, routeSerial = 0, bootAttempts = 0;
  const node = (tag, cls, text) => {const n=document.createElement(tag); if(cls)n.className=cls; if(text!==undefined)n.textContent=text; return n;};
  const enabled = () => document.documentElement.classList.contains('perla-ui');
  const filters = lv => lv.get_filters_for_args().map(f => f.slice(0,4));
  const isInvoice = lv => lv && ['Sales Invoice','Purchase Invoice'].includes(lv.doctype) && lv.view === 'List';
  function currentSection() {
    const p=decodeURIComponent(location.pathname).toLowerCase();
    if(p.includes('inicio-grupo-perla'))return (window.PerlaI18n.language()==='en'?"Home":"Inicio");
    if(/dashboard\.|dashboard-view|query-report/.test(p)&&!/inventario/.test(p))return (window.PerlaI18n.language()==='en'?"Reports":"Reporte");
    if(/sales-invoice|quotation/.test(p))return (window.PerlaI18n.language()==='en'?"Sales":"Ventas");
    if(/purchase-invoice|supplier/.test(p))return (window.PerlaI18n.language()==='en'?"Purchases":"Compra");
    if(/inventario|stock|warehouse|item/.test(p))return (window.PerlaI18n.language()==='en'?"Inventory":"Inventario");
    if(/payment-entry|currency-exchange/.test(p))return (window.PerlaI18n.language()==='en'?"Accounts":"Cuentas");
    if(/selling/.test(p))return (window.PerlaI18n.language()==='en'?"Sales":"Ventas");
    if(/buying/.test(p))return (window.PerlaI18n.language()==='en'?"Purchases":"Compra");
    if(/account|asset|journal|general-ledger/.test(p))return (window.PerlaI18n.language()==='en'?"Accounting":"Contabilidad");
    return '';
  }
  const icon = symbol => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[symbol]+'</svg>';
  function navigate(event,route,disabled){
    if(disabled){event.preventDefault();return;}
    if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    // On the mobile home screen, follow the permitted same-origin link directly.
    // Keep the native anchor action and prevent Desk's delegated handler intercepting it.
    if(location.pathname.replace(/\/$/, '')===HOME && matchMedia('(max-width: 1023px)').matches){
      event.stopPropagation();
      return;
    }
    if(!window.frappe?.set_route)return;
    event.preventDefault();event.stopPropagation();
    const sidebar=frappe.app?.sidebar;
    if(sidebar?.panel_can_close?.())sidebar.close();
    frappe.set_route(route);
  }
  function makeLink(label,route,dt,symbol){
    const a=node('a');a.href=route;a.dataset.label=label;
    if(symbol)a.innerHTML=icon(symbol);
    a.append(node('span','',label));
    const disabled=dt&&window.frappe?.model?.can_read&&!frappe.model.can_read(dt);
    if(disabled){a.setAttribute('aria-disabled','true');a.removeAttribute('href');a.title=(window.PerlaI18n.language()==='en'?"You do not have access to this module":"Sin permiso para este módulo");}
    a.addEventListener('click',e=>navigate(e,route,disabled));return a;
  }
  function installTools(){
    const sidebar=document.querySelector('.body-sidebar');
    if(!sidebar)return;
    toolsSidebar=sidebar;
    if(!toolsNav||!toolsNav.isConnected){
      toolsNav=node('nav','gp-tools-nav');toolsNav.id='gp-tools-navigation';toolsNav.setAttribute('aria-label',(window.PerlaI18n.language()==='en'?"Modules and tools":"Módulos y herramientas"));
      const head=node('div','gp-tools-heading',(window.PerlaI18n.language()==='en'?"Modules and tools":"Módulos y herramientas"));
      const close=node('button','gp-tools-close','×');close.type='button';close.setAttribute('aria-label',(window.PerlaI18n.language()==='en'?"Close sidebar":"Cerrar barra lateral"));
      close.addEventListener('click',()=>{frappe.app?.sidebar?.close();nav?.querySelector('button')?.focus();});head.append(close);toolsNav.append(head);
      const toolsToggle=node('button','gp-desktop-tools-toggle',(window.PerlaI18n.language()==='en'?"More tools":"Más herramientas"));toolsToggle.type='button';toolsToggle.setAttribute('aria-expanded','false');toolsToggle.addEventListener('click',()=>toolsToggle.setAttribute('aria-expanded',String(toolsNav.classList.toggle('gp-tools-expanded'))));toolsNav.append(toolsToggle);
      toolsNav.append(makeLink((window.PerlaI18n.language()==='en'?"Home":"Inicio"),HOME,null,'home'));
      for(const [label,symbol,items] of groups){
        const group=node('details','gp-tools-group');const summary=node('summary');summary.innerHTML=icon(symbol);summary.append(node('span','',label));
        const children=node('div','gp-tools-children');
        items.forEach(([name,route,dt])=>children.append(makeLink(name,route,dt)));
        group.append(summary,children);toolsNav.append(group);
      }
      toolsNav.append(makeLink((window.PerlaI18n.language()==='en'?"Reports":"Reporte"),'/desk/accounts/dashboard.',null,'report'));
      window.PerlaCatalogShare?.mount(toolsNav);
      sidebar.prepend(toolsNav);
      new MutationObserver(schedule).observe(sidebar.parentElement,{attributes:true,attributeFilter:['class']});
    }
    const active=enabled();if(sidebar.classList.contains('gp-tools-active')!==active)sidebar.classList.toggle('gp-tools-active',active);
    const current=decodeURIComponent(location.pathname).replace(/\/$/,'');
    if(lastToolsPath!==current){
      lastToolsPath=current;
      for(const a of toolsNav.querySelectorAll('a[href]')){
        const destination=decodeURIComponent(new URL(a.href).pathname).replace(/\/$/,'');
        const exact=current===destination||current.endsWith('/'+destination.split('/').slice(-2).join('/'));
        if(exact){a.setAttribute('aria-current','page');const group=a.closest('details');if(group)group.open=true;}
        else a.removeAttribute('aria-current');
      }
    }
    const more=nav?.querySelector('button');
    if(more)more.setAttribute('aria-expanded',String(sidebar.parentElement.classList.contains('expanded')));
  }
  function installFooter() {
    nav=document.getElementById('gp-global-footer');
    if(nav)return;
    nav=node('nav');nav.id='gp-global-footer';nav.setAttribute('aria-label',(window.PerlaI18n.language()==='en'?"Bottom navigation":"Navegación inferior"));
    for(const [label,route,dt,symbol] of entries){
      if(route)nav.append(makeLink(label,route,dt,symbol));
      else{
        const button=node('button');button.type='button';button.dataset.label=label;button.setAttribute('aria-controls','gp-tools-navigation');button.setAttribute('aria-expanded','false');
        button.innerHTML=icon(symbol);button.append(node('span','',label));
        button.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();installTools();const sidebar=frappe.app?.sidebar;if(!sidebar?.open)return;sidebar.open();if(toolsSidebar)toolsSidebar.scrollTop=0;toolsNav?.querySelector('.gp-tools-close')?.focus({preventScroll:true});schedule();});
        nav.append(button);
      }
    }
    document.body.append(nav);
    resizeObserver=new ResizeObserver(schedule);
    const main=document.querySelector('.main-section');if(main)resizeObserver.observe(main);
  }
  function paint() {
    frame=0;
    if(!window.frappe?.router)return;
    const prototype=frappe.views?.ListView?.prototype;
    if(prototype&&!prototype.__gpRefresh041){
      prototype.__gpRefresh041=true;
      const originalRefresh=prototype.refresh;
      prototype.refresh=function(...args){return Promise.resolve(originalRefresh.apply(this,args)).then(value=>{if(isInvoice(this)&&enabled()&&this.$page?.[0]?.getClientRects().length)attach(this);return value;});};
    }
    if(!nav)installFooter();
    installTools();
    const active=enabled()&&location.pathname.startsWith('/desk')&&!/\/(print|printview)(\/|$)/.test(location.pathname);
    if(document.documentElement.classList.contains('gp-global-footer-on')!==active)document.documentElement.classList.toggle('gp-global-footer-on',active);
    if(active){
      const page=Array.from(document.querySelectorAll('.page-container')).find(p=>p.getClientRects().length);
      const rect=(page?.querySelector(':scope > .page-body')||document.querySelector('.main-section'))?.getBoundingClientRect();
      if(rect){
        const inset=Math.max(0,(rect.width-1100)/2);
        const left=Math.max(12,Math.round(rect.left+inset+12));
        const right=Math.max(12,Math.round(innerWidth-rect.right+inset+12));
        for(const [k,v] of [['--gp-global-left',left+'px'],['--gp-global-right',right+'px']])if(nav.style.getPropertyValue(k)!==v)nav.style.setProperty(k,v);
      }
      window.PerlaCatalogShare?.cleanup(page);
      const section=currentSection();
      for(const a of nav.children){const yes=a.dataset.label===section||(a.dataset.label===(window.PerlaI18n.language()==='en'?"More":"Más")&&![(window.PerlaI18n.language()==='en'?"Home":"Inicio"),(window.PerlaI18n.language()==='en'?"Inventory":"Inventario"),(window.PerlaI18n.language()==='en'?"Sales":"Ventas"),(window.PerlaI18n.language()==='en'?"Reports":"Reporte")].includes(section));if(yes&&!a.hasAttribute('aria-current'))a.setAttribute('aria-current','page');else if(!yes&&a.hasAttribute('aria-current'))a.removeAttribute('aria-current');}
    }
    if(isInvoice(window.cur_list)&&window.cur_list.$page?.[0]?.getClientRects().length)attach(window.cur_list);
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(paint);}
  async function selectBucket(lv,state,bucket){
    if(state.changing)return;
    state.changing=true;
    try{
      const wanted=core.scopeFilters(lv.doctype,filters(lv),bucket);
      await lv.filter_area.clear(false);
      await lv.filter_area.set(wanted);
      lv.start=0;
      await lv.refresh();
      updateSelection(lv,state);
      refreshSummary(lv,state);
    }catch(e){showError(state,(window.PerlaI18n.language()==='en'?"The filter could not be applied. You can use the list filters.":"No se pudo aplicar el filtro. Puedes utilizar los filtros de la lista."));}
    finally{state.changing=false;}
  }
  function updateSelection(lv,state){
    const selected=core.selected(lv.doctype,filters(lv));
    state.buttons.forEach((b,key)=>{b.setAttribute('aria-selected',String(key===selected));b.tabIndex=key===selected||(!selected&&key==='all')?0:-1;});
  }
  function showError(state,text){state.errorText.textContent=text;state.error.hidden=false;}
  function renderTotal(button,result){
    button.querySelector('.gp-invoice-count').textContent=result.count+' '+(result.count===1?(window.PerlaI18n.language()==='en'?"invoice":"factura"):(window.PerlaI18n.language()==='en'?"invoices":"facturas"));
    const amounts=button.querySelector('.gp-invoice-amounts');amounts.replaceChildren();
    if(!result.amounts.length)amounts.append(node('span','gp-invoice-money','0,00'));
    for(const [currency,amount] of result.amounts)amounts.append(node('span','gp-invoice-money',money.format(amount)+' '+currency));
  }
  async function refreshSummary(lv,state,force=false){
    if(!enabled()) {state.section.hidden=true;return;}
    state.section.hidden=false;updateSelection(lv,state);
    const base=core.baseFilters(lv.doctype,filters(lv));
    const key=JSON.stringify(base);
    if(state.key===key && state.loading && !force)return;
    if(!force && state.key===key && Date.now()-state.fetched<15000)return;
    state.key=key;state.loading=true;const token=++state.request;
    state.section.setAttribute('aria-busy','true');state.error.hidden=true;
    for(const b of state.buttons.values()){b.querySelector('.gp-invoice-count').textContent=(window.PerlaI18n.language()==='en'?"Calculating…":"Calculando…");b.querySelector('.gp-invoice-amounts').replaceChildren(node('span','gp-invoice-money','—'));}
    try{
      const results=await Promise.all(['all','pending','paid'].map(async bucket=>{
        const response=await frappe.call({method:'frappe.client.get_list',args:core.summaryArgs(lv.doctype,base,bucket),freeze:false});
        return [bucket,core.totals(response.message,bucket)];
      }));
      if(token!==state.request)return;
      for(const [bucket,result] of results)renderTotal(state.buttons.get(bucket),result);
      state.fetched=Date.now();
    }catch(e){
      if(token!==state.request)return;
      for(const b of state.buttons.values()){b.querySelector('.gp-invoice-count').textContent=(window.PerlaI18n.language()==='en'?"Unavailable":"No disponible");b.querySelector('.gp-invoice-amounts').replaceChildren(node('span','gp-invoice-money','—'));}
      showError(state,(window.PerlaI18n.language()==='en'?"Totals could not be calculated with these filters. The list remains available.":"No se pudieron calcular los totales con estos filtros. La lista sigue disponible."));
      state.fetched=Date.now();
    }finally{if(token===state.request){state.loading=false;state.section.removeAttribute('aria-busy');}}
  }
  function attach(lv){
    if(lv.__gpInvoices041){refreshSummary(lv,lv.__gpInvoices041);return;}
    const page=lv.$page?.[0]||lv.page?.wrapper?.[0];
    const body=page?.querySelector(':scope > .page-body');
    if(!lv.filter_area||!lv.$freeze||!body||!lv.page.main)return;
    const state=lv.__gpInvoices041={buttons:new Map(),request:0,fetched:0,loading:false,changing:false};
    const section=state.section=node('section','gp-invoice-summary');section.setAttribute('aria-label',(window.PerlaI18n.language()==='en'?"Invoice summary":"Resumen de facturas"));
    const tabs=node('div','gp-invoice-tabs');tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label',(window.PerlaI18n.language()==='en'?"Invoice status":"Estado de las facturas"));
    const labels=[['all',(window.PerlaI18n.language()==='en'?"All":"Todas")],['pending',lv.doctype==='Sales Invoice'?(window.PerlaI18n.language()==='en'?"Receivable":"Por cobrar"):(window.PerlaI18n.language()==='en'?"Payable":"Por pagar")],['paid',(window.PerlaI18n.language()==='en'?"Paid":"Pagadas")]];
    for(const [key,label] of labels){
      const b=node('button','gp-invoice-tab');b.type='button';b.setAttribute('role','tab');b.setAttribute('aria-selected','false');
      b.append(node('span','gp-invoice-tab-title',label),node('span','gp-invoice-count',(window.PerlaI18n.language()==='en'?"Calculating…":"Calculando…")),node('span','gp-invoice-amounts'));
      b.addEventListener('click',()=>selectBucket(lv,state,key));state.buttons.set(key,b);tabs.append(b);
      b.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const keys=labels.map(x=>x[0]);let index=keys.indexOf(key);index=event.key==='Home'?0:event.key==='End'?2:(index+(event.key==='ArrowRight'?1:2))%3;state.buttons.get(keys[index]).focus();selectBucket(lv,state,keys[index]);});
    }
    section.append(tabs,node('p','gp-invoice-scope',(window.PerlaI18n.language()==='en'?"Submitted invoices, excluding cancellations and returns · Based on date and contact filters · Pending: outstanding balance.":"Facturas confirmadas, sin anuladas ni devoluciones · Según los filtros de fecha y contacto · Pendiente: saldo por liquidar.")));
    const error=state.error=node('div','gp-invoice-error');error.hidden=true;error.setAttribute('role','status');
    state.errorText=node('span');const retry=node('button','btn btn-default btn-xs',(window.PerlaI18n.language()==='en'?"Retry":"Reintentar"));retry.type='button';retry.addEventListener('click',()=>refreshSummary(lv,state,true));error.append(state.errorText,retry);section.append(error);
    const banner=body.querySelector(':scope > .gp-module-header');if(banner)banner.after(section);else body.prepend(section);
    page.classList.add('gp-invoice-page');
    const oldRefresh=lv.settings.refresh;
    lv.settings.refresh=function(view){const result=oldRefresh?.call(this,view);refreshSummary(view||lv,state,true);return result;};
    // Always start in a verified tab scope while retaining date, company and contact filters.
    const selected=core.selected(lv.doctype,filters(lv));
    if(!selected)selectBucket(lv,state,'all');else refreshSummary(lv,state);
  }
  function routeChanged(){
    const serial=++routeSerial;schedule();
    window.frappe?.after_ajax?.(()=>{if(serial===routeSerial)schedule();});
    // Bounded retries only on navigation, to allow Frappe's lazy page to finish.
    for(const delay of [80,250,700,1600])setTimeout(()=>{if(serial===routeSerial)schedule();},delay);
  }
  function start(){
    if(!document.body||!window.frappe?.router||!window.frappe?.boot?.user){if(++bootAttempts<60)setTimeout(start,150);return;}
    boundRouter=frappe.router;boundRouter.on('change',routeChanged);
    window.addEventListener('resize',schedule,{passive:true});
    window.addEventListener('focus',()=>{const lv=window.cur_list;if(isInvoice(lv)&&lv.__gpInvoices041)refreshSummary(lv,lv.__gpInvoices041);});
    document.addEventListener('visibilitychange',()=>{if(!document.hidden){const lv=window.cur_list;if(isInvoice(lv)&&lv.__gpInvoices041)refreshSummary(lv,lv.__gpInvoices041);}});
    new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
    routeChanged();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();

/* Pure presentation rules. No persistence or renumbering. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else {if(root.PerlaDocumentCore?.version==='0.5.4')return;if(root.PerlaDocumentCore)root.PerlaDocumentCore.supported=()=>false;root.PerlaDocumentCore=api;}})(typeof window!=='undefined'?window:this,function(){
  const supported=dt=>['Sales Invoice','Purchase Invoice','Quotation'].includes(dt);
  function payable(doc){return ['Sales Invoice','Purchase Invoice'].includes(doc.doctype)&&Number(doc.docstatus)===1&&!Number(doc.is_return)&&Number(doc.outstanding_amount)>0;}
  function pieSeries(data){
    const labels=Array.isArray(data?.labels)?data.labels:[];
    return (data?.datasets||[]).map((ds,i)=>{
      const values=(ds.values||[]).map(x=>x===null||x===''?NaN:Number(x));
      const valid=labels.length===values.length&&values.every(x=>Number.isFinite(x)&&x>=0);
      const total=valid?values.reduce((a,b)=>a+b,0):null;
      return {name:ds.name||((window.PerlaI18n.language()==='en'?"Series ":"Serie ")+(i+1)),labels:labels.slice(),values,valid,total,empty:valid&&total===0};
    });
  }
  function reportComposition(sales,expenses,profit,currencies){
    const values=[sales,expenses,profit];
    const valid=values.every(x=>typeof x==='number'&&Number.isFinite(x)&&x>=0)
      &&currencies.length===3&&currencies.every(x=>x&&x===currencies[0])
      &&Math.abs(sales-expenses-profit)<=0.02;
    return valid?{labels:[(window.PerlaI18n.language()==='en'?"Expenses":"Gastos"),(window.PerlaI18n.language()==='en'?"Profit":"Utilidad")],datasets:[{name:(window.PerlaI18n.language()==='en'?"Sales breakdown · ":"Distribución de las ventas · ")+currencies[0],values:[expenses,profit]}]}:null;
  }
  function validItem(values){return !!values.item_code&&Number.isFinite(Number(values.qty))&&Number(values.qty)>0&&(values.rate==null||values.rate===''||Number.isFinite(Number(values.rate))&&Number(values.rate)>=0);}
  const quantity=value=>{const n=Number(value);return Number.isFinite(n)?new Intl.NumberFormat(window.PerlaI18n.locale(),{minimumFractionDigits:0,maximumFractionDigits:9}).format(n):'—';};
  const available=row=>Number(row.actual_qty)-Number(row.reserved_stock||0);
  function paymentAmount(amount,balance){return amount!==''&&Number.isFinite(Number(amount))&&Number(amount)>0&&Number.isFinite(Number(balance))&&Number(amount)<=Number(balance);}
  function paymentMatches(pe,doc,amount){
    const receive=doc.doctype==='Sales Invoice',refs=pe?.references||[];
    const sum=refs.reduce((s,r)=>s+Number(r.allocated_amount),0);
    return payable(doc)&&paymentAmount(amount,doc.outstanding_amount)&&pe?.doctype==='Payment Entry'&&pe.company===doc.company
      &&pe.payment_type===(receive?'Receive':'Pay')&&pe.party===(receive?doc.customer:doc.supplier)
      &&refs.length>0&&refs.every(r=>r.reference_doctype===doc.doctype&&r.reference_name===doc.name&&Number(r.allocated_amount)>=0)
      &&Math.abs(sum-Number(amount))<0.000001&&Math.abs(Number(receive?pe.paid_amount:pe.received_amount)-Number(amount))<0.000001
      &&!(pe.deductions||[]).length&&!(pe.taxes||[]).length&&Math.abs(Number(pe.difference_amount||0))<0.000001
      &&Number(pe.paid_amount)>0&&Number(pe.received_amount)>0;
  }
  return {quantity,available,version:'0.5.4',supported,payable,pieSeries,reportComposition,validItem,paymentAmount,paymentMatches};
});

/* Grupo Perla 0.5.8: native records, compact invoice presentation and pie charts. */
(() => {
 'use strict';
 if(window.__gpDocumentExperience054)return; window.__gpDocumentExperience054=true;
 const core=window.PerlaDocumentCore;
 const enabled=()=>document.documentElement.classList.contains('perla-ui');
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
 const num=x=>new Intl.NumberFormat(window.PerlaI18n.locale(),{maximumFractionDigits:2,minimumFractionDigits:2}).format(Number(x)||0);
 const money=(x,c)=>num(x)+(c?' '+c:'');
 const date=x=>/^\d{4}-\d{2}-\d{2}$/.test(x||'')?x.slice(8,10)+'/'+x.slice(5,7)+'/'+x.slice(0,4):x||(window.PerlaI18n.language()==='en'?"No date":"Sin fecha");
 const cfg=dt=>dt==='Purchase Invoice'?{party:'supplier_name',key:'supplier',label:(window.PerlaI18n.language()==='en'?"Supplier":"Proveedor"),title:(window.PerlaI18n.language()==='en'?"Purchase invoice":"Factura de compra"),day:'posting_date',due:'due_date'}:dt==='Quotation'?{party:'customer_name',key:'party_name',label:(window.PerlaI18n.language()==='en'?"Customer":"Cliente"),title:(window.PerlaI18n.language()==='en'?"Quotation":"Cotización"),day:'transaction_date',due:'valid_till'}:{party:'customer_name',key:'customer',label:(window.PerlaI18n.language()==='en'?"Customer":"Cliente"),title:(window.PerlaI18n.language()==='en'?"Invoice":"Factura"),day:'posting_date',due:'due_date'};
 let pendingAction=null,frame=0,attempts=0;
 function schedule(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;install();decorateForm(typeof cur_frm==='undefined'?null:cur_frm);renderReport();});}
 function actionButton(label,fn){const b=el('button','',label);b.type='button';b.addEventListener('click',fn);return b;}
 function navigateDoc(dt,name,action){pendingAction=action?{dt,name,action,expires:Date.now()+10000}:null;frappe.set_route('Form',dt,name);}
 async function payment(frm,kind='Parcial',cashOnly=false){
   if(!core.payable(frm.doc)||!frappe.model.can_create('Payment Entry')||frm.__gpPaymentBusy)return;
   frm.__gpPaymentBusy=true;
   try{await frm.reload_doc();}catch(_){frm.__gpPaymentBusy=false;return;}
   const d=frm.doc,receive=d.doctype==='Sales Invoice',ic=d.currency,lc=d.party_account_currency||ic;
   if(!core.payable(d)){frm.__gpPaymentBusy=false;return;}
   let bc;
   try{bc=(await frappe.call({method:'frappe.client.get_value',args:{doctype:'Company',filters:{name:d.company},fieldname:'default_currency'}})).message?.default_currency;}catch(_){frm.__gpPaymentBusy=false;return;}
   if(!bc){frm.__gpPaymentBusy=false;frappe.msgprint((window.PerlaI18n.language()==='en'?"The company base currency could not be retrieved.":"No se pudo consultar la moneda base de la empresa."));return;}
   const factor=lc===ic?1:Number(d.conversion_rate),balance=Number(d.outstanding_amount)/factor;
   let busy=false,finished=false,updating=false;
   const update=()=>{
     if(updating)return;updating=true;
     try{
       const pc=dialog.get_value('payment_currency'),same=pc===ic,full=dialog.get_value('kind')==='Completo';
       const rate=same?1:Number(dialog.get_value('manual_rate'));
       const raw=full?Math.round(balance*rate*100)/100:Number(dialog.get_value('payment_amount'));
       const prop=(field,key,value)=>{if(dialog.fields_dict[field].df[key]!==value)dialog.set_df_property(field,key,value);};
       prop('manual_rate','label',(window.PerlaI18n.language()==='en'?"Manual exchange rate: 1 ":"Tasa manual: 1 ")+ic+' = ___ '+(pc||(window.PerlaI18n.language()==='en'?"payment currency":"moneda de pago")));
       prop('manual_rate','read_only',same);
       if(same&&Number(dialog.get_value('manual_rate'))!==1)dialog.set_value('manual_rate',1);
       prop('base_rate','hidden',bc===ic||bc===pc);prop('base_rate','reqd',bc!==ic&&bc!==pc);
       prop('payment_amount','label',(window.PerlaI18n.language()==='en'?"Payment amount (":"Importe del pago (")+(pc||'')+')');prop('payment_amount','read_only',full);
       if(full&&rate>0)dialog.set_value('payment_amount',Math.round(balance*rate*100)/100);
       const applied=full?balance:raw/rate;
       const box=dialog.fields_dict.conversion.$wrapper[0];box.replaceChildren();
       if(rate>0&&raw>0&&Number.isFinite(applied)){box.append(el('p','',(window.PerlaI18n.language()==='en'?"Amount applied to the invoice: ":"Se descontará de la factura: ")+money(applied,ic)),el('p','',(window.PerlaI18n.language()==='en'?"Estimated remaining balance: ":"Saldo restante estimado: ")+money(balance-applied,ic)));}
       else box.append(el('p','gp-document-note',(window.PerlaI18n.language()==='en'?"Enter the currency, manual rate and amount to see the conversion.":"Indica la moneda, la tasa manual y el importe para ver la conversión.")));
     }finally{updating=false;}
   };
   const dialog=new frappe.ui.Dialog({title:cashOnly?(window.PerlaI18n.language()==='en'?"Receive cash payment":"Cobro en efectivo"):receive?(window.PerlaI18n.language()==='en'?"Receive payment with a manual rate":"Cobro con tasa manual"):(window.PerlaI18n.language()==='en'?"Make payment with a manual rate":"Pago con tasa manual"),fields:[
     {fieldname:'info',fieldtype:'HTML',options:(window.PerlaI18n.language()==='en'?"<p>Invoice balance: <strong>":"<p>Saldo de la factura: <strong>")+esc(money(balance,ic))+(window.PerlaI18n.language()==='en'?"</strong></p><p class=\"gp-document-note\">Record money already received or paid. Enter the exchange rate manually for this payment.</p>":"</strong></p><p class=\"gp-document-note\">Registra dinero ya recibido o pagado. La tasa se introduce manualmente para este pago.</p>")},
     {fieldname:'kind',fieldtype:'Select',label:(window.PerlaI18n.language()==='en'?"Payment type":"Tipo de pago"),options:['Completo','Parcial'],default:kind,onchange:()=>setTimeout(update,0)},
     {fieldname:'payment_currency',fieldtype:'Link',options:'Currency',label:(window.PerlaI18n.language()==='en'?"Payment currency":"Moneda del pago"),reqd:1,default:ic,get_query:()=>({filters:{enabled:1}}),onchange:()=>{dialog.set_value('account','');dialog.set_value('manual_rate',dialog.get_value('payment_currency')===ic?1:null);update();}},
     {fieldname:'manual_rate',fieldtype:'Float',precision:9,label:(window.PerlaI18n.language()==='en'?"Manual exchange rate":"Tasa manual"),reqd:1,default:1,onchange:()=>setTimeout(update,0)},
     {fieldname:'base_rate',fieldtype:'Float',precision:9,label:(window.PerlaI18n.language()==='en'?"Additional manual exchange rate: 1 ":"Tasa manual adicional: 1 ")+ic+' = ___ '+bc,hidden:1,description:(window.PerlaI18n.language()==='en'?"Required when the company base currency differs from both payment currencies.":"Necesaria cuando la moneda base de la empresa es distinta de las dos monedas del pago.")},
     {fieldname:'payment_amount',fieldtype:'Currency',label:(window.PerlaI18n.language()==='en'?"Payment amount":"Importe del pago"),reqd:1,default:kind==='Completo'?balance:null,onchange:()=>setTimeout(update,0)},
     {fieldname:'conversion',fieldtype:'HTML'},
     {fieldname:'account',fieldtype:'Link',options:'Account',label:receive?(window.PerlaI18n.language()==='en'?"Receiving account":"Cuenta que recibe el dinero"):(window.PerlaI18n.language()==='en'?"Paying account":"Cuenta de la que sale el dinero"),reqd:1,get_query:()=>({filters:{company:d.company,is_group:0,disabled:0,account_type:cashOnly?'Cash':['in',['Bank','Cash']],account_currency:dialog.get_value('payment_currency')}}),description:(window.PerlaI18n.language()==='en'?"Must be a company account in the payment currency.":"Debe ser una cuenta de la empresa en la moneda del pago.")},
     {fieldname:'mode_of_payment',fieldtype:'Link',options:'Mode of Payment',label:(window.PerlaI18n.language()==='en'?"Payment method":"Forma de pago"),reqd:1,get_query:()=>({filters:cashOnly?{enabled:1,type:'Cash'}:{enabled:1}})},
     {fieldname:'posting_date',fieldtype:'Date',label:(window.PerlaI18n.language()==='en'?"Payment date":"Fecha del pago"),reqd:1,default:frappe.datetime.get_today()},
     {fieldname:'reference_no',fieldtype:'Data',label:(window.PerlaI18n.language()==='en'?"Reference / receipt":"Referencia / comprobante"),description:(window.PerlaI18n.language()==='en'?"Required for bank accounts.":"Obligatoria para cuentas bancarias.")},
     {fieldname:'notes',fieldtype:'Small Text',label:(window.PerlaI18n.language()==='en'?"Notes":"Notas")},
     {fieldname:'result',fieldtype:'HTML'}
   ],primary_action_label:(window.PerlaI18n.language()==='en'?"Review payment":"Revisar pago"),async primary_action(v){
     if(busy||finished)return;
     const rate=Number(v.manual_rate),amount=Number(v.payment_amount);
     if(!(rate>0&&Number.isFinite(rate)&&amount>0&&Number.isFinite(amount))){frappe.msgprint((window.PerlaI18n.language()==='en'?"Enter a rate and amount greater than zero.":"Introduce una tasa y un importe mayores que cero."));return;}
     if(v.kind==='Parcial'&&amount/rate>balance+0.0000001){frappe.msgprint((window.PerlaI18n.language()==='en'?"The converted amount exceeds the outstanding balance.":"El importe convertido supera el saldo pendiente."));return;}
     busy=true;dialog.disable_primary_action();
     const args={doctype:d.doctype,name:d.name,...v,cash_only:cashOnly?1:0};delete args.info;delete args.conversion;delete args.result;
     try{
       const r=await frappe.call({method:'perla_ui.payments.prepare',args,freeze:true,freeze_message:(window.PerlaI18n.language()==='en'?"Validating conversion and balance…":"Validando conversión y saldo…")}),prepared=r.message;
       const s=prepared.summary,pe=prepared.doc;
       if(!pe||!s)throw Error((window.PerlaI18n.language()==='en'?"Incomplete response":"Respuesta incompleta"));
       const review=new frappe.ui.Dialog({title:(window.PerlaI18n.language()==='en'?"Review ":"Revisar ")+(receive?(window.PerlaI18n.language()==='en'?"receipt":"cobro"):(window.PerlaI18n.language()==='en'?"payment":"pago"))+(window.PerlaI18n.language()==='en'?" and exchange rate":" y tasa"),fields:[{fieldname:'summary',fieldtype:'HTML',options:'<div class="gp-payment-review"><p><b>'+esc(d[cfg(d.doctype).party]||d[cfg(d.doctype).key])+(window.PerlaI18n.language()==='en'?"</b></p><p>Payment: <b>":"</b></p><p>Pago: <b>")+esc(money(s.payment_amount,prepared.payment_currency))+(window.PerlaI18n.language()==='en'?"</b></p><p>Manual exchange rate: 1 ":"</b></p><p>Tasa manual: 1 ")+esc(ic)+' = '+esc(core.quantity(s.rate))+' '+esc(prepared.payment_currency)+(window.PerlaI18n.language()==='en'?"</p><p>Amount applied: ":"</p><p>Se descontará: ")+esc(money(s.invoice_applied,ic))+(window.PerlaI18n.language()==='en'?"</p><p>Remaining balance: ":"</p><p>Saldo restante: ")+esc(money(s.invoice_remaining,ic))+(window.PerlaI18n.language()==='en'?"</p><p>Account: ":"</p><p>Cuenta: ")+esc(v.account)+'</p><p>'+esc(date(v.posting_date))+' · '+esc(__(v.mode_of_payment))+'</p>'+(prepared.exchange_difference?(window.PerlaI18n.language()==='en'?"<p>Accounting exchange difference: ":"<p>Diferencia de cambio contable: ")+esc(money(prepared.exchange_difference,prepared.company_currency))+'</p>':'')+(window.PerlaI18n.language()==='en'?"<p class=\"gp-document-note\">Confirming records a payment entry; it does not make a bank transfer.</p></div>":"<p class=\"gp-document-note\">Confirmar registra la entrada de pago; no realiza una transferencia bancaria.</p></div>")}],primary_action_label:(window.PerlaI18n.language()==='en'?"Confirm entry":"Confirmar registro"),async primary_action(){
         if(finished)return;finished=true;review.disable_primary_action();let saved;
         try{
           const fresh=(await frappe.call({method:'perla_ui.payments.prepare',args,freeze:true})).message;
           if(['ledger_applied','payment_amount','rate','party_rate','bank_rate'].some(k=>Math.abs(fresh.summary[k]-s[k])>0.0000001))throw Error((window.PerlaI18n.language()==='en'?"The balance changed; review it again":"El saldo cambió; vuelve a revisar"));
           saved=(await frappe.call({method:'frappe.client.insert',args:{doc:fresh.doc},freeze:true})).message;
           if(!saved?.name)throw Error((window.PerlaI18n.language()==='en'?"Missing identifier":"Sin identificador"));
           const posted=(await frappe.call({method:'frappe.client.submit',args:{doc:saved},freeze:true})).message;
           if(Number(posted?.docstatus)!==1)throw Error((window.PerlaI18n.language()==='en'?"Confirmation pending":"Confirmación pendiente"));
           review.hide();dialog.hide();await frm.reload_doc();frappe.show_alert({message:(window.PerlaI18n.language()==='en'?"Payment and exchange rate recorded. Balance updated.":"Pago y tasa registrados. Saldo actualizado."),indicator:'green'});
         }catch(_){review.hide();dialog.fields_dict.result.$wrapper[0].replaceChildren(el('p','gp-document-note',saved?.name?(window.PerlaI18n.language()==='en'?"Review entry ":"Revisa la entrada ")+saved.name+(window.PerlaI18n.language()==='en'?" before repeating the payment.":" antes de repetir el pago."):(window.PerlaI18n.language()==='en'?"The result was not confirmed. Check the balance and payment entries before repeating.":"No se confirmó el resultado. Revisa el saldo y las entradas de pago antes de repetir.")));dialog.disable_primary_action();if(saved?.name)dialog.fields_dict.result.$wrapper[0].append(actionButton((window.PerlaI18n.language()==='en'?"Review entry":"Revisar entrada"),()=>{dialog.hide();frappe.set_route('Form','Payment Entry',saved.name);}));await frm.reload_doc();}
       }});review.show();
     }catch(_){frappe.msgprint((window.PerlaI18n.language()==='en'?"The payment could not be prepared. Check the details. No payment entry was sent.":"No se pudo preparar el pago. Revisa los datos indicados. No se ha enviado ningún registro de pago."));}
     finally{busy=false;if(!finished)dialog.enable_primary_action();}
   }});
   dialog.$wrapper.addClass('gp-product-dialog');
   let conversionTimer;
   dialog.$wrapper.on('input.gpManualFX change.gpManualFX','input[data-fieldname="manual_rate"], input[data-fieldname="payment_amount"]',()=>{clearTimeout(conversionTimer);conversionTimer=setTimeout(update,80);});
   dialog.$wrapper.on('hidden.bs.modal',()=>{clearTimeout(conversionTimer);frm.__gpPaymentBusy=false;});dialog.show();update();
 }
 function listActions(lv,name){
   const d=(lv.data||[]).find(x=>x.name===name);if(!d)return;
   const doc={...d,doctype:lv.doctype};
   const dialog=new frappe.ui.Dialog({title:name,fields:[{fieldname:'actions',fieldtype:'HTML'}]});
   const box=el('div','gp-document-actions');
   const add=(label,action)=>box.append(actionButton(label,()=>{dialog.hide();navigateDoc(lv.doctype,name,action);}));
   add(Number(d.docstatus)===0?(window.PerlaI18n.language()==='en'?"Open / edit":"Abrir / editar"):(window.PerlaI18n.language()==='en'?"Open invoice":"Abrir factura"),'edit');
   if(core.payable(doc)&&frappe.model.can_create('Payment Entry')){add((window.PerlaI18n.language()==='en'?"Add payment":"Añadir pago"),'payment');if(doc.doctype==='Sales Invoice')add((window.PerlaI18n.language()==='en'?"Receive cash":"Cobrar en efectivo"),'cash');}
   add((window.PerlaI18n.language()==='en'?"Preview / print":"Vista previa / imprimir"),'print');add((window.PerlaI18n.language()==='en'?"History":"Historial"),'history');
   dialog.fields_dict.actions.$wrapper.empty().append(box);dialog.show();
 }
 function patchLists(){
   const proto=frappe.views?.ListView?.prototype;if(!proto||proto.__gpDocuments054)return;
   proto.__gpDocuments054=true;
   const oldFields=proto.get_fields;
   proto.get_fields=function(){const fields=oldFields.apply(this,arguments);if(!enabled()||!core.supported(this.doctype))return fields;const c=cfg(this.doctype);return [...new Set([...fields,...['name','docstatus','status','grand_total','currency',c.party,c.key,c.day,c.due,...(this.doctype==='Quotation'?[]:['outstanding_amount','party_account_currency','is_return'])].filter(f=>frappe.meta.has_field(this.doctype,f)||['name','docstatus'].includes(f))])];};
   const oldRow=proto.get_list_row_html;
   proto.get_list_row_html=function(doc,options={}){
     if(!enabled()||!core.supported(this.doctype))return oldRow.apply(this,arguments);
     const c=cfg(this.doctype),url='/desk/'+frappe.router.slug(this.doctype)+'/'+encodeURIComponent(doc.name);
     const left=(window.PerlaI18n.language()==='en'?"<span class=\"level-item select-like\"><input class=\"list-row-checkbox\" type=\"checkbox\" aria-label=\"Select ":"<span class=\"level-item select-like\"><input class=\"list-row-checkbox\" type=\"checkbox\" aria-label=\"Seleccionar ")+esc(doc.name)+'" data-doctype="'+esc(this.doctype)+'" data-name="'+esc(doc.name)+'"></span><a class="gp-document-row" data-doctype="'+esc(this.doctype)+'" data-name="'+esc(doc.name)+'" href="'+esc(url)+'"><span class="gp-document-party">'+esc(doc[c.party]||doc[c.key]||doc.name)+'</span><span class="gp-document-amount">'+esc(money(doc.grand_total,doc.currency))+'</span><span class="gp-document-number">'+esc(doc.name)+'</span><span class="gp-document-date">'+(this.doctype==='Quotation'?(window.PerlaI18n.language()==='en'?"Valid until ":"Válida hasta "):(window.PerlaI18n.language()==='en'?"Due on ":"Vence el "))+esc(date(doc[c.due]))+'</span><span class="gp-document-state">'+esc(__(doc.status||''))+'</span></a>';
     const right='<button type="button" class="gp-row-actions" data-gp-document="'+esc(doc.name)+(window.PerlaI18n.language()==='en'?"\" aria-label=\"Options for ":"\" aria-label=\"Opciones de ")+esc(doc.name)+'">⋯</button>';
     return this.get_list_row_html_skeleton(left,right,options);
   };
   const oldRender=proto.render_list;
   proto.render_list=function(){const r=oldRender.apply(this,arguments);if(core.supported(this.doctype)){
     this.$result?.toggleClass('gp-document-list',enabled());
     if(!this.__gpActionBound054){this.__gpActionBound054=true;this.__gpActionBound=true;this.$result?.off('.gp050').off('.gp051').off('.gp052');this.$result?.on('click.gp054','.gp-row-actions',e=>{e.preventDefault();e.stopPropagation();listActions(this,e.currentTarget.dataset.gpDocument);});}
   }return r;};
 }

 async function editProduct(state,item){
   await new Promise(resolve=>frappe.after_ajax(resolve));
   const frm=state.frm,c=cfg(frm.doctype);
   if(Number(frm.doc.docstatus)!==0){state.grid.hidden=false;frm.fields_dict.items.grid.grid_rows_by_docname?.[item?.name]?.toggle_view(true);return;}
   if(!frm.doc.company||!frm.doc[c.key]){frappe.msgprint((window.PerlaI18n.language()==='en'?"First select the company and ":"Selecciona primero la empresa y ")+c.label.toLowerCase()+'.');return;}
   const fields=[
     {fieldname:'item_code',fieldtype:'Link',options:'Item',label:(window.PerlaI18n.language()==='en'?"Product":"Producto"),reqd:1,default:item?.item_code,onchange:()=>refreshStock(),get_query:()=>{
       const query=frm.fields_dict.items.grid.get_field('item_code').get_query;
       const row=item||(frm.doc.items||[]).find(x=>!x.item_code);
       return typeof query==='function'?query(frm.doc,row?.doctype||frm.fields_dict.items.df.options,row?.name):{filters:{disabled:0,has_variants:0,[frm.doctype==='Purchase Invoice'?'is_purchase_item':'is_sales_item']:1}};
     }},
     {fieldname:'stock_info',fieldtype:'HTML'},
     {fieldname:'qty',fieldtype:'Float',label:(window.PerlaI18n.language()==='en'?"Quantity":"Cantidad"),reqd:1,default:item?.qty||1},
     {fieldname:'rate',fieldtype:'Currency',label:(window.PerlaI18n.language()==='en'?"Unit price (":"Precio unitario (")+(frm.doc.currency||'')+')',default:item?.rate,description:(window.PerlaI18n.language()==='en'?"Leave blank to use the ERPNext price.":"Si lo dejas vacío, se utiliza el precio de ERPNext.")}
   ];
   if(frm.doctype!=='Quotation')fields.push({fieldname:'warehouse',fieldtype:'Link',options:'Warehouse',label:(window.PerlaI18n.language()==='en'?"Warehouse":"Almacén"),default:item?.warehouse||frm.doc.set_warehouse,get_query:()=>({filters:{company:frm.doc.company,is_group:0}})});
   let stockRequest=0;
   const refreshStock=async()=>{
     const request=++stockRequest,code=dialog.get_value('item_code'),box=dialog.fields_dict.stock_info.$wrapper[0];
     box.replaceChildren();if(!code)return;box.append(el('p','gp-document-note',(window.PerlaI18n.language()==='en'?"Checking availability by warehouse…":"Consultando disponibilidad por almacén…")));
     try {
       const r=await frappe.call({method:'frappe.client.get_list',args:{doctype:'Bin',fields:['warehouse','actual_qty','reserved_stock','stock_uom'],filters:{item_code:code,company:frm.doc.company},order_by:'warehouse asc',limit_page_length:501},freeze:false});
       if(request!==stockRequest)return;
       const rows=r.message;if(!Array.isArray(rows)||rows.length>=501)throw Error('Incomplete');box.replaceChildren();
       box.append(el('strong','',(window.PerlaI18n.language()==='en'?"Availability by warehouse":"Disponibilidad por almacén")));
       if(!rows.length)box.append(el('p','gp-document-note',(window.PerlaI18n.language()==='en'?"No stock recorded in the warehouses you can access.":"Sin existencias registradas en los almacenes que puedes consultar.")));
       for(const row of rows){const line=el('div','gp-stock-row');line.append(el('b','',row.warehouse),el('span','',core.quantity(core.available(row))+' '+(row.stock_uom||'')+(window.PerlaI18n.language()==='en'?" available":" disponibles")),el('small','',(window.PerlaI18n.language()==='en'?"On hand: ":"Existencia: ")+core.quantity(row.actual_qty)+(window.PerlaI18n.language()==='en'?" · Reserved: ":" · Reservado: ")+core.quantity(row.reserved_stock)));box.append(line);}
       box.append(el('p','gp-document-note',(window.PerlaI18n.language()==='en'?"On-hand stock minus physical reservations, in the stock unit. Validated again on submission.":"Existencia menos reserva física, en la unidad de inventario. Se vuelve a validar al confirmar.")));
     } catch(_){if(request===stockRequest)box.replaceChildren(el('p','gp-document-note',(window.PerlaI18n.language()==='en'?"Your permissions did not allow a stock lookup. You can continue; ERPNext will validate the movement.":"No se pudo consultar el inventario con tus permisos. Puedes continuar y ERPNext validará el movimiento.")));}
   };
   const dialog=new frappe.ui.Dialog({title:item?(window.PerlaI18n.language()==='en'?"Edit product":"Editar producto"):(window.PerlaI18n.language()==='en'?"Add product":"Añadir producto"),fields,primary_action_label:item?(window.PerlaI18n.language()==='en'?"Apply changes":"Aplicar cambios"):(window.PerlaI18n.language()==='en'?"Add product":"Añadir producto"),async primary_action(values){
     if(!core.validItem(values)){frappe.msgprint((window.PerlaI18n.language()==='en'?"Select a product, a quantity greater than zero and a valid price.":"Selecciona un producto, una cantidad mayor que cero y un precio válido."));return;}
     dialog.disable_primary_action();
     try{
       let row=item||(frm.doc.items||[]).find(x=>!x.item_code);
       if(!row)row=frm.add_child('items');
       await frappe.model.set_value(row.doctype,row.name,'item_code',values.item_code);
       await new Promise(resolve=>frappe.after_ajax(resolve));
       await frappe.model.set_value(row.doctype,row.name,'qty',Number(values.qty));
       if(values.warehouse)await frappe.model.set_value(row.doctype,row.name,'warehouse',values.warehouse);
       const raw=dialog.fields_dict.rate.$input.val().trim();
       if(raw!=='')await frappe.model.set_value(row.doctype,row.name,'rate',Number(values.rate));
       await new Promise(resolve=>frappe.after_ajax(resolve));
       frm.refresh_field('items');frm.dirty();renderForm(state);dialog.hide();
       state.items.scrollIntoView({block:'center',behavior:'smooth'});
     }catch(error){frappe.msgprint((window.PerlaI18n.language()==='en'?"The item could not be completed. Check the details and try again.":"No se pudo completar el producto. Revisa los datos y vuelve a intentar."));}
     finally{dialog.enable_primary_action();}
   }});
   dialog.$wrapper.addClass('gp-product-dialog');dialog.show();
   const qtyControl=dialog.fields_dict.qty,nativeQtyFormat=qtyControl.format_for_input;
   qtyControl.format_for_input=function(value){return value!=null&&value!==''&&Number.isInteger(Number(value))?format_number(value,this.get_number_format(),0):nativeQtyFormat.call(this,value);};
   qtyControl.set_input(qtyControl.get_value());
   if(!item)dialog.fields_dict.rate.$input.val('');
   if(item?.item_code)refreshStock();
 }
 const reportCards=new Map();
 let reportBox,reportKey='',reportFrame=0;
 function reportSchedule(){if(!reportFrame)reportFrame=requestAnimationFrame(()=>{reportFrame=0;renderReport();});}
 function patchNumberCards(){
   const p=frappe.widget?.widget_factory?.number_card?.prototype;if(!p||p.__gpReports054)return;
   p.__gpReports054=true;const old=p.render_number;
   p.render_number=function(){const value=old.apply(this,arguments);reportCards.set(this.widget?.[0],this);reportSchedule();return value;};
 }
 function cardCurrency(w){return w?.card_doc?.currency||frappe.boot?.sysdefaults?.currency||frappe.defaults.get_global_default('currency')||'';}
 function renderReport(){
   if(window.PerlaInventoryReports)return;
   if(!enabled()||!location.pathname.toLowerCase().endsWith('/dashboard.'))return;
   const widgets=[...document.querySelectorAll('.number-widget-box')].filter(n=>n.getClientRects().length);
   const first=widgets[0],main=first?.closest('.layout-main-section');if(!main)return;
   if(!reportBox||!reportBox.isConnected){reportBox=el('section','gp-report-charts');reportBox.setAttribute('aria-label',(window.PerlaI18n.language()==='en'?"Report charts":"Gráficas de reportes"));main.prepend(reportBox);reportKey='';}
   const byTitle=title=>{const node=widgets.find(n=>window.PerlaI18n.t(n.querySelector('.widget-title')?.textContent.trim())===title);return reportCards.get(node);};
   const sales=byTitle((window.PerlaI18n.language()==='en'?"Total Sales":"Total de Ventas")),expenses=byTitle((window.PerlaI18n.language()==='en'?"Expenses":"Gastos")),profit=byTitle((window.PerlaI18n.language()==='en'?"Profit":"Utilidades"));
   const values=[sales?.number,expenses?.number,profit?.number];
   const key=JSON.stringify(values.map(x=>x??null));if(key!==reportKey){
     reportKey=key;let financial=reportBox.querySelector('.gp-report-financial');if(!financial){financial=el('div','gp-document-card gp-report-financial');reportBox.prepend(financial);}
     financial.replaceChildren(el('h2','',(window.PerlaI18n.language()==='en'?"Sales, expenses and profit":"Ventas, gastos y utilidad")));
     if(values.some(x=>x==null)){financial.append(el('p','gp-document-note',(window.PerlaI18n.language()==='en'?"Loading dashboard figures…":"Cargando las cifras del panel…")));}
     else{
       const currencies=[sales,expenses,profit].map(cardCurrency);const composition=core.reportComposition(...values.map(Number),currencies);
       const canvas=el('div');financial.append(canvas);
       if(composition)new frappe.Chart(canvas,{type:'pie',data:composition});
       else{canvas.append(el('p','gp-document-note',(window.PerlaI18n.language()==='en'?"These figures do not form a comparable total.":"Estas cifras no forman un total comparable.")));
         [(window.PerlaI18n.language()==='en'?"Sales":"Ventas"),(window.PerlaI18n.language()==='en'?"Expenses":"Gastos"),(window.PerlaI18n.language()==='en'?"Profit":"Utilidad")].forEach((label,i)=>canvas.append(el('p','',label+': '+money(values[i],currencies[i]))));}
       financial.append(el('p','gp-document-note',(window.PerlaI18n.language()==='en'?"Expenses and profit for the summary period. Expenses + profit = sales.":"Gastos y utilidad del período incluido en el resumen. Gastos + utilidad = ventas.")));
     }
   }
   if(!reportBox.querySelector('.gp-report-receivables')){
     const debt=el('details','gp-document-card gp-report-receivables');debt.append(el('summary','',(window.PerlaI18n.language()==='en'?"Accounts receivable":"Cuentas por cobrar")));reportBox.append(debt);
     const canvas=el('div');debt.append(canvas);let busy=false;
     const refresh=async()=>{
       if(busy)return;busy=true;canvas.replaceChildren(el('p','gp-document-note',(window.PerlaI18n.language()==='en'?"Loading customer balances…":"Cargando saldos por cliente…")));
       try{
         const filters=[['docstatus','=',1],['is_return','=',0],['outstanding_amount','>',0]];
         const company=frappe.defaults.get_user_default('Company');if(company)filters.push(['company','=',company]);
         const r=await frappe.call({method:'frappe.client.get_list',args:{doctype:'Sales Invoice',fields:['customer_name','party_account_currency',{SUM:'outstanding_amount',as:'balance'}],filters,group_by:'customer_name, party_account_currency',order_by:'party_account_currency asc',limit_page_length:501},freeze:false});
         const rows=r.message;if(!Array.isArray(rows)||rows.length>=501)throw new Error('Incomplete');canvas.replaceChildren();
         const groups=new Map();for(const row of rows){if(!row.party_account_currency||!Number.isFinite(Number(row.balance)))throw new Error('Invalid');if(!groups.has(row.party_account_currency))groups.set(row.party_account_currency,[]);groups.get(row.party_account_currency).push(row);}
         if(!rows.length)canvas.append(el('p','gp-document-note',(window.PerlaI18n.language()==='en'?"No outstanding balances.":"No hay saldos pendientes.")));
         for(const [currency,items]of groups){const host=el('div');canvas.append(host);new frappe.Chart(host,{type:'pie',data:{labels:items.map(x=>x.customer_name||(window.PerlaI18n.language()==='en'?"Unnamed":"Sin nombre")),datasets:[{name:(window.PerlaI18n.language()==='en'?"Outstanding balance · ":"Saldo pendiente · ")+currency,values:items.map(x=>Number(x.balance))}]}});}
         debt.dataset.loaded=String(Date.now());
       }catch(_){canvas.replaceChildren(el('p','gp-document-note',(window.PerlaI18n.language()==='en'?"The accounts receivable chart could not be loaded.":"No se pudo cargar la gráfica de cuentas por cobrar.")));}
       finally{busy=false;}
     };
     const actions=el('div','gp-document-secondary');actions.append(actionButton((window.PerlaI18n.language()==='en'?"Refresh chart":"Actualizar gráfica"),refresh));debt.append(actions);debt.addEventListener('toggle',()=>{if(debt.open&&!debt.dataset.loaded)refresh();});
   }
 }
 function card(state,title){const c=el('section','gp-document-card');c.append(el('h2','',title));state.edit.append(c);return c;}
 function foldCard(state,label,open=false){const c=el('details','gp-document-card gp-fold-card');c.open=open;const summary=el('summary'),heading=el('span','gp-fold-heading'),title=el('strong','',label),caption=el('span','gp-fold-caption');heading.append(title,caption);summary.append(heading,el('span','gp-fold-arrow','›'));const body=el('div','gp-fold-body');c.append(summary,body);state.edit.append(c);return {root:c,title,caption,body};}
 function moveField(state,name,target){
   const f=state.frm.fields_dict[name];if(!f?.$wrapper?.[0])return;
   const w=f.$wrapper[0];const mark=document.createComment('gp054:'+name);w.before(mark);state.moves.push({w,mark});target.append(w);
 }
 function restoreFields(state){for(const {w,mark}of state.moves){if(mark.parentNode)mark.replaceWith(w);}state.moves=[];}
 function showFull(state){
   $(state.frm.page?.wrapper||state.frm.wrapper).removeClass('gp-simple-mode');
   restoreFields(state);state.native.classList.remove('gp-document-native-hidden');state.edit.hidden=true;
   state.preview.hidden=true;state.history.hidden=true;state.mode='full';state.fullButton.textContent=(window.PerlaI18n.language()==='en'?"Back to the Simple layout":"Volver al modelo Simple");
   state.frm.footer?.wrapper?.removeClass?.('gp-document-native-hidden');
 }
 function populateCards(state){
   const frm=state.frm,c=cfg(frm.doctype);state.edit.replaceChildren();state.moves=[];
   $(frm.page?.wrapper||frm.wrapper).addClass('gp-simple-mode');
   state.documentCard=foldCard(state,c.title);state.identity=state.documentCard.title;
   const dates=el('div','gp-field-grid');state.documentCard.body.append(dates);for(const f of [c.day,c.due])moveField(state,f,dates);
   state.seriesBox=el('details','gp-series-details');state.seriesBox.append(el('summary','',(window.PerlaI18n.language()==='en'?"Numbering series":"Serie de numeración")));moveField(state,'naming_series',state.seriesBox);state.documentCard.body.append(state.seriesBox);
   if(frm.doctype==='Purchase Invoice'){const supplierRef=el('div','gp-field-grid');state.documentCard.body.append(supplierRef);for(const f of ['bill_no','bill_date'])moveField(state,f,supplierRef);}
   state.businessCard=foldCard(state,(window.PerlaI18n.language()==='en'?"Company":"Empresa"));state.business=state.businessCard.caption;
   for(const f of ['company','company_address','company_address_display'])moveField(state,f,state.businessCard.body);const currencyFields=el('div','gp-field-grid');state.businessCard.body.append(currencyFields);for(const f of ['currency','conversion_rate'])moveField(state,f,currencyFields);
   state.partyCard=foldCard(state,c.label,!frm.doc[c.key]);const party=state.partyCard.body;for(const f of (frm.doctype==='Quotation'?['quotation_to','party_name','contact_person','contact_email']: [c.key,'contact_person','contact_email']))moveField(state,f,party);
   for(const f of [frm.doctype==='Purchase Invoice'?'supplier_address':'customer_address','address_display'])moveField(state,f,party);
   const products=card(state,(window.PerlaI18n.language()==='en'?"Items":"Artículos"));state.items=el('div','gp-document-items');products.append(state.items);
   state.grid=el('div','gp-document-native-items');state.grid.hidden=true;products.append(state.grid);moveField(state,'items',state.grid);
   const itemActions=el('div','gp-document-secondary');
   state.addItem=actionButton((window.PerlaI18n.language()==='en'?"+ Add product":"+ Añadir producto"),()=>editProduct(state));
   itemActions.append(state.addItem,actionButton((window.PerlaI18n.language()==='en'?"Edit items table":"Editar tabla de artículos"),()=>{state.grid.hidden=!state.grid.hidden;if(!state.grid.hidden)state.grid.scrollIntoView({block:'nearest'});}));products.append(itemActions);
   const inventory=el('details','gp-series-details');inventory.append(el('summary','',(window.PerlaI18n.language()==='en'?"Warehouse and stock movement":"Almacén y movimiento de inventario")));products.append(inventory);moveField(state,'update_stock',inventory);moveField(state,'set_warehouse',inventory);
   const terms=foldCard(state,(window.PerlaI18n.language()==='en'?"Notes and terms":"Notas y condiciones"));terms.caption.textContent=(window.PerlaI18n.language()==='en'?"Optional":"Opcional");for(const f of ['tc_name','terms'])moveField(state,f,terms.body);
   state.totals=card(state,(window.PerlaI18n.language()==='en'?"Totals":"Totales"));
   state.paymentBox=card(state,frm.doctype==='Sales Invoice'?(window.PerlaI18n.language()==='en'?"Receipts":"Cobros"):frm.doctype==='Purchase Invoice'?(window.PerlaI18n.language()==='en'?"Payments":"Pagos"):(window.PerlaI18n.language()==='en'?"Invoicing":"Facturación"));
   state.next=actionButton((window.PerlaI18n.language()==='en'?"Continue → Review":"Continuar → Revisar"),()=>showPane(state,'preview'));state.next.className='gp-next-step';state.edit.append(state.next);
   state.native.classList.add('gp-document-native-hidden');state.frm.footer?.wrapper?.addClass?.('gp-document-native-hidden');
   state.mode='edit';state.fullButton.textContent=(window.PerlaI18n.language()==='en'?"Full ERPNext form":"Modelo completo de ERPNext");renderForm(state);
 }
 function showPane(state,mode){
   if(state.mode==='full'){populateCards(state);}
   state.mode=mode;state.edit.hidden=mode!=='edit';state.preview.hidden=mode!=='preview';state.history.hidden=mode!=='history';
   for(const [key,b]of state.buttons)b.setAttribute('aria-selected',String(mode===key));
   const footer=state.frm.footer?.wrapper;
   footer?.toggleClass?.('gp-document-native-hidden',mode!=='history');
   if(mode==='preview')renderPreview(state);
   if(mode==='history'){
     state.history.replaceChildren(el('p','gp-document-note',state.frm.is_new()?(window.PerlaI18n.language()==='en'?"History will be available after saving.":"El historial estará disponible después de guardar."):(window.PerlaI18n.language()==='en'?"Activity and changes recorded in ERPNext.":"Actividad y cambios registrados en ERPNext.")));
     if(!state.frm.is_new()&&!footer?.length)state.history.append(el('p','gp-document-note',(window.PerlaI18n.language()==='en'?"Open the full form to view document activity.":"Abre los detalles completos para consultar la actividad del documento.")));
   }
 }
 function renderForm(state){
   const frm=state.frm,d=frm.doc;if(!d||state.mode==='full')return;
   state.identity.textContent=frm.is_new()?(window.PerlaI18n.language()==='en'?"New ":"Nueva ")+cfg(frm.doctype).title.toLowerCase():d.name;
   state.documentCard.caption.textContent=date(d[cfg(frm.doctype).day])+' · '+(d[cfg(frm.doctype).due]?(frm.doctype==='Quotation'?(window.PerlaI18n.language()==='en'?"Valid until ":"Válida hasta "):(window.PerlaI18n.language()==='en'?"Due on ":"Vence el "))+date(d[cfg(frm.doctype).due]):(window.PerlaI18n.language()==='en'?"Due date not set":"Vencimiento pendiente"));state.seriesBox.hidden=!frm.is_new();
   state.business.textContent=(d.company||(window.PerlaI18n.language()==='en'?"Select the company":"Selecciona la empresa"))+' · '+(d.currency||'');
   state.partyCard.caption.textContent=d[cfg(frm.doctype).party]||d[cfg(frm.doctype).key]||(window.PerlaI18n.language()==='en'?"Select ":"Seleccionar ")+cfg(frm.doctype).label.toLowerCase();
   state.items.replaceChildren();
   const items=(d.items||[]).filter(x=>x.item_code||x.item_name);
   if(!items.length)state.items.append(el('p','gp-document-note',(window.PerlaI18n.language()==='en'?"Add the items for this document.":"Añade los artículos de este documento.")));
   for(const item of items){const row=el('div','gp-document-item');const b=actionButton(item.item_name||item.item_code,()=>editProduct(state,item));row.append(b,el('span','gp-item-value',money(item.amount,d.currency)),el('small','',core.quantity(item.qty)+' '+(item.uom||'')+' × '+money(item.rate,d.currency)));state.items.append(row);}
   state.next.hidden=Number(d.docstatus)!==0;state.buttons.get('edit').textContent=Number(d.docstatus)===0?(window.PerlaI18n.language()==='en'?"1 · Edit":"1 · Editar"):(window.PerlaI18n.language()==='en'?"Document":"Documento");state.buttons.get('preview').textContent=Number(d.docstatus)===0?(window.PerlaI18n.language()==='en'?"2 · Review and confirm":"2 · Revisar y confirmar"):(window.PerlaI18n.language()==='en'?"Preview":"Vista previa");state.addItem.hidden=Number(d.docstatus)!==0;
   state.totals.replaceChildren(el('h2','',(window.PerlaI18n.language()==='en'?"Totals":"Totales")));
   const add=(label,value,currency)=>{const line=el('div','gp-document-total');line.append(el('span','',label),el('span','',money(value,currency)));state.totals.append(line);};
   const grand=Number(d.disable_rounded_total)?Number(d.grand_total):(Number(d.rounded_total)||Number(d.grand_total));
   if(Math.abs(Number(d.total)-grand)>0.000001)add('Subtotal',d.total,d.currency);add('Total',grand,d.currency);
   renderPayments(state);
   let convert=state.edit.querySelector('.gp-quote-invoice');
   const canConvert=frm.doctype==='Quotation'&&Number(d.docstatus)===1&&d.quotation_to==='Customer'&&frappe.model.can_create('Sales Invoice');
   if(canConvert&&!convert){convert=actionButton((window.PerlaI18n.language()==='en'?"Create sales invoice":"Crear factura de venta"),()=>frappe.model.open_mapped_doc({method:'erpnext.selling.doctype.quotation.quotation.make_sales_invoice',frm}));convert.className='gp-quote-invoice';state.edit.append(convert);}if(convert)convert.hidden=!canConvert;
   if(state.mode==='preview')renderPreview(state);
 }
 function renderPayments(state){
   const frm=state.frm,d=frm.doc,box=state.paymentBox;box.replaceChildren(el('h2','',frm.doctype==='Sales Invoice'?(window.PerlaI18n.language()==='en'?"Receipts":"Cobros"):frm.doctype==='Purchase Invoice'?(window.PerlaI18n.language()==='en'?"Payments":"Pagos"):(window.PerlaI18n.language()==='en'?"Invoicing":"Facturación")));
   if(frm.doctype==='Quotation'){box.append(el('p','gp-document-note',(window.PerlaI18n.language()==='en'?"Convert the submitted quotation into an invoice to record full or partial payments.":"Convierte la cotización confirmada en factura para registrar cobros completos o parciales.")));return;}
   if(Number(d.docstatus)!==1){box.append(el('p','gp-document-note',Number(d.docstatus)===2?(window.PerlaI18n.language()==='en'?"Document cancelled.":"Documento anulado."):(window.PerlaI18n.language()==='en'?"After submitting the invoice, you can record a full payment or several partial payments here.":"Al confirmar la factura podrás registrar un pago completo o varios pagos parciales aquí mismo.")));return;}
   const currency=d.party_account_currency||d.currency;
   const line=el('div','gp-document-total');line.append(el('span','',(window.PerlaI18n.language()==='en'?"Outstanding balance":"Saldo pendiente")),el('b','',money(d.outstanding_amount,currency)));box.append(line);
   if(Number(d.outstanding_amount)===0&&!d.is_return)box.append(el('p','gp-payment-settled',(window.PerlaI18n.language()==='en'?"Settled · No outstanding balance":"Liquidada · Sin saldo pendiente")));
   if(core.payable(d)&&frappe.model.can_create('Payment Entry')){const actions=el('div','gp-document-secondary');actions.append(actionButton((window.PerlaI18n.language()==='en'?"Full payment":"Pago completo"),()=>payment(frm,'Completo')),actionButton((window.PerlaI18n.language()==='en'?"Partial payment":"Pago parcial"),()=>payment(frm,'Parcial')));if(d.doctype==='Sales Invoice')actions.append(actionButton((window.PerlaI18n.language()==='en'?"Receive cash":"Cobrar en efectivo"),()=>payment(frm,'Completo',true)));box.append(actions);}
   if(!d.is_return){const actions=el('div','gp-document-secondary');actions.append(actionButton((window.PerlaI18n.language()==='en'?"View recorded payments":"Ver pagos registrados"),()=>paymentHistory(frm,box)));box.append(actions);}
 }
 async function paymentHistory(frm,box){
   let panel=box.querySelector('.gp-payment-history');if(!panel){panel=el('div','gp-payment-history');box.append(panel);}panel.replaceChildren(el('p','gp-document-note',(window.PerlaI18n.language()==='en'?"Loading payments…":"Consultando pagos…")));
   try{
     const r=await frappe.call({method:'frappe.client.get_list',args:{doctype:'Payment Entry',fields:['name','posting_date','mode_of_payment','paid_amount','received_amount','paid_from_account_currency','paid_to_account_currency','payment_type'],filters:[['Payment Entry','docstatus','=',1],['Payment Entry Reference','reference_doctype','=',frm.doctype],['Payment Entry Reference','reference_name','=',frm.doc.name]],order_by:'posting_date desc',limit_page_length:101},freeze:false});
     panel.replaceChildren();const rows=[...new Map((r.message||[]).map(x=>[x.name,x])).values()];
     if(!rows.length)panel.append(el('p','gp-document-note',(window.PerlaI18n.language()==='en'?"No submitted payment entries are visible to your user. Credits may also come from advances or accounting adjustments.":"No hay entradas de pago confirmadas visibles para tu usuario. Los abonos también pueden proceder de anticipos o ajustes contables.")));
     rows.slice(0,100).forEach(p=>{const row=el('div','gp-payment-row');const receive=p.payment_type==='Receive';row.append(actionButton(p.name,()=>frappe.set_route('Form','Payment Entry',p.name)),el('span','',date(p.posting_date)+' · '+(p.mode_of_payment||'')),el('small','',(window.PerlaI18n.language()==='en'?"Full transaction: ":"Movimiento completo: ")+money(receive?p.received_amount:p.paid_amount,receive?p.paid_to_account_currency:p.paid_from_account_currency)));panel.append(row);});
     if(rows.length>=100)panel.append(el('p','gp-document-note',(window.PerlaI18n.language()==='en'?"Up to 100 entries are shown. Each entry may cover several invoices.":"Se muestran hasta 100 entradas. Cada entrada puede incluir varias facturas.")));
   }catch(_){panel.replaceChildren(el('p','gp-document-note',(window.PerlaI18n.language()==='en'?"Your permissions did not allow a history lookup. The outstanding balance is still the ERPNext accounting balance.":"No se pudo consultar el historial con tus permisos. El saldo pendiente sigue siendo el saldo contable de ERPNext.")));}
 }
 let mailStatusPromise;
 function deliveryStatus(){if(![...document.scripts].some(s=>s.src.includes('/assets/perla_ui/')&&/v=0\.5\.[23]/.test(s.src)))return Promise.resolve(null);return mailStatusPromise||(mailStatusPromise=frappe.call({method:'perla_ui.automation.delivery_status',freeze:false}).then(r=>r.message).catch(()=>null));}
 function renderPreview(state){
   const frm=state.frm,d=frm.doc,c=cfg(frm.doctype),box=state.preview;box.replaceChildren();
   const paper=el('section','gp-document-card');paper.append(el('h2','',c.title),el('p','',frm.is_new()?(window.PerlaI18n.language()==='en'?"Draft · Number not assigned":"Borrador · Sin consecutivo asignado"):d.name),el('p','gp-document-company',d.company||(window.PerlaI18n.language()==='en'?"Company":"Empresa")),el('p','',c.label+': '+(d[c.party]||d[c.key]||(window.PerlaI18n.language()==='en'?"Not selected":"Sin seleccionar"))),el('p','gp-document-note',date(d[c.day])));
   for(const item of d.items||[]){if(!item.item_code&&!item.item_name)continue;const line=el('div','gp-document-item');line.append(el('span','',item.item_name||item.item_code),el('span','',money(item.amount,d.currency)),el('small','',core.quantity(item.qty)+' × '+money(item.rate,d.currency)));paper.append(line);}
   const total=el('div','gp-document-total');total.append(el('span','','Total'),el('b','',money(Number(d.disable_rounded_total)?d.grand_total:(Number(d.rounded_total)||d.grand_total),d.currency)));paper.append(total);box.append(paper);
   box.append(el('p','gp-document-note',(window.PerlaI18n.language()==='en'?"Working view. The PDF uses the print format configured in ERPNext.":"Vista de trabajo. El PDF utiliza el formato de impresión configurado en ERPNext.")));
   if(Number(d.docstatus)===0){
     const actions=el('div','gp-document-secondary');
     actions.append(actionButton((window.PerlaI18n.language()==='en'?"Back to editing":"Volver a editar"),()=>showPane(state,'edit')),actionButton((window.PerlaI18n.language()==='en'?"Save draft":"Guardar borrador"),()=>frm.save()));
     if(frm.perm?.some(p=>p.submit)){const confirm=actionButton((window.PerlaI18n.language()==='en'?"Confirm document":"Confirmar documento"),async()=>{
       if(state.saving)return;state.saving=true;confirm.disabled=true;
       try {
         await new Promise(resolve=>frappe.after_ajax(resolve));
         if(frm.is_new()||frm.is_dirty())await frm.save();
         if(frm.is_new()||frm.is_dirty()||Number(frm.doc.docstatus)!==0)return;
         await frm.savesubmit();
       } finally {state.saving=false;confirm.disabled=false;}
     });actions.append(confirm);}
     box.append(actions);
     if(frm.doctype!=='Quotation')box.append(el('p','gp-document-note',(window.PerlaI18n.language()==='en'?"Submitting records the invoice and, if selected, the stock movement.":"Confirmar registra la factura y, si está marcado, el movimiento de inventario.")));
     if(frm.doctype!=='Purchase Invoice'){
       box.append(el('p','gp-document-note',(window.PerlaI18n.language()==='en'?"Customer email: ":"Correo del cliente: ")+(d.contact_email||(window.PerlaI18n.language()==='en'?"Not specified. Add it before submitting for automatic delivery.":"No indicado. Añádelo antes de confirmar para recibir el envío automático."))));
       const email=el('p','gp-document-note',(window.PerlaI18n.language()==='en'?"Checking automatic delivery…":"Comprobando envío automático…"));box.append(email);
       deliveryStatus().then(status=>{if(email.isConnected)email.textContent=status?.ready?.[frm.doctype]?(window.PerlaI18n.language()==='en'?"On submission, the PDF will be queued for the specified email.":"Al confirmar se pondrá en cola el PDF para el correo indicado."):(window.PerlaI18n.language()==='en'?"Automatic delivery pending: install the update and configure an outgoing email account.":"Envío automático pendiente: instalar la actualización y configurar una cuenta de correo saliente.");});
     }
   }
   if(frm.doctype==='Quotation'&&Number(d.docstatus)===1&&d.quotation_to==='Customer'&&frappe.model.can_create('Sales Invoice')) {
     const actions=el('div','gp-document-secondary');actions.append(actionButton((window.PerlaI18n.language()==='en'?"Create sales invoice":"Crear factura de venta"),()=>frappe.model.open_mapped_doc({method:'erpnext.selling.doctype.quotation.quotation.make_sales_invoice',frm})));box.append(actions);
   }
   if(!frm.is_new()){const actions=el('div','gp-document-secondary');actions.append(actionButton((window.PerlaI18n.language()==='en'?"Open print / PDF":"Abrir impresión / PDF"),()=>frm.print_doc()));box.append(actions);}
 }
 function decorateForm(frm){
   if(!frm?.doc||!core.supported(frm.doctype))return;
   const wrapper=$(frm.page?.wrapper||frm.wrapper);if(!wrapper.is(':visible'))return;
   const native=wrapper.find('.form-layout')[0];if(!native)return;
   const legacy=frm.__gpDocument053||frm.__gpDocument052||frm.__gpDocument051||frm.__gpDocument050;if(legacy){restoreFields(legacy);legacy.shell.remove();native.classList.remove('gp-document-native-hidden');frm.footer?.wrapper?.removeClass?.('gp-document-native-hidden');wrapper.off('.gpDocument053').off('.gpDocument050').off('.gpDocument051').off('.gpDocument052');frm.__gpDocument050=null;frm.__gpDocument051=null;frm.__gpDocument052=null;frm.__gpDocument053=null;}
   if(enabled()&&frm.is_new()&&frm.doctype!=='Quotation'&&!frm.doc.is_return&&frm.__gpStockDefault054!==frm.doc.name){
     frm.__gpStockDefault054=frm.doc.name;
     const linked=(frm.doc.items||[]).some(i=>i.delivery_note||i.dn_detail||i.purchase_receipt||i.pr_detail);
     if(!linked&&!frm.doc.update_stock)frm.set_value('update_stock',1);
   }
   let state=frm.__gpDocument054;
   if(!enabled()){wrapper.removeClass('gp-simple-mode');if(state){restoreFields(state);native.classList.remove('gp-document-native-hidden');state.frm.footer?.wrapper?.removeClass?.('gp-document-native-hidden');state.shell.remove();wrapper.off('.gpDocument054');frm.__gpDocument054=null;}return;}
   if(!state){
     state=frm.__gpDocument054={frm,native,moves:[],buttons:new Map(),mode:'edit'};
     const shell=state.shell=el('section','gp-document-shell');shell.setAttribute('aria-label',(window.PerlaI18n.language()==='en'?"Editing ":"Edición de ")+cfg(frm.doctype).title.toLowerCase());
     const tabs=el('div','gp-document-tabs');tabs.setAttribute('role','tablist');
     for(const [key,label]of [['edit',(window.PerlaI18n.language()==='en'?"Edit":"Editar")],['preview',(window.PerlaI18n.language()==='en'?"Preview":"Vista previa")],['history',(window.PerlaI18n.language()==='en'?"History":"Historial")]]){const b=actionButton(label,()=>showPane(state,key));b.setAttribute('role','tab');b.setAttribute('aria-selected',String(key==='edit'));tabs.append(b);state.buttons.set(key,b);}
     shell.append(tabs);for(const key of ['edit','preview','history']){state[key]=el('div','gp-document-'+key);state[key].hidden=key!=='edit';shell.append(state[key]);}
     const tools=el('div','gp-document-secondary');state.fullButton=actionButton((window.PerlaI18n.language()==='en'?"Full ERPNext form":"Modelo completo de ERPNext"),()=>state.mode==='full'?(populateCards(state),showPane(state,'edit')):showFull(state));tools.append(state.fullButton);shell.append(tools);native.before(shell);populateCards(state);
     wrapper.addClass('gp-document-page');
     wrapper.on('change.gpDocument054 input.gpDocument054',()=>{schedule();setTimeout(schedule,150);});
   }
   if(state.docname!==frm.doc.name){state.docname=frm.doc.name;state.grid.hidden=true;showPane(state,'edit');}
   renderForm(state);
   if(pendingAction&&pendingAction.dt===frm.doctype&&pendingAction.name===frm.doc.name){const p=pendingAction;pendingAction=null;if(Date.now()<p.expires){if(p.action==='payment')payment(frm);else if(p.action==='cash')payment(frm,'Completo',true);else if(p.action==='print')showPane(state,'preview');else if(p.action==='history')showPane(state,'history');else showPane(state,'edit');}}
 }
 /* Preserve native time-series charts. Replace only circular charts. */
 function patchCharts(){
   if(typeof frappe.Chart!=='function'||frappe.Chart.__gpCompact070)return;
   const Native=frappe.Chart;
   function CompactChart(parent,options={}){
     if(enabled()&&['pie','donut','percentage'].includes(String(options.type).toLowerCase())&&window.PerlaCompactCharts){
       return window.PerlaCompactCharts.chart(parent,options);
     }
     return new Native(parent,enabled()?{...options,height:options.height?Math.min(options.height,220):180,animate:false}:options);
   }
   CompactChart.__gpCompact070=true;CompactChart.prototype=Native.prototype;Object.setPrototypeOf(CompactChart,Native);frappe.Chart=CompactChart;
 }
 function install(){
   if(!window.frappe?.ui?.form)return;patchLists();patchCharts();patchNumberCards();
   const p=frappe.ui.form.Form?.prototype;
   if(p&&!p.__gpRefresh054){p.__gpRefresh054=true;const old=p.refresh;p.refresh=function(){const r=old.apply(this,arguments);if(core.supported(this.doctype)){
     if(this.$wrapper&&!this.__gpRenderBound054){this.__gpRenderBound054=true;this.$wrapper.on('render_complete.gp054',()=>decorateForm(this));}
     for(const t of [80,350,900])setTimeout(()=>decorateForm(this),t);
   }return r;};const oldField=p.refresh_field;p.refresh_field=function(){const r=oldField.apply(this,arguments);if(core.supported(this.doctype))schedule();return r;};}
 }
 function start(){
   if(!window.frappe?.router||!frappe.ui?.form){if(++attempts<60)setTimeout(start,150);return;}
   install();$(document).on('render_complete.gpDocument054',schedule);for(const dt of ['Sales Invoice','Purchase Invoice','Quotation'])frappe.ui.form.on(dt,{refresh:frm=>{schedule();frappe.after_ajax(()=>decorateForm(frm));},onload_post_render:frm=>decorateForm(frm)});
   frappe.router.on('change',()=>{schedule();frappe.after_ajax(schedule);for(const t of [100,400,1000])setTimeout(schedule,t);});
   new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['class']});schedule();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();

/* Perla 0.5.6: singleton settings, shadow-root cards, print language before first preview. */
(() => {
 'use strict';
 const I=window.PerlaI18n;
 const label=(es,en)=>I.language()==='en'?en:es;
 const supported=dt=>['Sales Invoice','Purchase Invoice','Quotation'].includes(dt);
 let settingsButton, timer, installedFormNamespace;
 const roots=new Set(), observers=new Map();
 function show(){
  if(window.cur_frm?.is_dirty?.()){frappe.msgprint(label('Guarda o descarta los cambios del documento antes de cambiar el idioma.','Save or discard document changes before changing the language.'));return;}
  const d=new frappe.ui.Dialog({title:label('Configuración · Idioma','Settings · Language'),fields:[{fieldname:'language',fieldtype:'Select',label:label('Idioma de la interfaz y los documentos','Interface and document language'),options:[{label:'Español',value:'es'},{label:'English',value:'en'}],default:I.language(),reqd:1,description:label('Se guarda para tu usuario y se utiliza también en facturas, compras, cotizaciones y PDF.','Saved for your user and also used for invoices, purchases, quotations and PDFs.')}],primary_action_label:label('Guardar y recargar','Save and reload'),async primary_action(v){
   d.disable_primary_action();
   try{await frappe.call({method:'perla_ui.language.set_language',args:{language:v.language}});location.reload();}catch(e){d.enable_primary_action();}
  }});d.show();
 }
 I.showSettings=show;
 function syncPrint(view){
  if(!supported(view.frm?.doctype||view.frm?.doc?.doctype)||view.__gpSyncingLanguage)return;
  view.__gpSyncingLanguage=true;
  try{
   view.lang_code=I.language();
   if(view.language_field){if(view.language_field.get_value()!==view.lang_code)view.language_field.set_input(view.lang_code);view.language_field.$wrapper?.hide();}
   if(view.language_selector)view.language_selector.val(view.lang_code).hide();
  }finally{view.__gpSyncingLanguage=false;}
 }
 function patchPrintClass(klass){
  const p=klass?.prototype;if(!p||p.__gpLanguage056)return;
  p.__gpLanguage056=true;
  for(const method of ['set_default_print_language','set_user_lang','preview','get_pdf']){
   const old=p[method];if(typeof old!=='function')continue;
   p[method]=function(...args){
    if(!supported(this.frm?.doctype||this.frm?.doc?.doctype))return old.apply(this,args);
    if(this.__gpSyncingLanguage)return;
    syncPrint(this);
    if(method==='set_default_print_language'||method==='set_user_lang')return;
    return old.apply(this,args);
   };
  }
 }
 function installPrintHooks(){
  const form=window.frappe?.ui?.form;if(!form||form===installedFormNamespace)return;
  const descriptor=Object.getOwnPropertyDescriptor(form,'PrintView');
  patchPrintClass(form.PrintView);
  if(descriptor&&!descriptor.configurable)return;
  let klass=form.PrintView;
  Object.defineProperty(form,'PrintView',{configurable:true,enumerable:true,get:()=>klass,set:value=>{klass=value;patchPrintClass(value);}});
  installedFormNamespace=form;
 }
 const homeSelectors='.gp-home h1,.gp-home h2,.gp-home h3,.gp-home p,.gp-home .gp-eyebrow,.gp-home .gp-hero-link,.gp-home .gp-section-head>span,.gp-home .gp-tools a,.gp-home .gp-tools>span,.gp-home .gp-data-links a';
 function translateHome(root){
  root.querySelectorAll(homeSelectors).forEach(n=>{
   if(n.children.length)return;
   const original=n.dataset.gpSourceLabel??n.textContent;n.dataset.gpSourceLabel=original;
   const suffix=original.endsWith(' ↗')?' ↗':'';
   const translated=I.t(suffix?original.slice(0,-2):original)+suffix;
   if(n.textContent!==translated)n.textContent=translated;
  });
  root.querySelectorAll('.gp-home[aria-label]').forEach(n=>{const s=n.dataset.gpSourceAria??n.getAttribute('aria-label');n.dataset.gpSourceAria=s;const value=I.t(s);if(n.getAttribute('aria-label')!==value)n.setAttribute('aria-label',value);});
 }
 function translateKnownNavigation(){
  // Labels observed in the live sidebar/dock, never record data or editable text.
  document.querySelectorAll('.body-sidebar .sidebar-item-label,.dock-item-label').forEach(n=>{
   const text=n.textContent.trim();
   if(!['Inicio','Inicio Grupo Perla','Entrada de pago','Cambio de Divisas'].includes(text))return;
   const value=I.t(text);if(value!==text)n.textContent=value;
   if(n.classList.contains('dock-item-label')&&n.parentElement?.getAttribute('aria-label')===text)n.parentElement.setAttribute('aria-label',value);
  });
  document.querySelectorAll('.ce-paragraph[contenteditable="false"]').forEach(n=>{
   const text=n.textContent.trim();
   if(text==='Gestión comercial · Inventario, facturación y cuentas'&&I.t(text)!==text)n.textContent=I.t(text);
  });
  if(document.documentElement.dataset.gpLanguage!==I.language())document.documentElement.dataset.gpLanguage=I.language();
 }
 function watchRoot(root){
  if(observers.has(root))return;
  const observer=new MutationObserver(records=>{
   let relevant=false;
   const added=new Set();
   for(const record of records){
    for(const n of record.addedNodes){
     if(n.nodeType===1 && n.isConnected)added.add(n);
     else if(record.target.closest?.('.gp-home'))relevant=true;
    }
   }
   for(const n of added){
    let ancestor=n.parentElement;
    while(ancestor && !added.has(ancestor))ancestor=ancestor.parentElement;
    if(!ancestor){discover(n);relevant=true;}
   }
   if(relevant)schedule();
  });
  observer.observe(root,{childList:true,subtree:true});observers.set(root,observer);roots.add(root);
 }
 function discover(node){
  if(node.shadowRoot){watchRoot(node.shadowRoot);discover(node.shadowRoot);}
  node.querySelectorAll?.('*').forEach(n=>{if(n.shadowRoot){watchRoot(n.shadowRoot);discover(n.shadowRoot);}});
 }
 function install(){
  if(!window.frappe?.boot||frappe.session?.user==='Guest')return;
  frappe._messages=frappe._messages||{};
  if(I.language()==='en')Object.assign(frappe._messages,I.catalog,{Completo:'Full',Parcial:'Partial'});
  installPrintHooks();
  translateKnownNavigation();
  const menu=document.querySelector('.gp-tools-nav')||document.querySelector('.body-sidebar');
  if(menu){
   if(!settingsButton){settingsButton=document.createElement('button');settingsButton.type='button';settingsButton.dataset.gpLanguageSettings='1';settingsButton.className='btn btn-default gp-language-settings';settingsButton.addEventListener('click',show);}
   document.querySelectorAll('[data-gp-language-settings]').forEach(n=>{if(n!==settingsButton)n.remove();});
   const text=label('Configuración · Idioma','Settings · Language');if(settingsButton.textContent!==text)settingsButton.textContent=text;
   if(settingsButton.parentElement!==menu)menu.append(settingsButton);
  }
  for(const root of roots){if(root!==document.body&&!root.host?.isConnected){observers.get(root)?.disconnect();observers.delete(root);roots.delete(root);continue;}translateHome(root);}
  const frm=window.cur_frm;
  if(frm?.doctype==='User'&&frm.doc?.name===frappe.session.user){const title=label('Idioma · Español / English','Language · Español / English');if(!frm.custom_buttons?.[title])frm.add_custom_button(title,show,label('Configuración','Settings'));}
 }
 function schedule(){if(timer)return;timer=setTimeout(()=>{timer=null;install();},100);}
 const boot=()=>{watchRoot(document.body);discover(document.body);install();if(frappe.router?.on)frappe.router.on('change',schedule);};
 I.refresh=()=>{discover(document.body);install();};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
