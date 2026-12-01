// Configura aquí tu Google Forms / landing page o correo para pedidos de tarjetas físicas NFC
const ORDER_CONFIG = {
  formUrl: "https://forms.gle/oGmtd6enSeg92W4w5",
  email: "",
};

const STORAGE_KEY_DATA = "gamedeck_local_data_v3";
const STORAGE_KEY_CFG = "gamedeck_api_cfg_v1";
const STORAGE_KEY_WELCOME = "gamedeck_hide_welcome_v1";
const STORAGE_KEY_LANG = "gamedeck_lang_v1";

const I18N = {
  es: {
    subtitle: "Backlog Phygital & Sync con Google Sheets",
    connStatusTitle: "Estado de conexión",
    modeLocal: "Modo Local",
    modeLive: "En Vivo · Sheets",
    modeCfg: "Sheets configurado",
    helpLabel: "Ayuda",
    helpTitle: "Guía de uso y configuración",
    syncLabel: "Sincronizar",
    syncTitle: "Sincronizar con Google Sheets",
    newGameLabel: "Nuevo Juego",
    newGameShort: "Juego",
    tabDash: "Dashboard",
    tabDashShort: "Inicio",
    tabMood: "¿Qué juego hoy?",
    tabMoodShort: "¿Hoy?",
    tabLib: "Biblioteca",
    tabLibShort: "Deck",
    tabWish: "WishList",
    tabWishShort: "Wish",
    tabConsoles: "Consolas y Cuentas",
    tabConsolesShort: "Consolas",
    tabSync: "Conexión",
    tabSyncShort: "Sync",
    optAllMale: "Todos",
    optAllFem: "Todas",
    optAny: "Cualquiera",
    optOther: "Otro",
    filtersBtn: "🎛️ Filtros",
    resetBtn: "↺ Limpiar",
    resetTitle: "Restablecer filtros",
    lblPlayer: "Jugador",
    lblConsole: "Consola",
    lblGenre: "Género",
    lblSectionPlan: "Sección / Plan",
    lblPlan: "Plan",
    lblStatus: "Estatus",
    lblHardware: "Hardware",
    lblRemainingTime: "Tiempo restante",
    lblOwner: "Propietario",
    catAction: "Acción / Hack & Slash",
    catAdventure: "Aventura / Mundo Abierto",
    catRpg: "RPG",
    catPlatform: "Plataformas / Metroidvania",
    catShooter: "Shooter / Arcade",
    catHorror: "Terror / Survival",
    catFight: "Lucha / Peleas",
    catParty: "Party / Casual / Sim",
    catRacing: "Carreras / Deportes",
    optPlanActive: "Activos (sin Ignorar)",
    optPlanBase: "Finalizar base",
    optPlanNone: "Sin plan (-)",
    optPlanIgnore: "Ignorar",
    optPending: "Pendiente",
    optFinished: "Terminado",
    optHwActive: "Solo Activas",
    optHwAll: "Activas + Vendidas",
    optHwSold: "Solo Vendidas",
    optTimeAny: "Cualquier duración",
    optTimeShort: "Corto (≤ 8 hrs restantes)",
    optTimeMed: "Medio (8 a 25 hrs)",
    optTimeLong: "Largo (+25 hrs)",
    sortRecent: "ID / Recientes",
    sortProgress: "% Completado",
    sortRemaining: "Tiempo restante",
    sortDuration: "Duración total",
    sortCost: "Costo ($)",
    sortRating: "Calificación",
    sortName: "Nombre",
    sortOrderDirDesc: "↓ Mayor",
    sortOrderDirAsc: "↑ Menor",
    kpiTotalGames: "Total Juegos",
    kpiActivePending: "pendientes activos",
    kpiDoneWord: "terminados",
    kpiIgnoredWord: "ignorados",
    kpiBacklogReal: "Backlog Real (sin Ignorar)",
    kpiProgressWord: "Avance",
    kpiIgnoredHrs: "ignoradas",
    kpiInvTotal: "Inversión Total",
    kpiInvFilter: "Inversión en Juegos (filtro)",
    kpiGamesWord: "Juegos",
    kpiFilteredExcl: "juegos filtrados · (consolas excluidas)",
    kpiConsolesActive: "Consolas Activas",
    kpiConsolesSold: "Consolas Vendidas",
    kpiConsolesAll: "Consolas (Todas)",
    byConsoleTitle: "Por Consola (Pendientes e Inversión)",
    byPlayerTitle: "Por Jugador (Horas Pendientes)",
    activeHrsLabel: "hrs activas",
    activeCountLabel: "activos",
    noFilterData: "Sin datos para este filtro.",
    focusTitleDefault: 'Prioridad: "Finalizar base"',
    focusTitleDone: "Juegos Terminados (filtro)",
    focusTitleList: "Lista Pendiente",
    totalShort: "total",
    remShort: "rest.",
    moodTitle: 'Selector "Cero Culpa" · ¿Qué se te antoja hoy?',
    moodDesc: "Elige tu género, jugador y tiempo disponible. Si no te decides, gira la ruleta.",
    moodOnlyBase: 'Solo marcados como "Finalizar base"',
    moodSurprise: "🎲 ¡Sorpréndeme!",
    moodEmpty: "No hay juegos que coincidan con ese filtro. Prueba ampliar tu búsqueda.",
    moodPickBadge: "🎲 Recomendado para hoy",
    moodUpdateBtn: "Actualizar avance",
    searchPlaceholder: "Buscar por nombre o ID (ej. J-066, Zelda...)",
    nfcViewBtn: "🪪 Vista Tarjeta NFC",
    compactViewBtn: "📋 Vista Compacta",
    flipAllBtn: "🪙 Voltear",
    noResults: "Sin resultados.",
    prevPage: "← Anterior",
    nextPage: "Siguiente →",
    pageLabel: "Página",
    ofLabel: "de",
    gamesLabel: "juegos",
    untitled: "Sin título",
    unrated: "Sin calificar",
    unratedShort: "Sin calif.",
    completedWord: "completado",
    freePass: "Gratis / Pass",
    editBtn: "Editar",
    finishBtn: "✓ Terminar",
    addWishBtn: "+ Agregar a WishList",
    wishSummaryTpl: "{n} juegos · Total estimado: ${total} MXN",
    wishEmpty: "Tu WishList está vacía.",
    lblPriority: "Prioridad",
    prioHigh: "Alta",
    prioMed: "Media",
    prioLow: "Baja",
    buyWishBtn: "Comprado → Biblioteca",
    deleteBtn: "🗑️ Eliminar",
    confirmDeleteShort: "⚠️ ¿Borrar?",
    confirmDeleteLong: "⚠️ Confirmar borrado",
    consolesTitle: "Consolas, PC y Cuentas",
    addConsoleBtn: "+ Agregar Consola / Cuenta",
    consolesSummaryTpl: "{active} activas de {total} registradas · Inversión activa: ${inv} MXN",
    consolesEmpty: "No hay consolas o cuentas registradas.",
    statusInUse: "En Uso",
    statusSold: "Vendida",
    statusPaused: "En Pausa",
    settingsTitle: 'Conexión en Vivo con Google Sheets ("Mis Juegos")',
    settingsDesc: "Sin URL configurada, la app funciona en Modo Local guardando tus datos únicamente en este navegador (100% stateless). Para leer y guardar cambios directamente en tu Google Sheet, pega aquí la URL de tu Web App de Google Apps Script.",
    lblApiUrl: "URL del Web App (Google Apps Script)",
    lblApiToken: "API Token (opcional, solo si definiste API_TOKEN en Code.gs)",
    phApiToken: "Dejar vacío si no usas token",
    btnSaveSync: "Guardar y Sincronizar",
    btnTestConn: "Probar conexión",
    btnLocalMode: "Volver a Modo Local",
    coversTitle: "Portadas Automáticas (HowLongToBeat / Wikipedia)",
    coversDesc: "Completa automáticamente portadas faltantes usando HowLongToBeat (cuando tienes conectado tu Apps Script) y Wikipedia / CheapShark.",
    btnFetchCovers: "✨ Buscar portadas faltantes",
    backupTitle: "Respaldo y Exportación",
    btnExportCsv: "⬇ Descargar CSV (Juegos)",
    btnResetLocal: "Limpiar caché local",
    previewBadge: "Vista Previa 3D",
    btnFlipCard: "🪙 Girar Frente / Reverso",
    btnBackForm: "✏️ Volver al Formulario",
    previewHint: "Se actualiza en tiempo real · Toca o mueve la carta en 3D",
    btnSeePreview: "🪪 Preview",
    btnSeePreview3d: "🪪 Ver Preview de la Card en 3D",
    lblGameName: "Nombre del juego",
    lblGameNameReq: "Nombre del juego *",
    lblTotalDuration: "Duración total (hrs)",
    lblEstDuration: "Duración estimada (hrs)",
    lblCostMxn: "Costo ($ MXN)",
    lblProgress: "Avance",
    lblRemainingSuffix: "restantes",
    chip100: "100% Terminado",
    lblRating: "Calificación",
    lblHltbUrl: "URL de HowLongToBeat (opcional, para importar directo)",
    btnImportUrl: "⚡ Importar",
    lblCoverUrl: "URL de Imagen / Portada",
    btnPaste: "📋 Pegar",
    btnSearch: "🔍 Buscar",
    btnSaveChanges: "Guardar cambios",
    btnCopyNfc: "🪪 Copiar URL NFC",
    btnCancel: "Cancelar",
    modalAddGameTitle: "Agregar Nuevo Juego",
    lblInitialPct: "% Completado inicial",
    btnSaveGame: "Guardar Juego",
    modalAddWishTitle: "Agregar a WishList",
    lblEstPrice: "Precio estimado ($ MXN)",
    btnAdd: "Agregar",
    modalAddConsoleTitle: "Agregar Consola / Cuenta",
    modalEditConsolePrefix: "Editar",
    lblConsoleNameReq: "Nombre de la consola o cuenta *",
    lblBrand: "Plataforma / Marca",
    lblBelongsTo: "Pertenece a",
    btnSave: "Guardar",
    btnOrderDeck: "🖨️ Solicitar tarjetas",
    btnOrderCard: "🖨️ Solicitar tarjeta",
    orderTitle: "🖨️ Solicitar Tarjetas NFC Físicas",
    orderSub: "Convierte tu Deck digital en tarjetas coleccionables NTAG215 listas para escanear.",
    orderScopeLabel: "¿Qué tarjetas deseas solicitar?",
    orderScopeAll: "Todo mi Deck",
    orderScopeFiltered: "Solo el filtro actual de Biblioteca",
    orderScopeSingle: "Solo la tarjeta seleccionada",
    orderNotesLabel: "Tu contacto o notas (opcional)",
    orderNotesPh: "Ej. WhatsApp, correo o acabado especial...",
    orderSummaryLabel: "Resumen del pedido",
    orderSubmitBtn: "✉️ Enviar solicitud",
    orderSubmitFormBtn: "📝 Abrir formulario de pedido",
    orderCopyBtn: "📋 Copiar pedido",
    orderCopied: "Resumen del pedido copiado ✓",
    orderFormToast: "Resumen copiado ✓ Pégalo en el formulario",
    orderMailSubject: "Solicitud de Tarjetas NFC GameDeck",
    orderNoGames: "No hay juegos en la selección actual.",
    guideTitle: "Guía rápida: conecta tu Google Sheet",
    safeTitle: "🛡️ ¿Es seguro? Sí, y puedes comprobarlo",
    safeBody: "El script es <strong>de código abierto</strong> y se instala en <strong>tu propia cuenta de Google</strong>: solo lee y escribe <strong>tu</strong> hoja y consulta HowLongToBeat/Wikipedia para horas y portadas. Nadie más (ni yo) recibe tus datos. Google mostrará un aviso de «app no verificada» porque el script es tuyo: es normal (Configuración avanzada → Ir a proyecto). Puedes verificar la huella del código aquí abajo.",
    linkRepo: "Ver el proyecto en GitHub",
    linkCode: "Ver el código en GitHub",
    linkWarn: "Sobre el aviso de Google",
    g1: "Descarga la plantilla Excel, súbela a <strong>Google Sheets</strong> (<em>Archivo → Importar → Subir</em>) y entra a <strong>Extensiones → Apps Script</strong>.",
    g2: "Borra lo que haya en <code>Code.gs</code> y pega el código. Toca el botón para copiarlo:",
    g3: "Opcional pero recomendado: en la línea <code>API_TOKEN: \"\"</code> escribe una clave secreta entre las comillas. Guarda con <strong>💾</strong>.",
    g4: "Pulsa <strong>Implementar → Nueva implementación → Aplicación web</strong>. Ejecutar como: <em>Yo</em> · Acceso: <em>Cualquier usuario</em>. Autoriza los permisos y copia la <strong>URL</strong> que termina en <code>/exec</code>.",
    g5: "Pega esa URL (y tu clave) en el formulario de abajo y pulsa <strong>Guardar y Sincronizar</strong>. ¡Listo! Después usa el QR para llevarlo a tu teléfono.",
    btnCopyCode: "📋 Copiar código",
    btnDownloadTemplate: "📥 Descargar Template Excel (.xlsx)",
    btnRawCode: "Abrir texto crudo",
    codeCopied: "Código copiado ✓ Ahora pégalo en Apps Script",
    codeCopyFail: "No se pudo copiar automáticamente; usa «Abrir texto crudo».",
    codeInfoTpl: "{kb} KB · huella SHA-256: {hash}",
    qrTitle: "Llevar esta configuración a otro dispositivo",
    qrDesc: "Escanea el QR con tu teléfono (o copia el enlace en tu PC) para abrir la app ya conectada a tu Google Sheet.",
    qrIncludeToken: "Incluir el token en el enlace",
    qrNoConn: "Primero guarda la URL de tu Web App arriba para generar el QR.",
    qrHintOk: "Escanéalo con la cámara del teléfono. En PC usa «Copiar enlace».",
    qrWarn: "⚠️ Quien tenga este enlace/QR puede editar tu hoja. No lo compartas públicamente.",
    btnCopyLink: "🔗 Copiar enlace",
    btnShareLink: "📤 Compartir",
    linkCopied: "Enlace copiado ✓",
    platformsTitle: "Accesos rápidos a tiendas y plataformas",
    btnOpenStore: "🛒 Ver en tienda",
    openPlatform: "Abrir",
    welcomeTitle: "Bienvenido a GameDeck Hub",
    welcomeSub: "Tu backlog phygital 100% stateless conectado a Google Sheets",
    welcomeStep1Title: "Conecta tu Google Sheet",
    welcomeStep1Html: 'Abre tu hoja con pestañas <code>Juegos</code>, <code>Consolas</code> y <code>WishList</code>, pega <code>apps-script/Code.gs</code> en <em>Extensiones → Apps Script</em> y despliégalo como <strong>Aplicación web</strong> (acceso: Cualquier usuario).',
    welcomeStep2Title: "Protege y vincula en 1 clic",
    welcomeStep2Html: 'Opcional: pon una clave en <code>API_TOKEN</code> dentro de <code>Code.gs</code>. Luego pega tu URL y token en la pestaña <strong>Conexión</strong> (o abre <code>?api=TU_URL&amp;token=TU_CLAVE</code>).',
    welcomeStep3Title: "Úsalo en móvil y tarjetas NFC",
    welcomeStep3Html: 'Instálalo desde Safari/Chrome (<em>Agregar a pantalla de inicio</em>) y graba <code>?id=J-001</code> en tus chips <code>NTAG215</code> para abrir cualquier juego al instante.',
    featDash: "📊 Dashboard con filtros",
    featMood: '🎲 Ruleta "¿Qué juego hoy?"',
    featNfc: "🪪 Tarjeta NFC 3D al abrir",
    featHltb: "⚡ Horas desde HLTB",
    featWish: "⭐ WishList y Consolas/PC",
    welcomeHideLabel: "No volver a mostrar automáticamente al inicio",
    welcomeGoSettings: "⚙️ Configurar Google Sheets",
    welcomeExplore: "🚀 Empezar a usar",
  },
  en: {
    subtitle: "Phygital Backlog & Google Sheets Sync",
    connStatusTitle: "Connection status",
    modeLocal: "Local Mode",
    modeLive: "Live · Sheets",
    modeCfg: "Sheets configured",
    helpLabel: "Help",
    helpTitle: "Setup & usage guide",
    syncLabel: "Sync",
    syncTitle: "Sync with Google Sheets",
    newGameLabel: "New Game",
    newGameShort: "Game",
    tabDash: "Dashboard",
    tabDashShort: "Home",
    tabMood: "What to play?",
    tabMoodShort: "Play?",
    tabLib: "Library",
    tabLibShort: "Deck",
    tabWish: "WishList",
    tabWishShort: "Wish",
    tabConsoles: "Consoles & Accounts",
    tabConsolesShort: "Consoles",
    tabSync: "Connection",
    tabSyncShort: "Sync",
    optAllMale: "All",
    optAllFem: "All",
    optAny: "Any",
    optOther: "Other",
    filtersBtn: "🎛️ Filters",
    resetBtn: "↺ Reset",
    resetTitle: "Reset filters",
    lblPlayer: "Player",
    lblConsole: "Console",
    lblGenre: "Genre",
    lblSectionPlan: "Section / Plan",
    lblPlan: "Plan",
    lblStatus: "Status",
    lblHardware: "Hardware",
    lblRemainingTime: "Time left",
    lblOwner: "Owner",
    catAction: "Action / Hack & Slash",
    catAdventure: "Adventure / Open World",
    catRpg: "RPG",
    catPlatform: "Platformer / Metroidvania",
    catShooter: "Shooter / Arcade",
    catHorror: "Horror / Survival",
    catFight: "Fighting",
    catParty: "Party / Casual / Sim",
    catRacing: "Racing / Sports",
    optPlanActive: "Active (excl. Ignore)",
    optPlanBase: "Finish base",
    optPlanNone: "No plan (-)",
    optPlanIgnore: "Ignore",
    optPending: "Pending",
    optFinished: "Completed",
    optHwActive: "Active Only",
    optHwAll: "Active + Sold",
    optHwSold: "Sold Only",
    optTimeAny: "Any length",
    optTimeShort: "Short (≤ 8 hrs left)",
    optTimeMed: "Medium (8 to 25 hrs)",
    optTimeLong: "Long (+25 hrs)",
    sortRecent: "ID / Recent",
    sortProgress: "% Completed",
    sortRemaining: "Time left",
    sortDuration: "Total length",
    sortCost: "Cost ($)",
    sortRating: "Rating",
    sortName: "Name",
    sortOrderDirDesc: "↓ High",
    sortOrderDirAsc: "↑ Low",
    kpiTotalGames: "Total Games",
    kpiActivePending: "active pending",
    kpiDoneWord: "completed",
    kpiIgnoredWord: "ignored",
    kpiBacklogReal: "Active Backlog",
    kpiProgressWord: "Progress",
    kpiIgnoredHrs: "ignored",
    kpiInvTotal: "Total Investment",
    kpiInvFilter: "Games Spend (filtered)",
    kpiGamesWord: "Games",
    kpiFilteredExcl: "filtered games · (consoles excluded)",
    kpiConsolesActive: "Active Consoles",
    kpiConsolesSold: "Sold Consoles",
    kpiConsolesAll: "Consoles (All)",
    byConsoleTitle: "By Console (Pending & Spend)",
    byPlayerTitle: "By Player (Pending Hours)",
    activeHrsLabel: "active hrs",
    activeCountLabel: "active",
    noFilterData: "No data for this filter.",
    focusTitleDefault: 'Priority: "Finish base"',
    focusTitleDone: "Completed Games (filtered)",
    focusTitleList: "Pending List",
    totalShort: "total",
    remShort: "left",
    moodTitle: '"Zero Guilt" Picker · What are you in the mood for?',
    moodDesc: "Pick your genre, player, and available time. Can't decide? Spin the wheel.",
    moodOnlyBase: 'Only tagged "Finish base"',
    moodSurprise: "🎲 Surprise me!",
    moodEmpty: "No games match that filter. Try broadening your search.",
    moodPickBadge: "🎲 Picked for today",
    moodUpdateBtn: "Update progress",
    searchPlaceholder: "Search by name or ID (e.g. J-066, Zelda...)",
    nfcViewBtn: "🪪 NFC Card View",
    compactViewBtn: "📋 Compact View",
    flipAllBtn: "🪙 Flip All",
    noResults: "No results.",
    prevPage: "← Prev",
    nextPage: "Next →",
    pageLabel: "Page",
    ofLabel: "of",
    gamesLabel: "games",
    untitled: "Untitled",
    unrated: "Unrated",
    unratedShort: "Unrated",
    completedWord: "completed",
    freePass: "Free / Pass",
    editBtn: "Edit",
    finishBtn: "✓ Finish",
    addWishBtn: "+ Add to WishList",
    wishSummaryTpl: "{n} games · Estimated total: ${total} MXN",
    wishEmpty: "Your WishList is empty.",
    lblPriority: "Priority",
    prioHigh: "High",
    prioMed: "Medium",
    prioLow: "Low",
    buyWishBtn: "Bought → Library",
    deleteBtn: "🗑️ Delete",
    confirmDeleteShort: "⚠️ Delete?",
    confirmDeleteLong: "⚠️ Confirm delete",
    consolesTitle: "Consoles, PC & Accounts",
    addConsoleBtn: "+ Add Console / Account",
    consolesSummaryTpl: "{active} active of {total} registered · Active spend: ${inv} MXN",
    consolesEmpty: "No consoles or accounts registered.",
    statusInUse: "In Use",
    statusSold: "Sold",
    statusPaused: "Paused",
    settingsTitle: 'Live Google Sheets Connection ("Mis Juegos")',
    settingsDesc: "Without a Web App URL, the app runs in Local Mode storing your data only in this browser (100% stateless). Paste your Google Apps Script Web App URL below to sync live with your Google Sheet.",
    lblApiUrl: "Web App URL (Google Apps Script)",
    lblApiToken: "API Token (optional, only if API_TOKEN is set in Code.gs)",
    phApiToken: "Leave empty if not using a token",
    btnSaveSync: "Save & Sync",
    btnTestConn: "Test connection",
    btnLocalMode: "Switch to Local Mode",
    coversTitle: "Automatic Covers (HowLongToBeat / Wikipedia)",
    coversDesc: "Automatically fill missing cover art using HowLongToBeat (when Apps Script is connected) and Wikipedia / CheapShark.",
    btnFetchCovers: "✨ Find missing covers",
    backupTitle: "Backup & Export",
    btnExportCsv: "⬇ Download CSV (Games)",
    btnResetLocal: "Clear local cache",
    previewBadge: "3D Live Preview",
    btnFlipCard: "🪙 Flip Front / Back",
    btnBackForm: "✏️ Back to Form",
    previewHint: "Updates in real time · Tap or tilt the 3D card",
    btnSeePreview: "🪪 Preview",
    btnSeePreview3d: "🪪 View 3D Card Preview",
    lblGameName: "Game title",
    lblGameNameReq: "Game title *",
    lblTotalDuration: "Total length (hrs)",
    lblEstDuration: "Estimated length (hrs)",
    lblCostMxn: "Cost ($ MXN)",
    lblProgress: "Progress",
    lblRemainingSuffix: "left",
    chip100: "100% Completed",
    lblRating: "Rating",
    lblHltbUrl: "HowLongToBeat URL (optional, direct import)",
    btnImportUrl: "⚡ Import",
    lblCoverUrl: "Cover Image URL",
    btnPaste: "📋 Paste",
    btnSearch: "🔍 Search",
    btnSaveChanges: "Save changes",
    btnCopyNfc: "🪪 Copy NFC URL",
    btnCancel: "Cancel",
    modalAddGameTitle: "Add New Game",
    lblInitialPct: "Initial % completed",
    btnSaveGame: "Save Game",
    modalAddWishTitle: "Add to WishList",
    lblEstPrice: "Estimated price ($ MXN)",
    btnAdd: "Add",
    modalAddConsoleTitle: "Add Console / Account",
    modalEditConsolePrefix: "Edit",
    lblConsoleNameReq: "Console or account name *",
    lblBrand: "Platform / Brand",
    lblBelongsTo: "Belongs to",
    btnSave: "Save",
    btnOrderDeck: "🖨️ Order cards",
    btnOrderCard: "🖨️ Order card",
    orderTitle: "🖨️ Order Physical NFC Cards",
    orderSub: "Turn your digital Deck into collectible NTAG215 cards ready to scan.",
    orderScopeLabel: "Which cards would you like to order?",
    orderScopeAll: "My entire Deck",
    orderScopeFiltered: "Current Library filter only",
    orderScopeSingle: "Selected card only",
    orderNotesLabel: "Your contact or notes (optional)",
    orderNotesPh: "E.g. WhatsApp, email, or special finish...",
    orderSummaryLabel: "Order summary",
    orderSubmitBtn: "✉️ Send request",
    orderSubmitFormBtn: "📝 Open order form",
    orderCopyBtn: "📋 Copy order",
    orderCopied: "Order summary copied ✓",
    orderFormToast: "Summary copied ✓ Paste it into the form",
    orderMailSubject: "GameDeck NFC Cards Order Request",
    orderNoGames: "No games in the current selection.",
    guideTitle: "Quick guide: connect your Google Sheet",
    safeTitle: "🛡️ Is it safe? Yes, and you can verify it",
    safeBody: "The script is <strong>open source</strong> and installs in <strong>your own Google account</strong>: it only reads and writes <strong>your</strong> sheet and queries HowLongToBeat/Wikipedia for hours and covers. Nobody else (not even me) receives your data. Google will show an “unverified app” notice because the script is yours: that is normal (Advanced → Go to project). You can verify the code fingerprint below.",
    linkRepo: "View the project on GitHub",
    linkCode: "View the code on GitHub",
    linkWarn: "About Google's notice",
    g1: "Download the Excel template, upload it to <strong>Google Sheets</strong> (<em>File → Import → Upload</em>), and open <strong>Extensions → Apps Script</strong>.",
    g2: "Delete whatever is in <code>Code.gs</code> and paste the code. Tap the button to copy it:",
    g3: "Optional but recommended: on the line <code>API_TOKEN: \"\"</code> type a secret key between the quotes. Save with <strong>💾</strong>.",
    g4: "Click <strong>Deploy → New deployment → Web app</strong>. Execute as: <em>Me</em> · Access: <em>Anyone</em>. Authorize permissions and copy the <strong>URL</strong> ending in <code>/exec</code>.",
    g5: "Paste that URL (and your key) in the form below and press <strong>Save & Sync</strong>. Done! Then use the QR to take it to your phone.",
    btnCopyCode: "📋 Copy code",
    btnDownloadTemplate: "📥 Download Excel Template (.xlsx)",
    btnRawCode: "Open raw text",
    codeCopied: "Code copied ✓ Now paste it in Apps Script",
    codeCopyFail: "Could not copy automatically; use “Open raw text”.",
    codeInfoTpl: "{kb} KB · SHA-256 fingerprint: {hash}",
    qrTitle: "Take this setup to another device",
    qrDesc: "Scan the QR with your phone (or copy the link on your PC) to open the app already connected to your Google Sheet.",
    qrIncludeToken: "Include the token in the link",
    qrNoConn: "Save your Web App URL above first to generate the QR.",
    qrHintOk: "Scan it with your phone camera. On PC use \"Copy link\".",
    qrWarn: "⚠️ Anyone with this link/QR can edit your sheet. Don't share it publicly.",
    btnCopyLink: "🔗 Copy link",
    btnShareLink: "📤 Share",
    linkCopied: "Link copied ✓",
    platformsTitle: "Quick links to stores & platforms",
    btnOpenStore: "🛒 View in store",
    openPlatform: "Open",
    welcomeTitle: "Welcome to GameDeck Hub",
    welcomeSub: "Your 100% stateless phygital backlog powered by Google Sheets",
    welcomeStep1Title: "Connect your Google Sheet",
    welcomeStep1Html: 'Open your Sheet with <code>Juegos</code>, <code>Consolas</code>, and <code>WishList</code> tabs, paste <code>apps-script/Code.gs</code> in <em>Extensions → Apps Script</em>, and deploy as a <strong>Web App</strong> (access: Anyone).',
    welcomeStep2Title: "Secure & link in 1 click",
    welcomeStep2Html: 'Optional: set a secret key in <code>API_TOKEN</code> inside <code>Code.gs</code>. Paste your URL &amp; token in <strong>Connection</strong> (or open <code>?api=YOUR_URL&amp;token=YOUR_KEY</code>).',
    welcomeStep3Title: "Use on mobile & NFC cards",
    welcomeStep3Html: 'Install from Safari/Chrome (<em>Add to Home Screen</em>) and write <code>?id=J-001</code> onto your <code>NTAG215</code> tags to open any game instantly.',
    featDash: "📊 Filtered Dashboard",
    featMood: '🎲 "What to play?" wheel',
    featNfc: "🪪 3D NFC Card preview",
    featHltb: "⚡ HLTB hours import",
    featWish: "⭐ WishList & Consoles/PC",
    welcomeHideLabel: "Don't show automatically on startup",
    welcomeGoSettings: "⚙️ Setup Google Sheets",
    welcomeExplore: "🚀 Start using",
  },
  pt: {
    subtitle: "Backlog Phygital & Sync com Google Sheets",
    connStatusTitle: "Status da conexão",
    modeLocal: "Modo Local",
    modeLive: "Ao Vivo · Sheets",
    modeCfg: "Sheets configurado",
    helpLabel: "Ajuda",
    helpTitle: "Guia de uso e configuração",
    syncLabel: "Sincronizar",
    syncTitle: "Sincronizar com Google Sheets",
    newGameLabel: "Novo Jogo",
    newGameShort: "Jogo",
    tabDash: "Dashboard",
    tabDashShort: "Início",
    tabMood: "O que jogar hoje?",
    tabMoodShort: "Hoje?",
    tabLib: "Biblioteca",
    tabLibShort: "Deck",
    tabWish: "WishList",
    tabWishShort: "Wish",
    tabConsoles: "Consoles e Contas",
    tabConsolesShort: "Consoles",
    tabSync: "Conexão",
    tabSyncShort: "Sync",
    optAllMale: "Todos",
    optAllFem: "Todas",
    optAny: "Qualquer",
    optOther: "Outro",
    filtersBtn: "🎛️ Filtros",
    resetBtn: "↺ Limpar",
    resetTitle: "Redefinir filtros",
    lblPlayer: "Jogador",
    lblConsole: "Console",
    lblGenre: "Gênero",
    lblSectionPlan: "Seção / Plano",
    lblPlan: "Plano",
    lblStatus: "Status",
    lblHardware: "Hardware",
    lblRemainingTime: "Tempo restante",
    lblOwner: "Proprietário",
    catAction: "Ação / Hack & Slash",
    catAdventure: "Aventura / Mundo Aberto",
    catRpg: "RPG",
    catPlatform: "Plataforma / Metroidvania",
    catShooter: "Shooter / Arcade",
    catHorror: "Terror / Survival",
    catFight: "Luta",
    catParty: "Party / Casual / Sim",
    catRacing: "Corrida / Esportes",
    optPlanActive: "Ativos (sem Ignorar)",
    optPlanBase: "Finalizar base",
    optPlanNone: "Sem plano (-)",
    optPlanIgnore: "Ignorar",
    optPending: "Pendente",
    optFinished: "Concluído",
    optHwActive: "Somente Ativos",
    optHwAll: "Ativos + Vendidos",
    optHwSold: "Somente Vendidos",
    optTimeAny: "Qualquer duração",
    optTimeShort: "Curto (≤ 8h restantes)",
    optTimeMed: "Médio (8 a 25h)",
    optTimeLong: "Longo (+25h)",
    sortRecent: "ID / Recentes",
    sortProgress: "% Concluído",
    sortRemaining: "Tempo restante",
    sortDuration: "Duração total",
    sortCost: "Custo ($)",
    sortRating: "Avaliação",
    sortName: "Nome",
    sortOrderDirDesc: "↓ Maior",
    sortOrderDirAsc: "↑ Menor",
    kpiTotalGames: "Total de Jogos",
    kpiActivePending: "pendentes ativos",
    kpiDoneWord: "concluídos",
    kpiIgnoredWord: "ignorados",
    kpiBacklogReal: "Backlog Ativo",
    kpiProgressWord: "Progresso",
    kpiIgnoredHrs: "ignoradas",
    kpiInvTotal: "Investimento Total",
    kpiInvFilter: "Gasto em Jogos (filtro)",
    kpiGamesWord: "Jogos",
    kpiFilteredExcl: "jogos filtrados · (consoles excluídos)",
    kpiConsolesActive: "Consoles Ativos",
    kpiConsolesSold: "Consoles Vendidos",
    kpiConsolesAll: "Consoles (Todos)",
    byConsoleTitle: "Por Console (Pendentes e Gasto)",
    byPlayerTitle: "Por Jogador (Horas Pendentes)",
    activeHrsLabel: "hrs ativas",
    activeCountLabel: "ativos",
    noFilterData: "Sem dados para este filtro.",
    focusTitleDefault: 'Prioridade: "Finalizar base"',
    focusTitleDone: "Jogos Concluídos (filtro)",
    focusTitleList: "Lista Pendente",
    totalShort: "total",
    remShort: "rest.",
    moodTitle: 'Seletor "Zero Culpa" · O que jogar hoje?',
    moodDesc: "Escolha o gênero, jogador e tempo disponível. Na dúvida, gire a roleta.",
    moodOnlyBase: 'Somente marcados como "Finalizar base"',
    moodSurprise: "🎲 Surpreenda-me!",
    moodEmpty: "Nenhum jogo corresponde a esse filtro. Tente ampliar a busca.",
    moodPickBadge: "🎲 Recomendado para hoje",
    moodUpdateBtn: "Atualizar progresso",
    searchPlaceholder: "Buscar por nome ou ID (ex. J-066, Zelda...)",
    nfcViewBtn: "🪪 Visão Cartão NFC",
    compactViewBtn: "📋 Visão Compacta",
    flipAllBtn: "🪙 Virar",
    noResults: "Sem resultados.",
    prevPage: "← Anterior",
    nextPage: "Próxima →",
    pageLabel: "Página",
    ofLabel: "de",
    gamesLabel: "jogos",
    untitled: "Sem título",
    unrated: "Sem avaliação",
    unratedShort: "Sem aval.",
    completedWord: "concluído",
    freePass: "Grátis / Pass",
    editBtn: "Editar",
    finishBtn: "✓ Concluir",
    addWishBtn: "+ Adicionar à WishList",
    wishSummaryTpl: "{n} jogos · Total estimado: ${total} MXN",
    wishEmpty: "Sua WishList está vazia.",
    lblPriority: "Prioridade",
    prioHigh: "Alta",
    prioMed: "Média",
    prioLow: "Baixa",
    buyWishBtn: "Comprado → Biblioteca",
    deleteBtn: "🗑️ Excluir",
    confirmDeleteShort: "⚠️ Excluir?",
    confirmDeleteLong: "⚠️ Confirmar exclusão",
    consolesTitle: "Consoles, PC e Contas",
    addConsoleBtn: "+ Adicionar Console / Conta",
    consolesSummaryTpl: "{active} ativos de {total} registrados · Investimento ativo: ${inv} MXN",
    consolesEmpty: "Nenhum console ou conta registrada.",
    statusInUse: "Em Uso",
    statusSold: "Vendido",
    statusPaused: "Em Pausa",
    settingsTitle: 'Conexão ao Vivo com Google Sheets ("Mis Juegos")',
    settingsDesc: "Sem URL configurada, o app funciona em Modo Local salvando seus dados apenas neste navegador (100% stateless). Cole a URL do seu Web App do Google Apps Script para sincronizar com sua planilha.",
    lblApiUrl: "URL do Web App (Google Apps Script)",
    lblApiToken: "API Token (opcional, apenas se definiu API_TOKEN no Code.gs)",
    phApiToken: "Deixe vazio se não usar token",
    btnSaveSync: "Salvar e Sincronizar",
    btnTestConn: "Testar conexão",
    btnLocalMode: "Voltar ao Modo Local",
    coversTitle: "Capas Automáticas (HowLongToBeat / Wikipedia)",
    coversDesc: "Preenche automaticamente capas ausentes usando HowLongToBeat (com Apps Script conectado) e Wikipedia / CheapShark.",
    btnFetchCovers: "✨ Buscar capas ausentes",
    backupTitle: "Backup e Exportação",
    btnExportCsv: "⬇ Baixar CSV (Jogos)",
    btnResetLocal: "Limpar cache local",
    previewBadge: "Prévia 3D ao Vivo",
    btnFlipCard: "🪙 Virar Frente / Verso",
    btnBackForm: "✏️ Voltar ao Formulário",
    previewHint: "Atualiza em tempo real · Toque ou incline o cartão 3D",
    btnSeePreview: "🪪 Prévia",
    btnSeePreview3d: "🪪 Ver Prévia do Cartão 3D",
    lblGameName: "Nome do jogo",
    lblGameNameReq: "Nome do jogo *",
    lblTotalDuration: "Duração total (hrs)",
    lblEstDuration: "Duração estimada (hrs)",
    lblCostMxn: "Custo ($ MXN)",
    lblProgress: "Progresso",
    lblRemainingSuffix: "restantes",
    chip100: "100% Concluído",
    lblRating: "Avaliação",
    lblHltbUrl: "URL do HowLongToBeat (opcional, importação direta)",
    btnImportUrl: "⚡ Importar",
    lblCoverUrl: "URL da Imagem / Capa",
    btnPaste: "📋 Colar",
    btnSearch: "🔍 Buscar",
    btnSaveChanges: "Salvar alterações",
    btnCopyNfc: "🪪 Copiar URL NFC",
    btnCancel: "Cancelar",
    modalAddGameTitle: "Adicionar Novo Jogo",
    lblInitialPct: "% Concluído inicial",
    btnSaveGame: "Salvar Jogo",
    modalAddWishTitle: "Adicionar à WishList",
    lblEstPrice: "Preço estimado ($ MXN)",
    btnAdd: "Adicionar",
    modalAddConsoleTitle: "Adicionar Console / Conta",
    modalEditConsolePrefix: "Editar",
    lblConsoleNameReq: "Nome do console ou conta *",
    lblBrand: "Plataforma / Marca",
    lblBelongsTo: "Pertence a",
    btnSave: "Salvar",
    btnOrderDeck: "🖨️ Solicitar cartões",
    btnOrderCard: "🖨️ Solicitar cartão",
    orderTitle: "🖨️ Solicitar Cartões NFC Físicos",
    orderSub: "Transforme seu Deck digital em cartões colecionáveis NTAG215 prontos para escanear.",
    orderScopeLabel: "Quais cartões você deseja solicitar?",
    orderScopeAll: "Todo o meu Deck",
    orderScopeFiltered: "Apenas o filtro atual da Biblioteca",
    orderScopeSingle: "Apenas o cartão selecionado",
    orderNotesLabel: "Seu contato ou observações (opcional)",
    orderNotesPh: "Ex. WhatsApp, e-mail ou acabamento especial...",
    orderSummaryLabel: "Resumo do pedido",
    orderSubmitBtn: "✉️ Enviar solicitação",
    orderSubmitFormBtn: "📝 Abrir formulário de pedido",
    orderCopyBtn: "📋 Copiar pedido",
    orderCopied: "Resumo do pedido copiado ✓",
    orderFormToast: "Resumo copiado ✓ Cole no formulário",
    orderMailSubject: "Solicitação de Cartões NFC GameDeck",
    orderNoGames: "Nenhum jogo na seleção atual.",
    guideTitle: "Guia rápido: conecte sua planilha Google",
    safeTitle: "🛡️ É seguro? Sim, e você pode comprovar",
    safeBody: "O script é <strong>de código aberto</strong> e é instalado na <strong>sua própria conta Google</strong>: ele só lê e escreve <strong>sua</strong> planilha e consulta HowLongToBeat/Wikipedia para horas e capas. Ninguém mais (nem eu) recebe seus dados. O Google mostrará um aviso de «app não verificado» porque o script é seu: é normal (Avançado → Ir para o projeto). Você pode verificar a impressão digital do código abaixo.",
    linkRepo: "Ver o projeto no GitHub",
    linkCode: "Ver o código no GitHub",
    linkWarn: "Sobre o aviso do Google",
    g1: "Baixe o modelo Excel, envie para o <strong>Google Sheets</strong> (<em>Arquivo → Importar → Upload</em>) e abra <strong>Extensões → Apps Script</strong>.",
    g2: "Apague o que houver em <code>Code.gs</code> e cole o código. Toque no botão para copiá-lo:",
    g3: "Opcional mas recomendado: na linha <code>API_TOKEN: \"\"</code> escreva uma chave secreta entre as aspas. Salve com <strong>💾</strong>.",
    g4: "Clique em <strong>Implantar → Nova implantação → App da Web</strong>. Executar como: <em>Eu</em> · Acesso: <em>Qualquer pessoa</em>. Autorize as permissões e copie a <strong>URL</strong> terminada em <code>/exec</code>.",
    g5: "Cole essa URL (e sua chave) no formulário abaixo e clique em <strong>Salvar e Sincronizar</strong>. Pronto! Depois use o QR para levar ao celular.",
    btnCopyCode: "📋 Copiar código",
    btnDownloadTemplate: "📥 Baixar Modelo Excel (.xlsx)",
    btnRawCode: "Abrir texto bruto",
    codeCopied: "Código copiado ✓ Agora cole no Apps Script",
    codeCopyFail: "Não foi possível copiar automaticamente; use «Abrir texto bruto».",
    codeInfoTpl: "{kb} KB · impressão digital SHA-256: {hash}",
    qrTitle: "Leve esta configuração para outro dispositivo",
    qrDesc: "Escaneie o QR com seu celular (ou copie o link no PC) para abrir o app já conectado à sua planilha.",
    qrIncludeToken: "Incluir o token no link",
    qrNoConn: "Salve primeiro a URL do seu Web App acima para gerar o QR.",
    qrHintOk: "Escaneie com a câmera do celular. No PC use \"Copiar link\".",
    qrWarn: "⚠️ Quem tiver este link/QR pode editar sua planilha. Não compartilhe publicamente.",
    btnCopyLink: "🔗 Copiar link",
    btnShareLink: "📤 Compartilhar",
    linkCopied: "Link copiado ✓",
    platformsTitle: "Atalhos para lojas e plataformas",
    btnOpenStore: "🛒 Ver na loja",
    openPlatform: "Abrir",
    welcomeTitle: "Bem-vindo ao GameDeck Hub",
    welcomeSub: "Seu backlog phygital 100% stateless conectado ao Google Sheets",
    welcomeStep1Title: "Conecte seu Google Sheet",
    welcomeStep1Html: 'Abra sua planilha com as abas <code>Juegos</code>, <code>Consolas</code> e <code>WishList</code>, cole <code>apps-script/Code.gs</code> em <em>Extensões → Apps Script</em> e implante como <strong>App da Web</strong> (acesso: Qualquer pessoa).',
    welcomeStep2Title: "Proteja e vincule em 1 clique",
    welcomeStep2Html: 'Opcional: defina uma chave em <code>API_TOKEN</code> dentro do <code>Code.gs</code>. Cole sua URL e token na aba <strong>Conexão</strong> (ou abra <code>?api=SUA_URL&amp;token=SUA_CHAVE</code>).',
    welcomeStep3Title: "Use no celular e cartões NFC",
    welcomeStep3Html: 'Instale pelo Safari/Chrome (<em>Adicionar à tela inicial</em>) e grave <code>?id=J-001</code> nas suas tags <code>NTAG215</code> para abrir qualquer jogo na hora.',
    featDash: "📊 Dashboard com filtros",
    featMood: '🎲 Roleta "O que jogar?"',
    featNfc: "🪪 Cartão NFC 3D ao abrir",
    featHltb: "⚡ Horas do HLTB",
    featWish: "⭐ WishList e Consoles/PC",
    welcomeHideLabel: "Não mostrar automaticamente ao iniciar",
    welcomeGoSettings: "⚙️ Configurar Google Sheets",
    welcomeExplore: "🚀 Começar a usar",
  },
};

const SHEET_VALUE_I18N = {
  "Acción / Hack & Slash": "catAction",
  "Aventura / Mundo Abierto": "catAdventure",
  "RPG": "catRpg",
  "Plataformas / Metroidvania": "catPlatform",
  "Shooter / Arcade": "catShooter",
  "Terror / Survival": "catHorror",
  "Lucha / Peleas": "catFight",
  "Party / Casual / Sim": "catParty",
  "Carreras / Deportes": "catRacing",
  "Pendiente": "optPending",
  "Terminado": "optFinished",
  "Finalizar base": "optPlanBase",
  "Ignorar": "optPlanIgnore",
  "-": "optPlanNone",
  "Otro": "optOther",
  "Alta": "prioHigh",
  "Media": "prioMed",
  "Baja": "prioLow",
  "En Uso": "statusInUse",
  "Vendida": "statusSold",
  "En Pausa": "statusPaused",
};

const $ = (id) => document.getElementById(id);

function getLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_LANG);
    if (saved && I18N[saved]) return saved;
  } catch {}
  const nav = (navigator.language || "es").slice(0, 2).toLowerCase();
  return I18N[nav] ? nav : "es";
}

const state = {
  juegos: [],
  consolas: [],
  wishlist: [],
  config: {
    apiUrl: "",
    apiToken: "",
  },
  isLive: false,
  nfcView: false,
  lang: getLang(),
  page: 1,
  pageSize: 24,
};

function t(key) {
  const lang = state.lang || "es";
  return (I18N[lang] && I18N[lang][key]) || I18N.es[key] || key;
}

function trVal(val) {
  const raw = String(val ?? "").trim();
  const key = SHEET_VALUE_I18N[raw];
  return key ? t(key) : raw;
}

function applyTranslations() {
  const lang = state.lang || "es";
  document.documentElement.lang = lang;
  if ($("langSelect")) $("langSelect").value = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (key) el.innerHTML = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key) el.placeholder = t(key);
  });

  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.getAttribute("data-i18n-title");
    if (key) el.title = t(key);
  });

  if ($("btnToggleNfcView")) {
    $("btnToggleNfcView").textContent = state.nfcView ? t("compactViewBtn") : t("nfcViewBtn");
  }
  if ($("btnDashSortDir")) {
    $("btnDashSortDir").textContent = $("dashSortDir")?.value === "asc" ? t("sortOrderDirAsc") : t("sortOrderDirDesc");
  }
  if ($("btnLibSortDir")) {
    $("btnLibSortDir").textContent = $("sortDir")?.value === "asc" ? t("sortOrderDirAsc") : t("sortOrderDirDesc");
  }

  if ($("welcomeStep1Body")) $("welcomeStep1Body").innerHTML = t("welcomeStep1Html");
  if ($("welcomeStep2Body")) $("welcomeStep2Body").innerHTML = t("welcomeStep2Html");
  if ($("welcomeStep3Body")) $("welcomeStep3Body").innerHTML = t("welcomeStep3Html");

  if ($("editCalif")) {
    setStarRating(Number($("editCalif").value) || 0);
  }
  resetDeleteGameBtn();
  updateSyncBadge();
  updateQr();
  renderPlatformLinks();
}

function showToast(msg) {
  const el = $("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), 3200);
}

function openWelcomeModal() {
  try {
    if ($("chkHideWelcome")) {
      $("chkHideWelcome").checked = localStorage.getItem(STORAGE_KEY_WELCOME) === "1";
    }
  } catch {}
  $("welcomeModal")?.classList.remove("hidden");
}

function loadConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CFG);
    if (raw) {
      const parsed = JSON.parse(raw);
      state.config = {
        ...state.config,
        apiUrl: parsed.apiUrl || "",
        apiToken: parsed.apiToken || "",
      };
    }
  } catch {}
  // Permitir configurar por URL: ?api=https://script.google.com/.../exec&token=...
  const params = new URLSearchParams(window.location.search);
  const urlApi = params.get("api");
  const urlToken = params.get("token");
  if (urlApi) {
    state.config.apiUrl = urlApi.trim();
    if (urlToken !== null) state.config.apiToken = urlToken.trim();
    try {
      localStorage.setItem(STORAGE_KEY_CFG, JSON.stringify(state.config));
    } catch {}
  }
  if ($("apiUrlInput")) $("apiUrlInput").value = state.config.apiUrl || "";
  if ($("apiTokenInput")) $("apiTokenInput").value = state.config.apiToken || "";
  updateSyncBadge();
}

function saveConfig() {
  try {
    localStorage.setItem(STORAGE_KEY_CFG, JSON.stringify(state.config));
  } catch {}
  updateSyncBadge();
  updateQr();
}

function updateSyncBadge() {
  const badge = $("syncBadge");
  if (!badge) return;
  if (state.config.apiUrl) {
    badge.textContent = state.isLive ? t("modeLive") : t("modeCfg");
    badge.className = "badge badge-live";
  } else {
    badge.textContent = t("modeLocal");
    badge.className = "badge badge-local";
  }
}

async function apiRequest(action, payload = null) {
  const url = state.config.apiUrl?.trim();
  if (!url) throw new Error("No hay URL de Apps Script configurada");

  if (action === "getAll" || action === "ping") {
    const sep = url.includes("?") ? "&" : "?";
    const tokenParam = state.config.apiToken
      ? `&token=${encodeURIComponent(state.config.apiToken)}`
      : "";
    const res = await fetch(`${url}${sep}action=${encodeURIComponent(action)}${tokenParam}`);
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || "Error en API");
    return data;
  }

  // text/plain evita preflight CORS en Google Apps Script
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      action,
      token: state.config.apiToken || "",
      payload,
    }),
  });
  const data = await res.json();
  if (!data.ok) throw new Error(data.error || "Error al guardar en Sheets");
  return data;
}

function inferCategory(nombre) {
  const n = (nombre || "").toLowerCase();
  if (/resident evil|alien|dead island|back 4 blood|metro 2033|prey|phantaruk|flame in the flood|vermintide/.test(n)) return "Terror / Survival";
  if (/street fighter|marvel vs|killer instinct|kirby clash|shovel knight showdown|phantom dust/.test(n)) return "Lucha / Peleas";
  if (/forza|motogp|mx unleashed|mx vs|hydro thunder|slipstream|space ribbon|moto delivery|swos|olimpicos|harms way/.test(n)) return "Carreras / Deportes";
  if (/xenoblade|metaphor|shin megami|tokyo mirage|dragon quest|pokemon|pokémon|final fantasy|witcher|cyberpunk|fallout|starfield|monster hunter|like a dragon: infinite|omori|child of light|cat quest|sacred|too human|jade empire/.test(n)) return "RPG";
  if (/hollow knight|silksong|metroid dread|castlevania: symphony|afterimage|donkey kong|kirby and the forgotten|sonic|rayman|klonoa|meat boy|yooka|rogue legacy|splosion|runner|woodle|insanely twisted|dinnho/.test(n)) return "Plataformas / Metroidvania";
  if (/halo|doom|titanfall|wolfenstein|deep rock|helldivers|battlefront|squadrons|splatoon|metroid prime|space marine|cuphead|risk of rain|gungeon|vampire survivors|ikaruga|radiant silvergun|ace combat|panzer dragoon|crimson dragon|space invaders|daemon x|orcs must die|star fox|starlink|chorus|robonauts|inferno|dark void|lost planet/.test(n)) return "Shooter / Arcade";
  if (/animal crossing|tomodachi|overcooked|party animals|just dance|viva piñata|puyo|pikmin|rabbids|graveyard|pokopia|ludo|talisman|game of life|rhythm heaven|suicide guy|gardens between|not not|scribblenauts|thrillville|outpost|band of bugs|ilomilo|the maw|sponge-bob|spongebob|\btorn\b|doritos|crawl/.test(n)) return "Party / Casual / Sim";
  if (/zelda|assassin|batman|hogwarts|crackdown|just cause|saints row|sea of thieves|hitman|okami|luigi|lego|tell me why|turnip|dave the diver|aer|recore|hydrophobia|port royale|conker/.test(n)) return "Aventura / Mundo Abierto";
  return "Acción / Hack & Slash";
}

function saveLocalCache() {
  try {
    localStorage.setItem(
      STORAGE_KEY_DATA,
      JSON.stringify({
        juegos: state.juegos,
        consolas: state.consolas,
        wishlist: state.wishlist,
      })
    );
  } catch {}
}

async function loadInitialData() {
  loadConfig();
  if (state.config.apiUrl) {
    try {
      const res = await apiRequest("getAll");
      state.juegos = res.data.juegos || [];
      try {
        const seedRes = await fetch("data/seed.json");
        const seed = await seedRes.json();
        const seedById = Object.fromEntries((seed.juegos || []).map((x) => [x.id, x]));
        state.juegos.forEach((g) => {
          if (!g.imagenUrl && seedById[g.id]?.imagenUrl) {
            g.imagenUrl = seedById[g.id].imagenUrl;
          }
        });
      } catch {}
      state.consolas = res.data.consolas || [];
      state.wishlist = res.data.wishlist || [];
      state.isLive = true;
      updateSyncBadge();
      saveLocalCache();
      renderAll();
      checkUrlGameParam();
      return;
    } catch (err) {
      showToast("No se pudo conectar a Sheets, usando caché local");
    }
  }

  try {
    const cached = localStorage.getItem(STORAGE_KEY_DATA);
    if (cached) {
      const parsed = JSON.parse(cached);
      state.juegos = parsed.juegos || [];
      state.consolas = parsed.consolas || [];
      state.wishlist = parsed.wishlist || [];
    } else {
      const res = await fetch("data/seed.json");
      const seed = await res.json();
      state.juegos = seed.juegos || [];
      state.consolas = seed.consolas || [];
      state.wishlist = seed.wishlist || [];
      saveLocalCache();
    }
  } catch {
    state.juegos = [];
    state.consolas = [];
    state.wishlist = [];
  }
  renderAll();
  checkUrlGameParam();
  maybeShowWelcome();
}

function maybeShowWelcome() {
  let hiddenPref = false;
  try {
    hiddenPref = localStorage.getItem(STORAGE_KEY_WELCOME) === "1";
  } catch {}
  if ($("chkHideWelcome")) $("chkHideWelcome").checked = hiddenPref;
  if (!hiddenPref && !state.config.apiUrl && state.juegos.length === 0) {
    $("welcomeModal")?.classList.remove("hidden");
  }
}

function renderAll() {
  populateConsoleSelects();
  populatePlayerSelects();
  renderDashboard();
  renderMood();
  renderLibrary();
  renderWishlist();
  renderConsoles();
  if ($("libraryCount")) $("libraryCount").textContent = state.juegos.length;
  if ($("wishlistCount")) $("wishlistCount").textContent = state.wishlist.length;
  if ($("consolesCount")) $("consolesCount").textContent = state.consolas.length;
}

function getPlayersList() {
  const fromGames = state.juegos.map((g) => (g.propietario || "").trim()).filter(Boolean);
  const fromConsoles = state.consolas.map((c) => (c.perteneceA || "").trim()).filter(Boolean);
  const uniq = [...new Set([...fromGames, ...fromConsoles])].filter((p) => p !== "Otro");
  uniq.sort((a, b) => a.localeCompare(b));
  if (!uniq.length) uniq.push("Jugador 1");
  uniq.push("Otro");
  return uniq;
}

function getDefaultOwner() {
  const list = getPlayersList().filter((p) => p !== "Otro");
  return list[0] || "Jugador 1";
}

function populatePlayerSelects() {
  const players = getPlayersList();
  const dashVal = $("dashPlayer")?.value || "ALL";
  const pillsEl = $("dashPlayerPills");
  if (pillsEl) {
    const activeVal = players.includes(dashVal) ? dashVal : "ALL";
    pillsEl.innerHTML = `<button type="button" class="seg-btn ${activeVal === "ALL" ? "active" : ""}" data-player="ALL">${t("optAllMale")}</button>` +
      players.map((p) => `<button type="button" class="seg-btn ${activeVal === p ? "active" : ""}" data-player="${p}">${trVal(p)}</button>`).join("");
  }

  for (const selId of ["dashPlayer", "moodPlayer", "filterPlayer"]) {
    const sel = $(selId);
    if (!sel) continue;
    const prev = sel.value;
    sel.innerHTML = `<option value="ALL">${t("optAllMale")}</option>` +
      players.map((p) => `<option value="${p}">${trVal(p)}</option>`).join("");
    sel.value = players.includes(prev) ? prev : "ALL";
  }

  const dl = $("playersList");
  if (dl) {
    dl.innerHTML = players.map((p) => `<option value="${p}"></option>`).join("");
  }

  if ($("newPropietario") && !$("newPropietario").value) {
    $("newPropietario").value = getDefaultOwner();
  }
}

function populateConsoleSelects() {
  const fromGames = state.juegos.map((g) => g.consola).filter(Boolean);
  const fromConsoles = state.consolas.map((c) => c.marca).filter((m) => m && m !== "Otro");
  const consoles = [...new Set(["Xbox", "Switch", "2DS", "PC", ...fromGames, ...fromConsoles])].sort();
  for (const selId of ["dashConsole", "moodConsole", "filterConsole"]) {
    const sel = $(selId);
    if (!sel) continue;
    const prev = sel.value;
    sel.innerHTML = `<option value="ALL">${t("optAllFem")}</option>` +
      consoles.map((c) => `<option value="${c}">${c}</option>`).join("");
    if (consoles.includes(prev)) sel.value = prev;
  }
  for (const selId of ["newConsola", "wishConsola"]) {
    const newSel = $(selId);
    if (!newSel) continue;
    const prevNew = newSel.value;
    newSel.innerHTML = consoles.map((c) => `<option value="${c}">${c}</option>`).join("");
    if (consoles.includes(prevNew)) newSel.value = prevNew;
  }
}

const VALID_GENRES = new Set([
  "Acción / Hack & Slash",
  "Aventura / Mundo Abierto",
  "RPG",
  "Plataformas / Metroidvania",
  "Shooter / Arcade",
  "Terror / Survival",
  "Lucha / Peleas",
  "Party / Casual / Sim",
  "Carreras / Deportes",
]);

function getEffectiveCategory(g) {
  const raw = (g.categoriaHumor || "").trim();
  if (!VALID_GENRES.has(raw)) {
    return inferCategory(g.nombre);
  }
  return raw;
}

function renderDashboard() {
  const fPlayer = $("dashPlayer")?.value || "ALL";
  const fConsole = $("dashConsole")?.value || "ALL";
  const fCat = $("dashCategory")?.value || "ALL";
  const fPlan = $("dashPlan")?.value || "ALL";
  const fStatus = $("dashStatus")?.value || "ALL";
  const fConsoleStatus = $("dashConsoleStatus")?.value || "ACTIVE";

  const filteredGames = state.juegos.filter((g) => {
    if (fPlayer !== "ALL" && g.propietario !== fPlayer) return false;
    if (fConsole !== "ALL" && g.consola !== fConsole) return false;
    if (fCat !== "ALL" && getEffectiveCategory(g) !== fCat) return false;
    if (fPlan === "ACTIVE" && g.planes === "Ignorar") return false;
    if (fPlan !== "ALL" && fPlan !== "ACTIVE" && (g.planes || "-") !== fPlan) return false;
    if (fStatus !== "ALL" && g.estatus !== fStatus) return false;
    return true;
  });

  const includeConsoles = fCat === "ALL" && fPlan === "ALL" && fStatus === "ALL";
  const filteredConsoles = state.consolas.filter((c) => {
    if (fPlayer !== "ALL" && c.perteneceA !== fPlayer) return false;
    if (fConsole !== "ALL" && c.marca !== fConsole) return false;
    const isAct = /uso|activ/i.test(c.estatus);
    if (fConsoleStatus === "ACTIVE" && !isAct) return false;
    if (fConsoleStatus === "SOLD" && isAct) return false;
    return true;
  });

  const total = filteredGames.length;
  const done = filteredGames.filter((g) => g.estatus === "Terminado").length;
  const activePending = filteredGames.filter((g) => g.estatus !== "Terminado" && g.planes !== "Ignorar");
  const ignoredPending = filteredGames.filter((g) => g.estatus !== "Terminado" && g.planes === "Ignorar");

  const pendingHrs = activePending.reduce((acc, g) => acc + (g.restanteHrs || 0), 0);
  const ignoredHrs = ignoredPending.reduce((acc, g) => acc + (g.restanteHrs || 0), 0);

  const activeGames = filteredGames.filter((g) => g.planes !== "Ignorar" || g.estatus === "Terminado");
  const totalHrsActive = activeGames.reduce((acc, g) => acc + (g.duracionHrs || 0), 0);
  const pctGlobal = totalHrsActive > 0 ? ((totalHrsActive - pendingHrs) / totalHrsActive) * 100 : 0;

  const invJuegos = filteredGames.reduce((acc, g) => acc + (g.costo || 0), 0);
  const invConsolas = includeConsoles ? filteredConsoles.reduce((acc, c) => acc + (c.costo || 0), 0) : 0;
  const consoleLabel = fConsoleStatus === "ACTIVE"
    ? t("kpiConsolesActive")
    : (fConsoleStatus === "SOLD" ? t("kpiConsolesSold") : t("kpiConsolesAll"));

  $("kpiGrid").innerHTML = `
    <div class="kpi-card">
      <div class="kpi-label">${t("kpiTotalGames")} (${total})</div>
      <div class="kpi-value">${activePending.length} <span style="font-size:0.9rem;font-weight:500;color:var(--muted)">${t("kpiActivePending")}</span></div>
      <div class="kpi-sub">${done} ${t("kpiDoneWord")} · ${ignoredPending.length} ${t("kpiIgnoredWord")}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">${t("kpiBacklogReal")}</div>
      <div class="kpi-value">${pendingHrs.toFixed(1)} hrs</div>
      <div class="kpi-sub">${t("kpiProgressWord")}: ${pctGlobal.toFixed(1)}% · (+${ignoredHrs.toFixed(0)}h ${t("kpiIgnoredHrs")})</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">${includeConsoles ? t("kpiInvTotal") : t("kpiInvFilter")}</div>
      <div class="kpi-value">$${(invJuegos + invConsolas).toLocaleString("es-MX")}</div>
      <div class="kpi-sub">${includeConsoles
        ? `${t("kpiGamesWord")}: $${invJuegos.toLocaleString("es-MX")} · ${consoleLabel}: $${invConsolas.toLocaleString("es-MX")}`
        : `${total} ${t("kpiFilteredExcl")}`}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">${consoleLabel}</div>
      <div class="kpi-value">${filteredConsoles.length}</div>
      <div class="kpi-sub">$${filteredConsoles.reduce((acc, c) => acc + (c.costo || 0), 0).toLocaleString("es-MX")} MXN</div>
    </div>
  `;

  // Por consola (solo horas pendientes activas)
  const byConsole = {};
  for (const g of filteredGames) {
    const k = g.consola || trVal("Otro");
    if (!byConsole[k]) byConsole[k] = { hrs: 0, gasto: 0, count: 0 };
    if (g.estatus !== "Terminado" && g.planes !== "Ignorar") {
      byConsole[k].hrs += g.restanteHrs || 0;
    }
    byConsole[k].gasto += g.costo || 0;
    byConsole[k].count += 1;
  }
  const maxHrs = Math.max(1, ...Object.values(byConsole).map((x) => x.hrs));
  $("consoleBreakdown").innerHTML = Object.entries(byConsole)
    .sort((a, b) => b[1].hrs - a[1].hrs)
    .map(([name, d]) => `
      <div class="breakdown-row">
        <div class="breakdown-top">
          <strong>${name} (${d.count})</strong>
          <span class="muted">${d.hrs.toFixed(1)} ${t("activeHrsLabel")} · $${d.gasto.toLocaleString("es-MX")}</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${(d.hrs / maxHrs) * 100}%"></div>
        </div>
      </div>
    `).join("") || `<p class="muted">${t("noFilterData")}</p>`;

  // Por jugador (solo horas pendientes activas)
  const byPlayer = {};
  for (const g of filteredGames) {
    const k = g.propietario || "Otro";
    if (!byPlayer[k]) byPlayer[k] = { hrs: 0, pending: 0 };
    if (g.estatus !== "Terminado" && g.planes !== "Ignorar") {
      byPlayer[k].hrs += g.restanteHrs || 0;
      byPlayer[k].pending += 1;
    }
  }
  const maxP = Math.max(1, ...Object.values(byPlayer).map((x) => x.hrs));
  $("playerBreakdown").innerHTML = Object.entries(byPlayer)
    .sort((a, b) => b[1].hrs - a[1].hrs)
    .map(([name, d]) => `
      <div class="breakdown-row">
        <div class="breakdown-top">
          <strong>${trVal(name)}</strong>
          <span class="muted">${d.hrs.toFixed(1)} hrs (${d.pending} ${t("activeCountLabel")})</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${(d.hrs / maxP) * 100}%"></div>
        </div>
      </div>
    `).join("") || `<p class="muted">${t("noFilterData")}</p>`;

  // Focus list ("Finalizar base" por defecto, o según filtro activo)
  const isDefaultFocus = (fPlan === "ALL" || fPlan === "ACTIVE") && fStatus !== "Terminado";
  const focus = filteredGames.filter((g) => {
    if (fStatus === "Terminado") return g.estatus === "Terminado";
    if (g.estatus === "Terminado") return false;
    return isDefaultFocus ? g.planes === "Finalizar base" : true;
  });
  if ($("focusTitle")) {
    $("focusTitle").textContent = isDefaultFocus
      ? t("focusTitleDefault")
      : (fStatus === "Terminado" ? t("focusTitleDone") : `${t("focusTitleList")} (${fPlan === "ALL" ? t("optAllMale") : trVal(fPlan)})`);
  }
  const dSort = $("dashSortBy")?.value || "progress";
  const dDir = $("dashSortDir")?.value === "asc" ? 1 : -1;
  focus.sort((a, b) => {
    let cmp = 0;
    if (dSort === "progress") cmp = (a.completadoPct || 0) - (b.completadoPct || 0);
    else if (dSort === "remaining") cmp = (a.restanteHrs || 0) - (b.restanteHrs || 0);
    else if (dSort === "duration") cmp = (a.duracionHrs || 0) - (b.duracionHrs || 0);
    else if (dSort === "cost") cmp = (a.costo || 0) - (b.costo || 0);
    else if (dSort === "name") cmp = a.nombre.localeCompare(b.nombre);
    else cmp = (a.row || 0) - (b.row || 0);
    return cmp * dDir;
  });
  $("focusCount").textContent = `${focus.length} ${t("gamesLabel")}`;
  const focusEl = $("focusList");
  focusEl.className = "priority-list";
  focusEl.innerHTML = focus.map((g) => {
    const pct = Math.round((g.completadoPct || 0) * 100);
    const isDone = g.estatus === "Terminado";
    const frameClass = getNfcFrameClass(g.consola);
    const safeLabel = (g.consola || "GD").slice(0, 6).replace(/'/g, "");
    const thumbHtml = g.imagenUrl
      ? `<img src="${g.imagenUrl}" alt="${g.nombre}" loading="lazy" onerror="this.outerHTML='<span>${safeLabel}</span>'" />`
      : `<span>${safeLabel}</span>`;
    const hrsLabel = isDone
      ? `${Math.round(g.duracionHrs || 0)}h ${t("totalShort")}`
      : `${(g.restanteHrs || 0).toFixed(1)}h ${t("remShort")}`;
    return `
      <div class="priority-row" data-open-id="${g.id}">
        <div class="priority-thumb ${frameClass}" title="${g.id}">
          <div class="priority-thumb-art">
            ${thumbHtml}
          </div>
        </div>
        <div class="priority-info">
          <div class="priority-top">
            <strong>${g.nombre}</strong>
            <span class="priority-pct ${isDone ? "done" : ""}">${pct}%</span>
          </div>
          <div class="priority-sub">
            <span>${g.id} · ${g.consola} · ${trVal(g.propietario)}</span>
            <span>${hrsLabel}</span>
          </div>
          <div class="progress-track" style="height:6px">
            <div class="progress-fill ${isDone ? "done" : ""}" style="width:${pct}%"></div>
          </div>
        </div>
      </div>
    `;
  }).join("") || `<p class="muted">${t("noFilterData")}</p>`;
}

function getMoodFiltered() {
  const player = $("moodPlayer").value;
  const consoleVal = $("moodConsole").value;
  const cat = $("moodCategory").value;
  const time = $("moodTime").value;
  const onlyBase = $("moodOnlyBase").checked;

  return state.juegos.filter((g) => {
    if (g.estatus === "Terminado" || g.planes === "Ignorar") return false;
    if (player !== "ALL" && g.propietario !== player) return false;
    if (consoleVal !== "ALL" && g.consola !== consoleVal) return false;
    if (cat !== "ALL" && getEffectiveCategory(g) !== cat) return false;
    if (onlyBase && g.planes !== "Finalizar base") return false;
    const rem = g.restanteHrs || 0;
    if (time === "SHORT" && rem > 8) return false;
    if (time === "MEDIUM" && (rem <= 8 || rem > 25)) return false;
    if (time === "LONG" && rem <= 25) return false;
    return true;
  });
}

function renderMood() {
  const list = getMoodFiltered();
  const grid = $("moodResults");
  grid.className = state.nfcView ? "nfc-grid" : "games-grid";
  grid.innerHTML = list.slice(0, 24).map(state.nfcView ? renderNfcCard : renderGameCard).join("") ||
    `<div class="card"><p class="muted">${t("moodEmpty")}</p></div>`;
}

function pickRandomMood() {
  const list = getMoodFiltered();
  const box = $("moodSpotlight");
  if (!list.length) {
    box.classList.add("hidden");
    showToast(t("moodEmpty"));
    return;
  }
  const pick = list[Math.floor(Math.random() * list.length)];
  box.classList.remove("hidden");
  box.innerHTML = `
    <div>
      <span class="badge badge-id">${t("moodPickBadge")} · ${pick.id}</span>
      <h2 style="margin:8px 0 4px">${pick.nombre}</h2>
      <p class="muted">${pick.consola} · ${trVal(pick.propietario)} · ${trVal(getEffectiveCategory(pick))} · ${(pick.restanteHrs || 0).toFixed(1)}h ${t("lblRemainingSuffix")}</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button type="button" class="btn btn-primary" data-open-id="${pick.id}">${t("moodUpdateBtn")}</button>
    </div>
  `;
}

function renderLibrary() {
  const q = $("searchInput").value.trim().toLowerCase();
  const player = $("filterPlayer").value;
  const cons = $("filterConsole").value;
  const status = $("filterStatus").value;
  const plan = $("filterPlan").value;
  const sort = $("sortBy").value;
  const dir = $("sortDir")?.value === "asc" ? 1 : -1;

  let list = state.juegos.filter((g) => {
    if (q && !g.nombre.toLowerCase().includes(q) && !g.id.toLowerCase().includes(q)) return false;
    if (player !== "ALL" && g.propietario !== player) return false;
    if (cons !== "ALL" && g.consola !== cons) return false;
    if (status !== "ALL" && g.estatus !== status) return false;
    if (plan !== "ALL" && (g.planes || "-") !== plan) return false;
    return true;
  });

  list.sort((a, b) => {
    let cmp = 0;
    if (sort === "progress") cmp = (a.completadoPct || 0) - (b.completadoPct || 0);
    else if (sort === "remaining") cmp = (a.restanteHrs || 0) - (b.restanteHrs || 0);
    else if (sort === "duration") cmp = (a.duracionHrs || 0) - (b.duracionHrs || 0);
    else if (sort === "cost") cmp = (a.costo || 0) - (b.costo || 0);
    else if (sort === "rating") cmp = (a.calificacion || 0) - (b.calificacion || 0);
    else if (sort === "name") cmp = a.nombre.localeCompare(b.nombre);
    else cmp = (a.row || 0) - (b.row || 0);
    return cmp * dir;
  });

  const totalItems = list.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / state.pageSize));
  if (state.page > totalPages) state.page = totalPages;
  const start = (state.page - 1) * state.pageSize;
  const pageItems = list.slice(start, start + state.pageSize);

  const grid = $("libraryGrid");
  grid.className = state.nfcView ? "nfc-grid" : "games-grid";
  grid.innerHTML = (state.nfcView ? pageItems.map((g) => renderNfcCard(g)) : pageItems.map(renderGameCard)).join("") ||
    `<div class="card"><p class="muted">${t("noResults")}</p></div>`;

  renderPagination(totalItems, totalPages);
}

function renderPagination(totalItems, totalPages) {
  const el = $("libraryPagination");
  if (!el) return;
  if (totalItems <= state.pageSize) {
    el.innerHTML = totalItems ? `<span class="pagination-info">${totalItems} ${t("gamesLabel")}</span>` : "";
    return;
  }
  el.innerHTML = `
    <button type="button" class="btn btn-ghost btn-sm" data-page="${state.page - 1}" ${state.page <= 1 ? "disabled" : ""}>${t("prevPage")}</button>
    <span class="pagination-info">${t("pageLabel")} <strong>${state.page}</strong> ${t("ofLabel")} <strong>${totalPages}</strong> (${totalItems} ${t("gamesLabel")})</span>
    <button type="button" class="btn btn-ghost btn-sm" data-page="${state.page + 1}" ${state.page >= totalPages ? "disabled" : ""}>${t("nextPage")}</button>
  `;
}

function getNfcFrameClass(consola) {
  const c = (consola || "").toLowerCase();
  if (c.includes("xbox")) return "nfc-frame-xbox";
  if (c.includes("switch")) return "nfc-frame-switch";
  if (c.includes("2ds") || c.includes("3ds")) return "nfc-frame-2ds";
  return "nfc-frame-default";
}

function renderNfcCard(g, opts = {}) {
  const isPreview = Boolean(opts.isPreview);
  const pct = Math.round((g.completadoPct || 0) * 100);
  const done = g.estatus === "Terminado" || pct >= 100;
  const frameClass = getNfcFrameClass(g.consola);
  const safeName = (g.nombre || t("untitled")).replace(/'/g, "");
  const artHtml = g.imagenUrl
    ? `<img src="${g.imagenUrl}" alt="${g.nombre}" loading="lazy" onload="if(this.naturalHeight>this.naturalWidth)this.classList.add('portrait')" onerror="this.outerHTML='<div class=\\'nfc-art-placeholder\\'>${safeName}</div>'" />`
    : `<div class="nfc-art-placeholder">${g.nombre || t("untitled")}</div>`;

  const frontActionAttr = isPreview
    ? `data-flip-card="1"`
    : `data-open-id="${g.id}"`;

  return `
    <article class="nfc-card" data-card-id="${g.id}" data-rendered-img="${(g.imagenUrl || "").replace(/"/g, "&quot;")}">
      <div class="nfc-card-inner">
        <div class="nfc-face nfc-face-front ${frameClass}" ${frontActionAttr}>
          <div class="nfc-header">
            <span class="nfc-brand">GAMEDECK</span>
            <span class="nfc-wave">${isPreview ? "))) NFC ↻" : "))) NFC"}</span>
          </div>

          <div class="nfc-art">
            ${artHtml}
            <span class="nfc-serial-pill">${g.id} · ${g.consola}</span>
          </div>

          <div class="nfc-footer">
            <h3 class="nfc-title">${g.nombre}</h3>
            <div class="nfc-sub">
              <span class="nfc-sub-owner">${trVal(g.propietario)} · ${done ? "✓ 100%" : pct + "%"}</span>
              <span class="nfc-sub-hrs">${Math.round(g.duracionHrs || 0)}h</span>
            </div>
            <div class="progress-track" style="height:5px">
              <div class="progress-fill ${done ? "done" : ""}" style="width:${pct}%"></div>
            </div>
            <div class="nfc-chip-row">
              <span>NTAG215</span>
              <span class="nfc-chip-url">?id=${g.id}</span>
            </div>
          </div>
        </div>

        <div class="nfc-face nfc-face-back" data-flip-card="1">
          <div class="nfc-back-frame">
            <div class="nfc-back-wordmark">GAMEDECK</div>

            <div class="nfc-back-emblem">
              <div class="nfc-back-ring ring-outer"></div>
              <div class="nfc-back-ring ring-mid"></div>
              <div class="nfc-back-core">
                <div class="nfc-back-core-inner">
                  <span class="nfc-back-logo">GD</span>
                  <span class="nfc-back-signal">))) NFC (((</span>
                </div>
              </div>
            </div>

            <div class="nfc-back-tag">PHYGITAL · NTAG215</div>
            <div class="nfc-back-wordmark inverted">GAMEDECK</div>
          </div>
        </div>
      </div>
    </article>
  `;
}

function getCoverClass(consola) {
  const c = (consola || "").toLowerCase();
  if (c.includes("xbox")) return "cover-xbox";
  if (c.includes("switch")) return "cover-switch";
  if (c.includes("2ds") || c.includes("3ds")) return "cover-2ds";
  return "cover-default";
}

function renderGameCard(g) {
  const pct = Math.round((g.completadoPct || 0) * 100);
  const done = g.estatus === "Terminado";
  const stars = g.calificacion ? "★".repeat(Math.min(5, Math.max(1, Math.round(g.calificacion)))) : t("unratedShort");
  const coverClass = getCoverClass(g.consola);
  const fallbackHtml = `<div class="game-cover-fallback ${coverClass}"><span>${g.consola || "Game"}</span></div>`;
  const coverHtml = g.imagenUrl
    ? `<img src="${g.imagenUrl}" alt="${g.nombre}" loading="lazy" onerror="this.outerHTML='<div class=\\'game-cover-fallback ${coverClass}\\'><span>${(g.consola || "Game").replace(/'/g, "")}</span></div>'" />`
    : fallbackHtml;
  const catLabel = trVal(getEffectiveCategory(g));

  return `
    <article class="game-card">
      <div class="game-cover" data-open-id="${g.id}" style="cursor:pointer">
        ${coverHtml}
        <span class="badge badge-id cover-badge-id">${g.id}</span>
        <span class="badge ${done ? "badge-done" : "badge-pending"} cover-badge-top">${trVal(g.estatus || "Pendiente")}</span>
      </div>

      <div class="game-body">
        <div class="game-top">
          <div>
            <h3 class="game-title">${g.nombre}</h3>
            <span class="muted" style="font-size:0.75rem">${catLabel}</span>
          </div>
        </div>

        <div class="game-meta">
          <span class="badge">${g.consola}</span>
          <span class="badge">${trVal(g.propietario)}</span>
          ${g.planes && g.planes !== "-" ? `<span class="badge badge-plan">${trVal(g.planes)}</span>` : ""}
        </div>

        <div>
          <div class="game-stats">
            <span>${pct}% ${t("completedWord")}</span>
            <span>${(g.restanteHrs || 0).toFixed(1)}h / ${Math.round(g.duracionHrs || 0)}h</span>
          </div>
          <div class="progress-track" style="margin-top:5px">
            <div class="progress-fill ${done ? "done" : ""}" style="width:${pct}%"></div>
          </div>
        </div>

        <div class="game-stats">
          <span style="${g.calificacion ? "color:#fbbf24;letter-spacing:1px;" : ""}">${stars}</span>
          <span>${g.costo ? "$" + g.costo.toLocaleString("es-MX") : t("freePass")}</span>
        </div>

        <div class="game-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-open-id="${g.id}">${t("editBtn")}</button>
          ${!done ? `<button type="button" class="btn btn-ghost btn-sm" data-bump-id="${g.id}">+10%</button>` : ""}
          ${!done ? `<button type="button" class="btn btn-primary btn-sm" data-finish-id="${g.id}">${t("finishBtn")}</button>` : ""}
        </div>
      </div>
    </article>
  `;
}

function renderConsoles() {
  const el = $("consolesGrid");
  if (!el) return;
  const active = state.consolas.filter((c) => /uso|activ/i.test(c.estatus));
  const totalInv = active.reduce((acc, c) => acc + (c.costo || 0), 0);
  if ($("consolesSummary")) {
    $("consolesSummary").textContent = t("consolesSummaryTpl")
      .replace("{active}", active.length)
      .replace("{total}", state.consolas.length)
      .replace("{inv}", totalInv.toLocaleString("es-MX"));
  }
  el.innerHTML = state.consolas.map((c) => {
    const isActive = /uso|activ/i.test(c.estatus);
    return `
      <div class="wish-row">
        <div>
          <strong>${c.nombre}</strong>
          <div class="muted">${c.id || ""} · ${c.marca || "General"} · ${trVal(c.perteneceA || getDefaultOwner())} · $${(c.costo || 0).toLocaleString("es-MX")}</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <span class="badge ${isActive ? "badge-done" : ""}">${trVal(c.estatus || "En Uso")}</span>
          ${platformFor(c.marca || c.nombre) ? `<a class="btn btn-ghost btn-sm" href="${platformFor(c.marca || c.nombre).url}" target="_blank" rel="noopener noreferrer">${t("openPlatform")} ↗</a>` : ""}
          <button type="button" class="btn btn-ghost btn-sm" data-edit-console="${c.id}">${t("editBtn")}</button>
        </div>
      </div>
    `;
  }).join("") || `<p class="muted">${t("consolesEmpty")}</p>`;
}

function openConsoleModal(id = "") {
  const c = id ? state.consolas.find((x) => x.id === id) : null;
  $("consoleModalTitle").textContent = c ? `${t("modalEditConsolePrefix")} ${c.id}` : t("modalAddConsoleTitle");
  $("consoleEditId").value = c ? c.id : "";
  $("consoleNombre").value = c ? c.nombre : "";
  $("consoleMarca").value = c ? c.marca : "";
  $("consoleOwner").value = c ? c.perteneceA || getDefaultOwner() : getDefaultOwner();
  $("consoleStatus").value = c ? c.estatus || "En Uso" : "En Uso";
  $("consoleCosto").value = c ? c.costo || 0 : 0;
  $("consoleModal").classList.remove("hidden");
}

function renderWishlist() {
  const total = state.wishlist.reduce((acc, w) => acc + (w.precioEstimado || 0), 0);
  $("wishlistSummary").textContent = t("wishSummaryTpl")
    .replace("{n}", state.wishlist.length)
    .replace("{total}", total.toLocaleString("es-MX"));
  $("wishlistGrid").innerHTML = state.wishlist.map((w) => `
    <div class="wish-row">
      <div>
        <strong>${w.nombre}</strong>
        <div class="muted">${w.id || ""} · ${w.consola} · ${t("lblPriority")}: ${trVal(w.prioridad || "Media")} · $${(w.precioEstimado || 0).toLocaleString("es-MX")}</div>
      </div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        <span class="badge">${trVal(w.estatusCompra || "Pendiente")}</span>
        <button type="button" class="btn btn-primary btn-sm" data-buy-wish="${w.id}">${t("buyWishBtn")}</button>
        <button type="button" class="btn btn-danger-ghost btn-sm" data-delete-wish="${w.id}">${t("deleteBtn")}</button>
      </div>
    </div>
  `).join("") || `<p class="muted">${t("wishEmpty")}</p>`;
}

function playCardSpinEntrance(card) {
  if (!card) return;
  card.classList.remove("anim-launch-open", "anim-flip-back", "anim-flip-front", "is-flipped");
  void card.offsetWidth;
  card.classList.add("is-tossing", "anim-launch-open");
  clearTimeout(card._tossTimer);
  card._tossTimer = setTimeout(() => {
    card.classList.remove("is-tossing", "anim-launch-open");
  }, 700);
}

function mountLivePreviewCard(g) {
  const mount = $("liveCardMount");
  if (!mount) return;
  mount.innerHTML = renderNfcCard(g, { isPreview: true });
  playCardSpinEntrance(mount.querySelector(".nfc-card"));
}

function syncLivePreviewCard() {
  const mount = $("liveCardMount");
  const card = mount?.querySelector(".nfc-card");
  if (!card) return;

  const id = $("editId").value || "J-000";
  const nombre = $("editNombre").value.trim() || t("untitled");
  const consola = $("editConsola").value.trim() || "Game";
  const propietario = $("editPropietario").value.trim() || getDefaultOwner();
  const duracionHrs = Math.round(Number($("editDuracion").value) || 0);
  const pct = Math.max(0, Math.min(100, Math.round(Number($("editPct").value) || 0)));
  const done = pct >= 100;
  const imagenUrl = $("editImagen").value.trim();

  $("modalGameTitle").textContent = nombre;

  const front = card.querySelector(".nfc-face-front");
  if (front) {
    front.className = `nfc-face nfc-face-front ${getNfcFrameClass(consola)}`;
  }

  const titleEl = card.querySelector(".nfc-title");
  if (titleEl) titleEl.textContent = nombre;

  const serialEl = card.querySelector(".nfc-serial-pill");
  if (serialEl) serialEl.textContent = `${id} · ${consola}`;

  const ownerEl = card.querySelector(".nfc-sub-owner");
  if (ownerEl) ownerEl.textContent = `${trVal(propietario)} · ${done ? "✓ 100%" : pct + "%"}`;

  const hrsEl = card.querySelector(".nfc-sub-hrs");
  if (hrsEl) hrsEl.textContent = `${duracionHrs}h`;

  const barEl = card.querySelector(".progress-fill");
  if (barEl) {
    barEl.style.width = `${pct}%`;
    barEl.classList.toggle("done", done);
  }

  const urlEl = card.querySelector(".nfc-chip-url");
  if (urlEl) urlEl.textContent = `?id=${id}`;

  const prevImg = card.getAttribute("data-rendered-img") || "";
  if (prevImg !== imagenUrl) {
    card.setAttribute("data-rendered-img", imagenUrl);
    const artWrap = card.querySelector(".nfc-art");
    if (artWrap) {
      const safeName = nombre.replace(/'/g, "");
      const imgMarkup = imagenUrl
        ? `<img src="${imagenUrl}" alt="${nombre}" onload="if(this.naturalHeight>this.naturalWidth)this.classList.add('portrait')" onerror="this.outerHTML='<div class=\\'nfc-art-placeholder\\'>${safeName}</div>'" />`
        : `<div class="nfc-art-placeholder">${nombre}</div>`;
      artWrap.innerHTML = `${imgMarkup}<span class="nfc-serial-pill">${id} · ${consola}</span>`;
    }
  } else if (!imagenUrl) {
    const ph = card.querySelector(".nfc-art-placeholder");
    if (ph) ph.textContent = nombre;
  }
}

function openEditModal(id) {
  const g = state.juegos.find((x) => x.id === id);
  if (!g) return;
  $("gameModalCard")?.setAttribute("data-mobile-view", "form");
  $("modalGameId").textContent = g.id;
  $("modalGameTitle").textContent = g.nombre;
  $("editId").value = g.id;
  $("editNombre").value = g.nombre || "";
  $("editConsola").value = g.consola || "";
  $("editPropietario").value = g.propietario || getDefaultOwner();
  $("editDuracion").value = Math.round(g.duracionHrs || 0);
  $("editCosto").value = g.costo || 0;
  $("editPct").value = Math.round((g.completadoPct || 0) * 100);
  $("editPlanes").value = g.planes || "-";
  if ($("editCategoria")) $("editCategoria").value = getEffectiveCategory(g);
  setStarRating(g.calificacion || 0);
  $("editImagen").value = g.imagenUrl || "";
  if ($("editHltbUrl")) $("editHltbUrl").value = "";
  resetDeleteGameBtn();
  mountLivePreviewCard(g);
  updatePctPreview();
  $("gameModal").classList.remove("hidden");
}

function resetDeleteGameBtn() {
  const btn = $("btnDeleteGame");
  if (!btn) return;
  clearTimeout(btn._confirmTimer);
  delete btn.dataset.confirming;
  btn.textContent = t("deleteBtn");
  btn.className = "btn btn-danger-ghost btn-delete-push";
}

async function removeGameItem(id) {
  const idx = state.juegos.findIndex((x) => x.id === id);
  if (idx === -1) return;
  const target = state.juegos[idx];
  state.juegos.splice(idx, 1);
  saveLocalCache();
  renderAll();
  $("gameModal").classList.add("hidden");

  if (state.config.apiUrl) {
    try {
      const res = await apiRequest("deleteGame", { id: target.id, row: target.row });
      if (Array.isArray(res.juegos)) {
        state.juegos = res.juegos;
        saveLocalCache();
        renderAll();
      }
      showToast(`Eliminado de Google Sheets: ${target.nombre}`);
    } catch (err) {
      showToast(`Eliminado local (${err.message})`);
    }
  } else {
    showToast(`Eliminado: ${target.nombre}`);
  }
}

async function removeWishlistItem(id) {
  const idx = state.wishlist.findIndex((x) => x.id === id);
  if (idx === -1) return;
  const target = state.wishlist[idx];
  state.wishlist.splice(idx, 1);
  saveLocalCache();
  renderAll();

  if (state.config.apiUrl) {
    try {
      const res = await apiRequest("deleteWishlist", { id: target.id, row: target.row });
      if (Array.isArray(res.wishlist)) {
        state.wishlist = res.wishlist;
        saveLocalCache();
        renderAll();
      }
      showToast(`Eliminado de WishList: ${target.nombre}`);
    } catch (err) {
      showToast(`Eliminado local (${err.message})`);
    }
  } else {
    showToast(`Eliminado de WishList: ${target.nombre}`);
  }
}

function updateCoverPreview() {
  syncLivePreviewCard();
}

async function fetchGameMetadata(nombre) {
  const cleanName = (nombre || "").trim();
  if (!cleanName) return { imageUrl: "", playtime: 0 };

  try {
    const h = await lookupHltbDirect(cleanName);
    if (h && (h.imagenUrl || h.mainHrs > 0)) {
      return {
        imageUrl: h.imagenUrl || "",
        playtime: Math.round(h.mainHrs || 0),
      };
    }
  } catch {}

  try {
    const q = encodeURIComponent(`${cleanName} video game`);
    const r = await fetch(`https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${q}&gsrlimit=1&prop=pageimages&pithumbsize=600&format=json&origin=*`);
    const d = await r.json();
    const pages = d?.query?.pages ? Object.values(d.query.pages) : [];
    if (pages[0]?.thumbnail?.source) return { imageUrl: pages[0].thumbnail.source, playtime: 0 };
  } catch {}

  try {
    const r = await fetch(`https://www.cheapshark.com/api/1.0/games?title=${encodeURIComponent(cleanName)}&limit=1`);
    const d = await r.json();
    if (d?.[0]?.thumb) return { imageUrl: d[0].thumb, playtime: 0 };
  } catch {}

  return { imageUrl: "", playtime: 0 };
}

async function fetchGameCover(nombre) {
  const meta = await fetchGameMetadata(nombre);
  return meta.imageUrl;
}

function updatePctPreview() {
  const pct = Number($("editPct").value) || 0;
  const dur = Number($("editDuracion").value) || 0;
  const rem = dur * (1 - pct / 100);
  $("editPctLabel").textContent = `${pct}%`;
  $("editRestanteLabel").textContent = `${rem.toFixed(1)} hrs`;
  syncLivePreviewCard();
}

async function persistGameUpdate(id, patch) {
  const idx = state.juegos.findIndex((x) => x.id === id);
  if (idx === -1) return;
  const g = state.juegos[idx];
  const merged = { ...g, ...patch };
  merged.restanteHrs = Number(((merged.duracionHrs || 0) * (1 - (merged.completadoPct || 0))).toFixed(2));
  merged.estatus = merged.restanteHrs === 0 ? "Terminado" : "Pendiente";

  state.juegos[idx] = merged;
  saveLocalCache();
  renderAll();

  if (state.config.apiUrl) {
    try {
      const res = await apiRequest("updateGame", merged);
      if (res.game) {
        state.juegos[idx] = res.game;
        saveLocalCache();
        renderAll();
      }
      showToast(`Sheets: ${merged.nombre}`);
    } catch (err) {
      showToast(`Local (${err.message})`);
    }
  } else {
    showToast(`${merged.nombre} ✓`);
  }
}

async function createNewGame(payload) {
  const nextNum = state.juegos.length + 1;
  const localGame = {
    row: nextNum + 1,
    id: `J-${String(nextNum).padStart(3, "0")}`,
    nombre: payload.nombre,
    consola: payload.consola,
    propietario: payload.propietario,
    categoriaHumor: inferCategory(payload.nombre),
    duracionHrs: Number(payload.duracionHrs) || 0,
    completadoPct: Number(payload.completadoPct) || 0,
    restanteHrs: Number(((Number(payload.duracionHrs) || 0) * (1 - (Number(payload.completadoPct) || 0))).toFixed(2)),
    estatus: (Number(payload.completadoPct) || 0) >= 1 ? "Terminado" : "Pendiente",
    planes: payload.planes || "-",
    costo: Number(payload.costo) || 0,
    calificacion: 0,
    imagenUrl: "",
  };

  const payloadWithCat = {
    ...payload,
    categoriaHumor: inferCategory(payload.nombre),
  };

  if (state.config.apiUrl) {
    try {
      const res = await apiRequest("addGame", payloadWithCat);
      state.juegos.push(res.game || localGame);
      saveLocalCache();
      renderAll();
      showToast(`Sheets: ${payload.nombre}`);
      return;
    } catch (err) {
      showToast(`Local (${err.message})`);
    }
  }
  state.juegos.push(localGame);
  saveLocalCache();
  renderAll();
  showToast(`${localGame.nombre} ✓`);
}

function checkUrlGameParam() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  if (id) openEditModal(id.toUpperCase());
}

function exportCsv() {
  const headers = ["ID_Juego","Nombre","Consola","Propietario","Categoria_Humor","Duracion_Hrs","Completado_Pct","Restante_Hrs","Estatus","Planes","Costo","Calificacion","Imagen_URL"];
  const lines = [headers.join(",")];
  for (const g of state.juegos) {
    const vals = [
      g.id, g.nombre, g.consola, g.propietario, getEffectiveCategory(g),
      g.duracionHrs, g.completadoPct, g.restanteHrs, g.estatus,
      g.planes, g.costo, g.calificacion, g.imagenUrl
    ].map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`);
    lines.push(vals.join(","));
  }
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "Mis_Juegos_export.csv";
  a.click();
}

// Navegación por pestañas
document.querySelectorAll(".tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    $(`tab-${btn.dataset.tab}`)?.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

function triggerCoinFlip(card, forceToBack) {
  if (!card) return;
  const currentlyBack = card.classList.contains("is-flipped") || card.classList.contains("anim-flip-back");
  const goBack = forceToBack !== undefined ? forceToBack : !currentlyBack;
  if (goBack === currentlyBack) return;

  card.classList.remove("anim-flip-back", "anim-flip-front");
  void card.offsetWidth;
  card.classList.add("is-tossing");
  if (goBack) {
    card.classList.add("is-flipped", "anim-flip-back");
  } else {
    card.classList.remove("is-flipped");
    card.classList.add("anim-flip-front");
  }
  clearTimeout(card._tossTimer);
  card._tossTimer = setTimeout(() => card.classList.remove("is-tossing"), 850);
}

// Cerrar modales con tecla Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.querySelectorAll(".modal:not(.hidden)").forEach((m) => m.classList.add("hidden"));
  }
});

document.addEventListener("click", async (e) => {
  if (e.target.closest("#btnOpenHelp")) {
    openWelcomeModal();
    return;
  }

  const flipBtn = e.target.closest("[data-flip-card]");
  if (flipBtn) {
    e.stopPropagation();
    triggerCoinFlip(flipBtn.closest(".nfc-card"));
    return;
  }

  const openEl = e.target.closest("[data-open-id]");
  if (openEl) {
    const openId = openEl.dataset.openId;
    const gridCard = openEl.closest(".nfc-card");
    if (gridCard && !gridCard.closest("#liveCardMount")) {
      playCardSpinEntrance(gridCard);
      setTimeout(() => openEditModal(openId), 340);
      return;
    }
    return openEditModal(openId);
  }

  const bumpId = e.target.closest("[data-bump-id]")?.dataset.bumpId;
  if (bumpId) {
    const g = state.juegos.find((x) => x.id === bumpId);
    if (g) await persistGameUpdate(bumpId, { completadoPct: Math.min(1, (g.completadoPct || 0) + 0.1) });
    return;
  }

  const finishId = e.target.closest("[data-finish-id]")?.dataset.finishId;
  if (finishId) return persistGameUpdate(finishId, { completadoPct: 1 });

  const delWishBtn = e.target.closest("[data-delete-wish]");
  if (delWishBtn) {
    const wishId = delWishBtn.dataset.deleteWish;
    if (delWishBtn.dataset.confirming === "1") {
      clearTimeout(delWishBtn._confirmTimer);
      await removeWishlistItem(wishId);
    } else {
      delWishBtn.dataset.confirming = "1";
      delWishBtn.textContent = t("confirmDeleteShort");
      delWishBtn.className = "btn btn-danger btn-sm";
      delWishBtn._confirmTimer = setTimeout(() => {
        delete delWishBtn.dataset.confirming;
        delWishBtn.textContent = t("deleteBtn");
        delWishBtn.className = "btn btn-danger-ghost btn-sm";
      }, 3500);
    }
    return;
  }

  const buyWishId = e.target.closest("[data-buy-wish]")?.dataset.buyWish;
  if (buyWishId) {
    const w = state.wishlist.find((x) => x.id === buyWishId);
    if (w) {
      await createNewGame({
        nombre: w.nombre,
        consola: w.consola || "Xbox",
        propietario: getDefaultOwner(),
        duracionHrs: 15,
        costo: w.precioEstimado || 0,
        planes: "Finalizar base",
        completadoPct: 0,
      });
      w.estatusCompra = "Comprado";
      saveLocalCache();
      renderWishlist();
      if (state.config.apiUrl) apiRequest("updateWishlist", w).catch(() => {});
    }
    return;
  }

  const closeModal = e.target.closest("[data-close]")?.dataset.close;
  if (closeModal) $(closeModal)?.classList.add("hidden");

  const editConsoleId = e.target.closest("[data-edit-console]")?.dataset.editConsole;
  if (editConsoleId) return openConsoleModal(editConsoleId);

  const pageTarget = e.target.closest("[data-page]");
  if (pageTarget && !pageTarget.disabled) {
    state.page = Number(pageTarget.dataset.page) || 1;
    renderLibrary();
    $("tab-library")?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  const pctBtn = e.target.closest("[data-pct]");
  if (pctBtn) {
    $("editPct").value = pctBtn.dataset.pct;
    updatePctPreview();
  }
});

function updateFilterBadges() {
  const dashActive = [
    $("dashConsole")?.value !== "ALL",
    $("dashCategory")?.value !== "ALL",
    $("dashPlan")?.value !== "ALL",
    $("dashStatus")?.value !== "ALL",
    ($("dashConsoleStatus")?.value || "ACTIVE") !== "ACTIVE",
  ].filter(Boolean).length;
  const dashBadge = $("dashFilterBadge");
  if (dashBadge) {
    dashBadge.textContent = dashActive;
    dashBadge.classList.toggle("hidden", dashActive === 0);
  }

  const libActive = [
    $("filterPlayer")?.value !== "ALL",
    $("filterConsole")?.value !== "ALL",
    $("filterStatus")?.value !== "ALL",
    $("filterPlan")?.value !== "ALL",
  ].filter(Boolean).length;
  const libBadge = $("libFilterBadge");
  if (libBadge) {
    libBadge.textContent = libActive;
    libBadge.classList.toggle("hidden", libActive === 0);
  }
}

$("dashPlayerPills")?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-player]");
  if (!btn) return;
  $("dashPlayerPills").querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  if ($("dashPlayer")) $("dashPlayer").value = btn.dataset.player;
  renderDashboard();
});

$("btnToggleDashFilters")?.addEventListener("click", () => {
  $("dashFiltersDrawer")?.classList.toggle("open");
});

$("btnToggleLibFilters")?.addEventListener("click", () => {
  $("libFiltersDrawer")?.classList.toggle("open");
});

$("btnDashSortDir")?.addEventListener("click", () => {
  const sel = $("dashSortDir");
  if (!sel) return;
  sel.value = sel.value === "desc" ? "asc" : "desc";
  $("btnDashSortDir").textContent = sel.value === "desc" ? t("sortOrderDirDesc") : t("sortOrderDirAsc");
  renderDashboard();
});

$("btnLibSortDir")?.addEventListener("click", () => {
  const sel = $("sortDir");
  if (!sel) return;
  sel.value = sel.value === "desc" ? "asc" : "desc";
  $("btnLibSortDir").textContent = sel.value === "desc" ? t("sortOrderDirDesc") : t("sortOrderDirAsc");
  state.page = 1;
  renderLibrary();
});

["dashPlayer", "dashConsole", "dashCategory", "dashPlan", "dashStatus", "dashConsoleStatus", "dashSortBy", "dashSortDir"].forEach((id) =>
  $(id)?.addEventListener("change", () => {
    updateFilterBadges();
    renderDashboard();
  })
);

$("btnDashReset")?.addEventListener("click", () => {
  ["dashPlayer", "dashConsole", "dashCategory", "dashPlan", "dashStatus"].forEach((id) => {
    if ($(id)) $(id).value = "ALL";
  });
  if ($("dashConsoleStatus")) $("dashConsoleStatus").value = "ACTIVE";
  $("dashPlayerPills")?.querySelectorAll(".seg-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.player === "ALL");
  });
  updateFilterBadges();
  renderDashboard();
});

["moodPlayer", "moodConsole", "moodCategory", "moodTime", "moodOnlyBase"].forEach((id) =>
  $(id)?.addEventListener("change", renderMood)
);
$("btnPickRandom")?.addEventListener("click", pickRandomMood);

["searchInput", "filterPlayer", "filterConsole", "filterStatus", "filterPlan", "sortBy", "sortDir"].forEach((id) => {
  const el = $(id);
  if (!el) return;
  const evt = el.tagName === "SELECT" ? "change" : "input";
  el.addEventListener(evt, () => {
    state.page = 1;
    updateFilterBadges();
    renderLibrary();
  });
});

function setStarRating(val) {
  const rating = Math.max(0, Math.min(5, Math.round(Number(val) || 0)));
  if ($("editCalif")) $("editCalif").value = rating;
  document.querySelectorAll("#starPicker .star-btn").forEach((b) => {
    b.classList.toggle("active", Number(b.dataset.star) <= rating);
  });
  if ($("starLabel")) {
    $("starLabel").textContent = rating > 0 ? `${rating} / 5 ★` : t("unrated");
  }
}

$("starPicker")?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-star]");
  if (!btn) return;
  const clicked = Number(btn.dataset.star);
  const current = Number($("editCalif")?.value || 0);
  setStarRating(clicked === current ? 0 : clicked);
});

$("editPct")?.addEventListener("input", updatePctPreview);
$("editDuracion")?.addEventListener("input", updatePctPreview);
$("editImagen")?.addEventListener("input", syncLivePreviewCard);
["editNombre", "editConsola", "editPropietario"].forEach((id) =>
  $(id)?.addEventListener("input", syncLivePreviewCard)
);

function showMobilePreviewPane() {
  $("gameModalCard")?.setAttribute("data-mobile-view", "preview");
  playCardSpinEntrance($("liveCardMount")?.querySelector(".nfc-card"));
}

$("btnShowPreviewMobile")?.addEventListener("click", showMobilePreviewPane);
$("btnShowPreviewMobileBottom")?.addEventListener("click", showMobilePreviewPane);
$("btnBackToFormMobile")?.addEventListener("click", () => {
  $("gameModalCard")?.setAttribute("data-mobile-view", "form");
});

$("btnDeleteGame")?.addEventListener("click", async () => {
  const btn = $("btnDeleteGame");
  const id = $("editId").value;
  if (!id) return;
  if (btn.dataset.confirming === "1") {
    clearTimeout(btn._confirmTimer);
    await removeGameItem(id);
  } else {
    btn.dataset.confirming = "1";
    btn.textContent = t("confirmDeleteLong");
    btn.className = "btn btn-danger btn-delete-push";
    btn._confirmTimer = setTimeout(resetDeleteGameBtn, 3500);
  }
});

$("btnFlipPreviewCard")?.addEventListener("click", () => {
  triggerCoinFlip($("liveCardMount")?.querySelector(".nfc-card"));
});

async function lookupHltbDirect(name, url = "") {
  const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);
  if (isLocal) {
    const r = await fetch(`/api/hltb?name=${encodeURIComponent(name || "")}&url=${encodeURIComponent(url || "")}`);
    const res = await r.json();
    if (!res.ok) throw new Error(res.error || "No encontrado en HLTB");
    return res.hltb;
  }
  if (state.config.apiUrl) {
    const res = await apiRequest("fetchHltb", { name, url });
    return res.hltb;
  }
  throw new Error("Conecta primero tu Apps Script en Conexión");
}

function applyHltbResult(h) {
  const hrs = Math.round(h.mainHrs || 0);
  if (hrs > 0) {
    $("editDuracion").value = hrs;
    updatePctPreview();
  }
  if (h.imagenUrl) {
    $("editImagen").value = h.imagenUrl;
    updateCoverPreview(h.imagenUrl);
  }
  showToast(`HLTB: ${hrs}h (${h.nombre})`);
}

$("btnImportHltb")?.addEventListener("click", async () => {
  const name = $("editNombre").value.trim() || $("modalGameTitle").textContent.trim();
  const url = $("editHltbUrl").value.trim();
  const btn = $("btnImportHltb");
  btn.disabled = true;
  btn.textContent = "...";
  try {
    const h = await lookupHltbDirect(name, url);
    if (h.hltbUrl && !url) $("editHltbUrl").value = h.hltbUrl;
    applyHltbResult(h);
  } catch (err) {
    showToast("HLTB: " + err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = "⚡ HLTB";
  }
});

$("btnImportHltbUrl")?.addEventListener("click", async () => {
  const url = $("editHltbUrl").value.trim();
  if (!/^https:\/\/howlongtobeat\.com\/game\/\d+/.test(url)) {
    return showToast("Ej: https://howlongtobeat.com/game/129956");
  }
  const btn = $("btnImportHltbUrl");
  btn.disabled = true;
  btn.textContent = "...";
  try {
    const h = await lookupHltbDirect("", url);
    applyHltbResult(h);
  } catch (err) {
    showToast("HLTB: " + err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = t("btnImportUrl");
  }
});

$("btnNewHltb")?.addEventListener("click", async () => {
  const name = $("newNombre").value.trim();
  if (!name) return showToast(t("lblGameNameReq"));
  const btn = $("btnNewHltb");
  btn.disabled = true;
  btn.textContent = "...";
  try {
    const h = await lookupHltbDirect(name);
    const hrs = Math.round(h.mainHrs || 0);
    if (hrs > 0) $("newDuracion").value = hrs;
    showToast(`HLTB: ${hrs}h`);
  } catch (err) {
    showToast("HLTB: " + err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = "⚡ HLTB";
  }
});

$("btnPasteCover")?.addEventListener("click", async () => {
  try {
    const text = (await navigator.clipboard.readText()).trim();
    if (!text) return showToast("Portapapeles vacío");
    $("editImagen").value = text;
    updateCoverPreview(text);
    showToast("URL ✓");
  } catch {
    $("editImagen").focus();
    showToast("Ctrl+V / Pegar");
  }
});

$("btnFindCover")?.addEventListener("click", async () => {
  const title = $("editNombre").value.trim() || $("modalGameTitle").textContent;
  const btn = $("btnFindCover");
  btn.disabled = true;
  btn.textContent = "...";
  const meta = await fetchGameMetadata(title);
  btn.disabled = false;
  btn.textContent = t("btnSearch");
  if (meta.imageUrl) {
    $("editImagen").value = meta.imageUrl;
    updateCoverPreview(meta.imageUrl);
  }
  if (meta.playtime > 0 && Number($("editDuracion").value) === 0) {
    $("editDuracion").value = meta.playtime;
    updatePctPreview();
  }
  if (meta.imageUrl || meta.playtime > 0) {
    showToast(meta.playtime > 0 ? `~${meta.playtime}h ✓` : "✓");
  } else {
    showToast("No se encontró portada automática");
  }
});

$("btnFetchMissingCovers")?.addEventListener("click", async () => {
  const missing = state.juegos.filter((g) => !g.imagenUrl);
  if (!missing.length) {
    showToast("✓ 100%");
    return;
  }
  const btn = $("btnFetchMissingCovers");
  const prog = $("coverProgress");
  btn.disabled = true;
  let found = 0;

  for (let i = 0; i < missing.length; i++) {
    const g = missing[i];
    prog.textContent = `${i + 1} / ${missing.length} (${found})...`;
    const url = await fetchGameCover(g.nombre);
    if (url) {
      g.imagenUrl = url;
      found++;
      saveLocalCache();
      if (state.config.apiUrl) {
        apiRequest("updateGame", { id: g.id, row: g.row, imagenUrl: url }).catch(() => {});
      }
    }
    await new Promise((r) => setTimeout(r, 150));
  }

  btn.disabled = false;
  prog.textContent = `✓ ${found}`;
  renderAll();
  showToast(`+${found} ✓`);
});

$("editGameForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = $("editId").value;
  await persistGameUpdate(id, {
    nombre: $("editNombre").value.trim(),
    consola: $("editConsola").value.trim(),
    propietario: $("editPropietario").value,
    duracionHrs: Math.round(Number($("editDuracion").value) || 0),
    costo: Number($("editCosto").value) || 0,
    completadoPct: (Number($("editPct").value) || 0) / 100,
    planes: $("editPlanes").value,
    categoriaHumor: $("editCategoria") ? $("editCategoria").value : undefined,
    calificacion: Number($("editCalif").value) || 0,
    imagenUrl: $("editImagen").value.trim(),
  });
  $("gameModal").classList.add("hidden");
});

$("btnFlipAllCards")?.addEventListener("click", () => {
  const cards = [...document.querySelectorAll("#libraryGrid .nfc-card")];
  if (!cards.length) return;
  const anyUnflipped = cards.some((c) => !c.classList.contains("is-flipped"));
  cards.forEach((c, idx) => {
    setTimeout(() => triggerCoinFlip(c, anyUnflipped), idx * 35);
  });
});

$("btnToggleNfcView")?.addEventListener("click", () => {
  state.nfcView = !state.nfcView;
  $("btnToggleNfcView").textContent = state.nfcView ? t("compactViewBtn") : t("nfcViewBtn");
  if ($("btnFlipAllCards")) $("btnFlipAllCards").classList.toggle("hidden", !state.nfcView);
  renderMood();
  renderLibrary();
});

$("btnCopyNfcUrl")?.addEventListener("click", async () => {
  const id = $("editId").value;
  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  const nfcUrl = `${baseUrl}?id=${encodeURIComponent(id)}`;
  try {
    await navigator.clipboard.writeText(nfcUrl);
    showToast(`NFC URL: ?id=${id}`);
  } catch {
    showToast(nfcUrl);
  }
});

$("chkHideWelcome")?.addEventListener("change", (e) => {
  try {
    localStorage.setItem(STORAGE_KEY_WELCOME, e.target.checked ? "1" : "0");
  } catch {}
});

$("btnWelcomeGoSettings")?.addEventListener("click", () => {
  $("welcomeModal")?.classList.add("hidden");
  document.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
  document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
  document.querySelector('.tab[data-tab="settings"]')?.classList.add("active");
  $("tab-settings")?.classList.add("active");
});

$("btnOpenAddConsole")?.addEventListener("click", () => openConsoleModal(""));

$("consoleForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const editId = $("consoleEditId").value.trim();
  const payload = {
    nombre: $("consoleNombre").value.trim(),
    marca: $("consoleMarca").value.trim(),
    perteneceA: $("consoleOwner").value,
    estatus: $("consoleStatus").value,
    costo: Number($("consoleCosto").value) || 0,
  };

  if (editId) {
    const idx = state.consolas.findIndex((x) => x.id === editId);
    if (idx !== -1) {
      const updated = { ...state.consolas[idx], ...payload };
      state.consolas[idx] = updated;
      saveLocalCache();
      renderAll();
      if (state.config.apiUrl) {
        apiRequest("updateConsole", updated)
          .then((r) => {
            if (r.consola) { state.consolas[idx] = r.consola; saveLocalCache(); renderAll(); }
            showToast(`Sheets: ${updated.nombre}`);
          })
          .catch((err) => showToast(`Local (${err.message})`));
      } else {
        showToast(`${updated.nombre} ✓`);
      }
    }
  } else {
    const localItem = {
      id: `C-${String(state.consolas.length + 1).padStart(2, "0")}`,
      row: state.consolas.length + 2,
      ...payload,
    };
    if (state.config.apiUrl) {
      try {
        const res = await apiRequest("addConsole", payload);
        state.consolas.push(res.consola || localItem);
        saveLocalCache();
        renderAll();
        showToast(`Sheets: ${payload.nombre}`);
      } catch (err) {
        state.consolas.push(localItem);
        saveLocalCache();
        renderAll();
        showToast(`Local (${err.message})`);
      }
    } else {
      state.consolas.push(localItem);
      saveLocalCache();
      renderAll();
      showToast(`${localItem.nombre} ✓`);
    }
  }
  $("consoleModal").classList.add("hidden");
});

$("btnOpenAddGame")?.addEventListener("click", () => $("addGameModal")?.classList.remove("hidden"));
$("addGameForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  await createNewGame({
    nombre: $("newNombre").value.trim(),
    consola: $("newConsola").value,
    propietario: $("newPropietario").value,
    duracionHrs: Math.round(Number($("newDuracion").value) || 0),
    costo: Number($("newCosto").value) || 0,
    planes: $("newPlanes").value,
    completadoPct: (Number($("newPct").value) || 0) / 100,
  });
  e.target.reset();
  $("addGameModal")?.classList.add("hidden");
});

$("btnOpenAddWish")?.addEventListener("click", () => $("addWishModal")?.classList.remove("hidden"));
$("addWishForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const item = {
    id: `W-${String(state.wishlist.length + 1).padStart(3, "0")}`,
    nombre: $("wishNombre").value.trim(),
    consola: $("wishConsola").value,
    prioridad: $("wishPrioridad").value,
    precioEstimado: Number($("wishPrecio").value) || 0,
    estatusCompra: "Pendiente",
  };
  state.wishlist.push(item);
  saveLocalCache();
  renderWishlist();
  if ($("wishlistCount")) $("wishlistCount").textContent = state.wishlist.length;
  e.target.reset();
  $("addWishModal")?.classList.add("hidden");
  if (state.config.apiUrl) {
    apiRequest("addWishlist", item).then(() => showToast(`Sheets: ${item.nombre}`)).catch(() => {});
  } else {
    showToast(`${item.nombre} ✓`);
  }
});

$("settingsForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  state.config.apiUrl = $("apiUrlInput").value.trim();
  state.config.apiToken = $("apiTokenInput").value.trim();
  saveConfig();
  await loadInitialData();
  if (state.isLive) showToast(t("modeLive"));
});

$("btnTestConn")?.addEventListener("click", async () => {
  state.config.apiUrl = $("apiUrlInput").value.trim();
  state.config.apiToken = $("apiTokenInput").value.trim();
  try {
    const res = await apiRequest("ping");
    showToast(res.message || "OK ✓");
  } catch (err) {
    showToast("Error: " + err.message);
  }
});

$("btnSyncNow")?.addEventListener("click", async () => {
  if (!state.config.apiUrl) {
    document.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    document.querySelector('.tab[data-tab="settings"]')?.classList.add("active");
    $("tab-settings")?.classList.add("active");
    showToast(t("welcomeGoSettings"));
    return;
  }
  const btn = $("btnSyncNow");
  if (btn) btn.disabled = true;
  try {
    await loadInitialData();
    if (state.isLive) showToast(`${t("modeLive")} ✓`);
  } finally {
    if (btn) btn.disabled = false;
  }
});

$("btnDisconnect")?.addEventListener("click", () => {
  state.config.apiUrl = "";
  state.config.apiToken = "";
  state.isLive = false;
  saveConfig();
  if ($("apiUrlInput")) $("apiUrlInput").value = "";
  if ($("apiTokenInput")) $("apiTokenInput").value = "";
  showToast(t("modeLocal"));
});

$("btnResetLocal")?.addEventListener("click", async () => {
  try {
    localStorage.removeItem(STORAGE_KEY_DATA);
  } catch {}
  await loadInitialData();
  showToast("✓");
});

$("btnExportCsv")?.addEventListener("click", exportCsv);

// Efecto 3D holográfico tipo carta Pokémon en tarjetas NFC
document.addEventListener("pointermove", (e) => {
  const card = e.target.closest(".nfc-card");
  if (!card) return;
  if (e.pointerType && e.pointerType !== "mouse" && !card.closest("#liveCardMount")) return;
  const rect = card.getBoundingClientRect();
  const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
  const rx = (0.5 - y) * 22;
  const ry = (x - 0.5) * 22;
  card.classList.add("is-tilting");
  card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
  card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
  card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
  card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
  card.style.setProperty("--holo", "1");
});

function resetCardTilt(card) {
  if (!card) return;
  card.classList.remove("is-tilting");
  card.style.setProperty("--rx", "0deg");
  card.style.setProperty("--ry", "0deg");
  card.style.setProperty("--holo", "0");
}

document.addEventListener("pointerout", (e) => {
  const card = e.target.closest(".nfc-card");
  if (!card || card.contains(e.relatedTarget)) return;
  resetCardTilt(card);
});

document.addEventListener("pointerup", (e) => {
  if (e.pointerType && e.pointerType !== "mouse") {
    resetCardTilt(e.target.closest(".nfc-card"));
  }
});

// ---------- Plataformas / tiendas ----------
const PLATFORMS = [
  { key: "pc", label: "🖥️ Steam", url: "https://store.steampowered.com/", search: "https://store.steampowered.com/search/?term=" },
  { key: "xbox", label: "🟩 Xbox Play", url: "https://www.xbox.com/play", search: "https://www.xbox.com/search?q=" },
  { key: "nintendo", label: "🔴 Nintendo eShop", url: "https://www.nintendo.com/store/", search: "https://www.nintendo.com/search/#q=" },
  { key: "playstation", label: "🔵 PlayStation Store", url: "https://store.playstation.com/", search: "https://store.playstation.com/search/" },
];

function platformKeyFor(name) {
  const c = (name || "").toLowerCase();
  if (/xbox|game ?pass|series/.test(c)) return "xbox";
  if (/switch|nintendo|2ds|3ds|wii|ds\b/.test(c)) return "nintendo";
  if (/playstation|\bps\d?\b|psn|ps vita/.test(c)) return "playstation";
  if (/pc|steam|epic|gog|windows/.test(c)) return "pc";
  return "";
}

function platformFor(name) {
  const k = platformKeyFor(name);
  return PLATFORMS.find((p) => p.key === k) || null;
}

function renderPlatformLinks() {
  const el = $("platformLinks");
  if (!el) return;
  el.innerHTML = `<div class="muted" style="margin-bottom:6px">${t("platformsTitle")}</div>` +
    `<div class="platform-chips">` +
    PLATFORMS.map((p) => `<a class="btn btn-ghost btn-sm" href="${p.url}" target="_blank" rel="noopener noreferrer">${p.label}</a>`).join("") +
    `</div>`;
}

$("btnOpenStore")?.addEventListener("click", () => {
  const name = $("editNombre").value.trim();
  const plat = platformFor($("editConsola").value);
  const url = plat
    ? plat.search + encodeURIComponent(name)
    : `https://www.google.com/search?q=${encodeURIComponent(name + " videojuego comprar")}`;
  window.open(url, "_blank", "noopener");
});

// ---------- QR / enlace de configuración ----------
function buildConfigLink() {
  if (!state.config.apiUrl) return "";
  const base = `${window.location.origin}${window.location.pathname}`;
  const params = new URLSearchParams();
  params.set("api", state.config.apiUrl);
  if ($("qrIncludeToken")?.checked && state.config.apiToken) params.set("token", state.config.apiToken);
  return `${base}?${params.toString()}`;
}

function updateQr() {
  const box = $("qrCanvas");
  if (!box) return;
  const link = buildConfigLink();
  const hint = $("qrHint");
  if (!link) {
    box.innerHTML = "";
    if (hint) hint.textContent = t("qrNoConn");
    return;
  }
  if (hint) hint.textContent = t("qrHintOk");
  try {
    const qr = qrcode(0, "M");
    qr.addData(link);
    qr.make();
    box.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 3, scalable: true });
  } catch (err) {
    box.innerHTML = "";
    if (hint) hint.textContent = "QR: " + err.message;
  }
}

$("qrIncludeToken")?.addEventListener("change", updateQr);

$("btnCopyLink")?.addEventListener("click", async () => {
  const link = buildConfigLink();
  if (!link) return showToast(t("qrNoConn"));
  try {
    await navigator.clipboard.writeText(link);
    showToast(t("linkCopied"));
  } catch {
    window.prompt("Link:", link);
  }
});

$("btnShareLink")?.addEventListener("click", async () => {
  const link = buildConfigLink();
  if (!link) return showToast(t("qrNoConn"));
  if (navigator.share) {
    try { await navigator.share({ title: "GameDeck Hub", url: link }); } catch {}
  } else {
    try {
      await navigator.clipboard.writeText(link);
      showToast(t("linkCopied"));
    } catch {
      window.prompt("Link:", link);
    }
  }
});

// ---------- Copiar código de Apps Script ----------
let gsCodeCache = "";

async function loadGsCode() {
  if (gsCodeCache) return gsCodeCache;
  const urls = [
    "apps-script/Code.gs",
    "https://raw.githubusercontent.com/christopherorea/gamedeck-app/main/apps-script/Code.gs",
  ];
  for (const u of urls) {
    try {
      const r = await fetch(u, { cache: "no-cache" });
      if (r.ok) {
        gsCodeCache = await r.text();
        return gsCodeCache;
      }
    } catch {}
  }
  throw new Error("No se pudo descargar el código");
}

async function updateCodeInfo() {
  const el = $("codeInfo");
  if (!el) return;
  try {
    const code = await loadGsCode();
    const bytes = new TextEncoder().encode(code);
    let hash = "";
    if (window.crypto?.subtle) {
      const d = await crypto.subtle.digest("SHA-256", bytes);
      hash = [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 16) + "…";
    }
    el.textContent = t("codeInfoTpl").replace("{kb}", (bytes.length / 1024).toFixed(1)).replace("{hash}", hash || "n/a");
  } catch {
    el.textContent = "";
  }
}

$("btnCopyCode")?.addEventListener("click", async () => {
  try {
    const code = await loadGsCode();
    await navigator.clipboard.writeText(code);
    showToast(t("codeCopied"));
  } catch {
    showToast(t("codeCopyFail"));
  }
});

// ---------- Solicitar tarjetas físicas NFC ----------
let orderSingleGameId = "";

function getFilteredLibraryGames() {
  const q = ($("searchInput")?.value || "").trim().toLowerCase();
  const player = $("filterPlayer")?.value || "ALL";
  const cons = $("filterConsole")?.value || "ALL";
  const status = $("filterStatus")?.value || "ALL";
  const plan = $("filterPlan")?.value || "ALL";
  return state.juegos.filter((g) => {
    if (q && !g.nombre.toLowerCase().includes(q) && !g.id.toLowerCase().includes(q)) return false;
    if (player !== "ALL" && g.propietario !== player) return false;
    if (cons !== "ALL" && g.consola !== cons) return false;
    if (status !== "ALL" && g.estatus !== status) return false;
    if (plan !== "ALL" && (g.planes || "-") !== plan) return false;
    return true;
  });
}

function getOrderGamesList() {
  const scope = $("orderScope")?.value || "ALL";
  if (scope === "SINGLE" && orderSingleGameId) {
    const g = state.juegos.find((x) => x.id === orderSingleGameId);
    return g ? [g] : [];
  }
  if (scope === "FILTERED") return getFilteredLibraryGames();
  return state.juegos;
}

function buildOrderSummaryText() {
  const list = getOrderGamesList();
  if (!list.length) return t("orderNoGames");
  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  const notes = ($("orderNotes")?.value || "").trim();
  const lines = [
    `GameDeck Hub · ${list.length} ${t("gamesLabel")} (NTAG215)`,
    notes ? `${t("orderNotesLabel")}: ${notes}` : "",
    "",
    ...list.slice(0, 250).map((g) => `- ${g.id} | ${g.nombre} (${g.consola}) -> ${baseUrl}?id=${g.id}`),
  ].filter((x, idx) => idx !== 1 || x !== "");
  return lines.join("\n");
}

function updateOrderPreview() {
  const box = $("orderSummaryBox");
  if (box) box.value = buildOrderSummaryText();
  const submitBtn = $("btnSubmitOrder");
  if (submitBtn) {
    submitBtn.textContent = ORDER_CONFIG.formUrl ? t("orderSubmitFormBtn") : t("orderSubmitBtn");
  }
}

function openOrderModal(singleId = "") {
  orderSingleGameId = singleId || "";
  const scopeEl = $("orderScope");
  if (scopeEl) {
    const singleOpt = scopeEl.querySelector('option[value="SINGLE"]');
    if (singleOpt) singleOpt.disabled = !orderSingleGameId;
    scopeEl.value = orderSingleGameId ? "SINGLE" : "ALL";
  }
  updateOrderPreview();
  $("orderModal")?.classList.remove("hidden");
}

$("btnOrderDeck")?.addEventListener("click", () => {
  window.open("landing.html", "_blank", "noopener");
});
$("btnOrderSingleCard")?.addEventListener("click", () => {
  window.open("landing.html", "_blank", "noopener");
});
$("orderScope")?.addEventListener("change", updateOrderPreview);
$("orderNotes")?.addEventListener("input", updateOrderPreview);

$("btnCopyOrderSummary")?.addEventListener("click", async () => {
  const txt = buildOrderSummaryText();
  try {
    await navigator.clipboard.writeText(txt);
    showToast(t("orderCopied"));
  } catch {
    $("orderSummaryBox")?.select();
    showToast(t("orderCopied"));
  }
});

$("orderForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const txt = buildOrderSummaryText();
  try { await navigator.clipboard.writeText(txt); } catch {}
  if (ORDER_CONFIG.formUrl) {
    showToast(t("orderFormToast"));
    window.open(ORDER_CONFIG.formUrl, "_blank", "noopener");
    return;
  }
  const mailto = `mailto:${encodeURIComponent(ORDER_CONFIG.email || "")}?subject=${encodeURIComponent(t("orderMailSubject"))}&body=${encodeURIComponent(txt)}`;
  window.location.href = mailto;
});

$("langSelect")?.addEventListener("change", (e) => {
  state.lang = e.target.value;
  try {
    localStorage.setItem(STORAGE_KEY_LANG, state.lang);
  } catch {}
  applyTranslations();
  renderAll();
  updateCodeInfo();
});

applyTranslations();
loadInitialData();
updateCodeInfo();
