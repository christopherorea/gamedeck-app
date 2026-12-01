const STORAGE_KEY_DATA = "gamedeck_local_data_v3";
const STORAGE_KEY_CFG = "gamedeck_api_cfg_v1";
const STORAGE_KEY_WELCOME = "gamedeck_hide_welcome_v1";
const STORAGE_KEY_LANG = "gamedeck_lang_v1";

const I18N = {
  es: {
    subtitle: "Backlog Phygital & Sync con Google Sheets",
    modeLocal: "Modo Local",
    modeLive: "En Vivo · Google Sheets",
    modeCfg: "Sheets configurado",
    helpBtn: "❓ Ayuda",
    syncBtn: "↻ Sincronizar",
    newGameBtn: "+ Nuevo Juego",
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
    resetBtn: "↺ Limpiar",
    filtersBtn: "🎛️ Filtros",
    sortOrderDirDesc: "↓ Mayor",
    sortOrderDirAsc: "↑ Menor",
    kpiTotalGames: "Total Juegos",
    kpiActivePending: "pendientes activos",
    kpiBacklogReal: "Backlog Real (sin Ignorar)",
    kpiInvTotal: "Inversión Total",
    kpiInvFilter: "Inversión en Juegos (filtro)",
    byConsoleTitle: "Por Consola (Pendientes e Inversión)",
    byPlayerTitle: "Por Jugador (Horas Pendientes)",
    focusTitleDefault: 'Prioridad: "Finalizar base"',
    moodTitle: 'Selector "Cero Culpa" · ¿Qué se te antoja hoy?',
    moodDesc: "Elige tu género, jugador y tiempo disponible. Si no te decides, gira la ruleta.",
    moodSurprise: "🎲 ¡Sorpréndeme!",
    searchPlaceholder: "Buscar por nombre o ID (ej. J-066, Zelda...)",
    nfcViewBtn: "🪪 Vista Tarjeta NFC",
    compactViewBtn: "📋 Vista Compacta",
    flipAllBtn: "🪙 Voltear",
    addWishBtn: "+ Agregar a WishList",
    consolesTitle: "Consolas, PC y Cuentas",
    addConsoleBtn: "+ Agregar Consola / Cuenta",
    settingsTitle: 'Conexión en Vivo con Google Sheets ("Mis Juegos")',
    welcomeTitle: "Bienvenido a GameDeck Hub",
    welcomeSub: "Tu backlog phygital 100% stateless conectado a Google Sheets",
    welcomeStep1Title: "Conecta tu Google Sheet",
    welcomeStep1Body: "Abre tu hoja con pestañas Juegos, Consolas y WishList, pega apps-script/Code.gs en Extensiones → Apps Script y despliégalo como Aplicación web.",
    welcomeStep2Title: "Protege y vincula en 1 clic",
    welcomeStep2Body: "Opcional: pon una clave en API_TOKEN dentro de Code.gs. Pega tu URL y token en Conexión (o abre ?api=TU_URL&token=TU_CLAVE).",
    welcomeStep3Title: "Úsalo en móvil y tarjetas NFC",
    welcomeStep3Body: "Instálalo desde Safari/Chrome (Agregar a pantalla de inicio) y graba ?id=J-001 en tus chips NTAG215 para abrir cualquier juego al instante.",
    welcomeHideLabel: "No volver a mostrar automáticamente al inicio",
    welcomeGoSettings: "⚙️ Configurar Google Sheets",
    welcomeExplore: "🚀 Empezar a usar",
    prevPage: "← Anterior",
    nextPage: "Siguiente →",
    pageLabel: "Página",
    ofLabel: "de",
    gamesLabel: "juegos",
    editBtn: "Editar",
    finishBtn: "✓ Terminar",
    buyWishBtn: "Comprado → Biblioteca",
    deleteBtn: "🗑️ Eliminar",
  },
  en: {
    subtitle: "Phygital Backlog & Google Sheets Sync",
    modeLocal: "Local Mode",
    modeLive: "Live · Google Sheets",
    modeCfg: "Sheets configured",
    helpBtn: "❓ Help",
    syncBtn: "↻ Sync",
    newGameBtn: "+ New Game",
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
    resetBtn: "↺ Reset",
    filtersBtn: "🎛️ Filters",
    sortOrderDirDesc: "↓ High-Low",
    sortOrderDirAsc: "↑ Low-High",
    kpiTotalGames: "Total Games",
    kpiActivePending: "active pending",
    kpiBacklogReal: "Active Backlog",
    kpiInvTotal: "Total Investment",
    kpiInvFilter: "Games Spend (filtered)",
    byConsoleTitle: "By Console (Pending & Spend)",
    byPlayerTitle: "By Player (Pending Hours)",
    focusTitleDefault: 'Priority: "Finish Base"',
    moodTitle: '"Zero Guilt" Picker · What are you in the mood for?',
    moodDesc: "Pick your genre, player, and available time. Can't decide? Spin the wheel.",
    moodSurprise: "🎲 Surprise me!",
    searchPlaceholder: "Search by name or ID (e.g. J-066, Zelda...)",
    nfcViewBtn: "🪪 NFC Card View",
    compactViewBtn: "📋 Compact View",
    flipAllBtn: "🪙 Flip All",
    addWishBtn: "+ Add to WishList",
    consolesTitle: "Consoles, PC & Accounts",
    addConsoleBtn: "+ Add Console / Account",
    settingsTitle: 'Live Google Sheets Connection ("Mis Juegos")',
    welcomeTitle: "Welcome to GameDeck Hub",
    welcomeSub: "Your 100% stateless phygital backlog powered by Google Sheets",
    welcomeStep1Title: "Connect your Google Sheet",
    welcomeStep1Body: "Open your Sheet with Juegos, Consolas, and WishList tabs, paste apps-script/Code.gs in Extensions → Apps Script, and deploy as Web App.",
    welcomeStep2Title: "Secure & link in 1 click",
    welcomeStep2Body: "Optional: set API_TOKEN in Code.gs. Paste your URL & token in Connection (or open ?api=YOUR_URL&token=YOUR_TOKEN).",
    welcomeStep3Title: "Use on mobile & NFC cards",
    welcomeStep3Body: "Install via Safari/Chrome (Add to Home Screen) and write ?id=J-001 to your NTAG215 tags to launch any game instantly.",
    welcomeHideLabel: "Don't show automatically on startup",
    welcomeGoSettings: "⚙️ Setup Google Sheets",
    welcomeExplore: "🚀 Start using",
    prevPage: "← Prev",
    nextPage: "Next →",
    pageLabel: "Page",
    ofLabel: "of",
    gamesLabel: "games",
    editBtn: "Edit",
    finishBtn: "✓ Finish",
    buyWishBtn: "Bought → Library",
    deleteBtn: "🗑️ Delete",
  },
  pt: {
    subtitle: "Backlog Phygital & Sync com Google Sheets",
    modeLocal: "Modo Local",
    modeLive: "Ao Vivo · Google Sheets",
    modeCfg: "Sheets configurado",
    helpBtn: "❓ Ajuda",
    syncBtn: "↻ Sincronizar",
    newGameBtn: "+ Novo Jogo",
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
    resetBtn: "↺ Limpar",
    filtersBtn: "🎛️ Filtros",
    sortOrderDirDesc: "↓ Maior",
    sortOrderDirAsc: "↑ Menor",
    kpiTotalGames: "Total de Jogos",
    kpiActivePending: "pendentes ativos",
    kpiBacklogReal: "Backlog Ativo",
    kpiInvTotal: "Investimento Total",
    kpiInvFilter: "Gasto em Jogos (filtro)",
    byConsoleTitle: "Por Console (Pendentes e Gasto)",
    byPlayerTitle: "Por Jogador (Horas Pendentes)",
    focusTitleDefault: 'Prioridade: "Finalizar base"',
    moodTitle: 'Seletor "Zero Culpa" · O que jogar hoje?',
    moodDesc: "Escolha o gênero, jogador e tempo disponível. Se estiver em dúvida, gire a roleta.",
    moodSurprise: "🎲 Surpreenda-me!",
    searchPlaceholder: "Buscar por nome ou ID (ex. J-066, Zelda...)",
    nfcViewBtn: "🪪 Visão Cartão NFC",
    compactViewBtn: "📋 Visão Compacta",
    flipAllBtn: "🪙 Virar",
    addWishBtn: "+ Adicionar à WishList",
    consolesTitle: "Consoles, PC e Contas",
    addConsoleBtn: "+ Adicionar Console / Conta",
    settingsTitle: 'Conexão ao Vivo com Google Sheets ("Mis Juegos")',
    welcomeTitle: "Bem-vindo ao GameDeck Hub",
    welcomeSub: "Seu backlog phygital 100% stateless conectado ao Google Sheets",
    welcomeStep1Title: "Conecte seu Google Sheet",
    welcomeStep1Body: "Abra sua planilha com as abas Juegos, Consolas e WishList, cole apps-script/Code.gs em Extensões → Apps Script e implante como App da Web.",
    welcomeStep2Title: "Proteja e conecte em 1 clique",
    welcomeStep2Body: "Opcional: defina API_TOKEN no Code.gs. Cole sua URL e token em Conexão (ou abra ?api=SUA_URL&token=SEU_TOKEN).",
    welcomeStep3Title: "Use no celular e cartões NFC",
    welcomeStep3Body: "Instale pelo Safari/Chrome (Adicionar à tela inicial) e grave ?id=J-001 nas suas tags NTAG215 para abrir qualquer jogo na hora.",
    welcomeHideLabel: "Não mostrar automaticamente ao iniciar",
    welcomeGoSettings: "⚙️ Configurar Google Sheets",
    welcomeExplore: "🚀 Começar a usar",
    prevPage: "← Anterior",
    nextPage: "Próxima →",
    pageLabel: "Página",
    ofLabel: "de",
    gamesLabel: "jogos",
    editBtn: "Editar",
    finishBtn: "✓ Concluir",
    buyWishBtn: "Comprado → Biblioteca",
    deleteBtn: "🗑️ Excluir",
  },
};

function getLang() {
  const saved = localStorage.getItem(STORAGE_KEY_LANG);
  if (saved && I18N[saved]) return saved;
  const nav = (navigator.language || "es").slice(0, 2).toLowerCase();
  return I18N[nav] ? nav : "es";
}

function t(key) {
  const lang = state.lang || "es";
  return (I18N[lang] && I18N[lang][key]) || I18N.es[key] || key;
}

function applyTranslations() {
  document.documentElement.lang = state.lang || "es";
  if ($("langSelect")) $("langSelect").value = state.lang || "es";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  });
  if ($("searchInput")) $("searchInput").placeholder = t("searchPlaceholder");
  const sub = document.querySelector(".subtitle");
  if (sub) sub.textContent = t("subtitle");
  if ($("btnToggleNfcView")) {
    $("btnToggleNfcView").textContent = state.nfcView ? t("compactViewBtn") : t("nfcViewBtn");
  }
  if ($("btnDashReset")) $("btnDashReset").textContent = t("resetBtn");
  if ($("btnPickRandom")) $("btnPickRandom").textContent = t("moodSurprise");
  if ($("btnOpenAddWish")) $("btnOpenAddWish").textContent = t("addWishBtn");
  if ($("btnOpenAddConsole")) $("btnOpenAddConsole").textContent = t("addConsoleBtn");
  if ($("btnFlipAllCards")) $("btnFlipAllCards").textContent = t("flipAllBtn");
  if ($("btnDashSortDir")) $("btnDashSortDir").textContent = $("dashSortDir")?.value === "asc" ? t("sortOrderDirAsc") : t("sortOrderDirDesc");
  if ($("btnLibSortDir")) $("btnLibSortDir").textContent = $("sortDir")?.value === "asc" ? t("sortOrderDirAsc") : t("sortOrderDirDesc");
  const moodH2 = document.querySelector("#tab-mood .mood-box h2");
  if (moodH2) moodH2.textContent = t("moodTitle");
  const moodP = document.querySelector("#tab-mood .mood-box p");
  if (moodP) moodP.textContent = t("moodDesc");
  const consH2 = document.querySelector("#tab-consolas h2");
  if (consH2) consH2.textContent = t("consolesTitle");
  const setH2 = document.querySelector("#tab-settings h2");
  if (setH2) setH2.textContent = t("settingsTitle");
  const wH2 = document.querySelector("#welcomeModal h2");
  if (wH2) wH2.textContent = t("welcomeTitle");
  const wSub = document.querySelector("#welcomeModal .modal-header p");
  if (wSub) wSub.textContent = t("welcomeSub");
  const steps = document.querySelectorAll("#welcomeModal .welcome-step");
  if (steps.length === 3) {
    steps[0].querySelector("strong").textContent = t("welcomeStep1Title");
    steps[0].querySelector("p").textContent = t("welcomeStep1Body");
    steps[1].querySelector("strong").textContent = t("welcomeStep2Title");
    steps[1].querySelector("p").textContent = t("welcomeStep2Body");
    steps[2].querySelector("strong").textContent = t("welcomeStep3Title");
    steps[2].querySelector("p").textContent = t("welcomeStep3Body");
  }
  const wChk = $("chkHideWelcome")?.parentElement;
  if (wChk && wChk.lastChild) wChk.lastChild.textContent = " " + t("welcomeHideLabel");
  if ($("btnWelcomeGoSettings")) $("btnWelcomeGoSettings").textContent = t("welcomeGoSettings");
  if ($("btnWelcomeExplore")) $("btnWelcomeExplore").textContent = t("welcomeExplore");
  updateSyncBadge();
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

const $ = (id) => document.getElementById(id);

function showToast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), 3200);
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
  // Permitir configurar por URL: ?api=https://script.google.com/.../exec
  const params = new URLSearchParams(window.location.search);
  const urlApi = params.get("api");
  const urlToken = params.get("token");
  if (urlApi) {
    state.config.apiUrl = urlApi.trim();
    if (urlToken !== null) state.config.apiToken = urlToken.trim();
    localStorage.setItem(STORAGE_KEY_CFG, JSON.stringify(state.config));
  }
  $("apiUrlInput").value = state.config.apiUrl || "";
  $("apiTokenInput").value = state.config.apiToken || "";
  updateSyncBadge();
}

function saveConfig() {
  localStorage.setItem(STORAGE_KEY_CFG, JSON.stringify(state.config));
  updateSyncBadge();
}

function updateSyncBadge() {
  const badge = $("syncBadge");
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
  if (/hollow knight|silksong|metroid dread|castlevania: symphony|afterimage|donkey kong|kirby and the forgotten|sonic|rayman|klonoa|meat boy|yooka|rogue legacy|splosion|runner|woodle|insanely twisted/.test(n)) return "Plataformas / Metroidvania";
  if (/halo|doom|titanfall|wolfenstein|deep rock|helldivers|battlefront|squadrons|splatoon|metroid prime|space marine|cuphead|risk of rain|gungeon|vampire survivors|ikaruga|radiant silvergun|ace combat|panzer dragoon|crimson dragon|space invaders|daemon x|orcs must die|star fox|starlink|chorus|robonauts|inferno/.test(n)) return "Shooter / Arcade";
  if (/animal crossing|tomodachi|overcooked|party animals|just dance|viva piñata|puyo|pikmin|rabbids|graveyard|pokopia|ludo|talisman|game of life|rhythm heaven|suicide guy|gardens between|not not|scribblenauts|thrillville|outpost|band of bugs|ilomilo|the maw/.test(n)) return "Party / Casual / Sim";
  if (/zelda|assassin|batman|hogwarts|crackdown|just cause|saints row|sea of thieves|hitman|okami|luigi|lego|tell me why|turnip|dave the diver|aer|recore|hydrophobia|port royale/.test(n)) return "Aventura / Mundo Abierto";
  return "Acción / Hack & Slash";
}

function saveLocalCache() {
  localStorage.setItem(
    STORAGE_KEY_DATA,
    JSON.stringify({
      juegos: state.juegos,
      consolas: state.consolas,
      wishlist: state.wishlist,
    })
  );
}

async function loadInitialData() {
  loadConfig();
  if (state.config.apiUrl) {
    try {
      const res = await apiRequest("getAll");
      state.juegos = res.data.juegos || [];
      // Si el Sheet aún no tiene Imagen_URL, usar portadas de seed.json como respaldo visual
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
  renderAll();
  checkUrlGameParam();
  maybeShowWelcome();
}

function maybeShowWelcome() {
  const hiddenPref = localStorage.getItem(STORAGE_KEY_WELCOME) === "1";
  if ($("chkHideWelcome")) $("chkHideWelcome").checked = hiddenPref;
  if (!hiddenPref && !state.config.apiUrl && state.juegos.length === 0) {
    $("welcomeModal")?.classList.remove("hidden");
  }
}

function renderAll() {
  populateConsoleSelects();
  renderDashboard();
  renderMood();
  renderLibrary();
  renderWishlist();
  renderConsoles();
  $("libraryCount").textContent = state.juegos.length;
  $("wishlistCount").textContent = state.wishlist.length;
  if ($("consolesCount")) $("consolesCount").textContent = state.consolas.length;
}

function populateConsoleSelects() {
  const fromGames = state.juegos.map((g) => g.consola).filter(Boolean);
  const fromConsoles = state.consolas.map((c) => c.marca).filter((m) => m && m !== "Otro");
  const consoles = [...new Set([...fromGames, ...fromConsoles, "PC"])].sort();
  for (const selId of ["dashConsole", "moodConsole", "filterConsole"]) {
    const sel = $(selId);
    if (!sel) continue;
    const prev = sel.value;
    sel.innerHTML = `<option value="ALL">Todas</option>` +
      consoles.map((c) => `<option value="${c}">${c}</option>`).join("");
    if (consoles.includes(prev)) sel.value = prev;
  }
  const newSel = $("newConsola");
  if (newSel) {
    const prevNew = newSel.value;
    newSel.innerHTML = consoles.map((c) => `<option value="${c}">${c}</option>`).join("");
    if (consoles.includes(prevNew)) newSel.value = prevNew;
  }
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
    if (fCat !== "ALL" && g.categoriaHumor !== fCat) return false;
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
  const consoleLabel = fConsoleStatus === "ACTIVE" ? "Consolas Activas" : (fConsoleStatus === "SOLD" ? "Consolas Vendidas" : "Consolas (Todas)");

  $("kpiGrid").innerHTML = `
    <div class="kpi-card">
      <div class="kpi-label">Total Juegos (${total})</div>
      <div class="kpi-value">${activePending.length} <span style="font-size:0.9rem;font-weight:500;color:var(--muted)">pendientes activos</span></div>
      <div class="kpi-sub">${done} terminados · ${ignoredPending.length} ignorados</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Backlog Real (sin Ignorar)</div>
      <div class="kpi-value">${pendingHrs.toFixed(1)} hrs</div>
      <div class="kpi-sub">Avance: ${pctGlobal.toFixed(1)}% · (+${ignoredHrs.toFixed(0)}h ignoradas)</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">${includeConsoles ? "Inversión Total" : "Inversión en Juegos (filtro)"}</div>
      <div class="kpi-value">$${(invJuegos + invConsolas).toLocaleString("es-MX")}</div>
      <div class="kpi-sub">${includeConsoles
        ? `Juegos: $${invJuegos.toLocaleString("es-MX")} · ${consoleLabel}: $${invConsolas.toLocaleString("es-MX")}`
        : `${total} juegos filtrados · (consolas excluidas por filtro)`}</div>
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
    const k = g.consola || "Otro";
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
          <span class="muted">${d.hrs.toFixed(1)} hrs activas · $${d.gasto.toLocaleString("es-MX")}</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${(d.hrs / maxHrs) * 100}%"></div>
        </div>
      </div>
    `).join("") || `<p class="muted">Sin datos para este filtro.</p>`;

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
          <strong>${name}</strong>
          <span class="muted">${d.hrs.toFixed(1)} hrs (${d.pending} activos)</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${(d.hrs / maxP) * 100}%"></div>
        </div>
      </div>
    `).join("") || `<p class="muted">Sin datos para este filtro.</p>`;

  // Focus list ("Finalizar base" por defecto, o según filtro activo)
  const isDefaultFocus = (fPlan === "ALL" || fPlan === "ACTIVE") && fStatus !== "Terminado";
  const focus = filteredGames.filter((g) => {
    if (fStatus === "Terminado") return g.estatus === "Terminado";
    if (g.estatus === "Terminado") return false;
    return isDefaultFocus ? g.planes === "Finalizar base" : true;
  });
  if ($("focusTitle")) {
    $("focusTitle").textContent = isDefaultFocus
      ? 'Prioridad: "Finalizar base"'
      : (fStatus === "Terminado" ? "Juegos Terminados (filtro)" : `Lista Pendiente (${fPlan === "ALL" ? "Todos" : fPlan})`);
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
  $("focusCount").textContent = `${focus.length} juegos`;
  const focusEl = $("focusList");
  focusEl.className = "priority-list";
  focusEl.innerHTML = focus.map((g) => {
    const pct = Math.round((g.completadoPct || 0) * 100);
    const done = g.estatus === "Terminado";
    const frameClass = getNfcFrameClass(g.consola);
    const safeLabel = (g.consola || "GD").slice(0, 6).replace(/'/g, "");
    const thumbHtml = g.imagenUrl
      ? `<img src="${g.imagenUrl}" alt="${g.nombre}" loading="lazy" onerror="this.outerHTML='<span>${safeLabel}</span>'" />`
      : `<span>${safeLabel}</span>`;
    const hrsLabel = done
      ? `${Math.round(g.duracionHrs || 0)}h total`
      : `${(g.restanteHrs || 0).toFixed(1)}h rest.`;
    return `
      <div class="priority-row" data-open-id="${g.id}">
        <div class="priority-thumb ${frameClass}" title="Tarjeta ${g.id}">
          <div class="priority-thumb-art">
            ${thumbHtml}
          </div>
        </div>
        <div class="priority-info">
          <div class="priority-top">
            <strong>${g.nombre}</strong>
            <span class="priority-pct ${done ? "done" : ""}">${pct}%</span>
          </div>
          <div class="priority-sub">
            <span>${g.id} · ${g.consola} · ${g.propietario}</span>
            <span>${hrsLabel}</span>
          </div>
          <div class="progress-track" style="height:6px">
            <div class="progress-fill ${done ? "done" : ""}" style="width:${pct}%"></div>
          </div>
        </div>
      </div>
    `;
  }).join("") || `<p class="muted">No hay juegos para este filtro.</p>`;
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
    if (cat !== "ALL" && g.categoriaHumor !== cat) return false;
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
    `<div class="card"><p class="muted">No hay juegos que coincidan con ese filtro. Prueba ampliar tu búsqueda.</p></div>`;
}

function pickRandomMood() {
  const list = getMoodFiltered();
  const box = $("moodSpotlight");
  if (!list.length) {
    box.classList.add("hidden");
    showToast("No hay juegos disponibles con esos filtros");
    return;
  }
  const pick = list[Math.floor(Math.random() * list.length)];
  box.classList.remove("hidden");
  box.innerHTML = `
    <div>
      <span class="badge badge-id">🎲 Recomendado para hoy · ${pick.id}</span>
      <h2 style="margin:8px 0 4px">${pick.nombre}</h2>
      <p class="muted">${pick.consola} · ${pick.propietario} · ${pick.categoriaHumor} · ${(pick.restanteHrs || 0).toFixed(1)}h restantes</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-primary" data-open-id="${pick.id}">Actualizar avance</button>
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
  grid.innerHTML = (state.nfcView ? pageItems.map(renderNfcCard) : pageItems.map(renderGameCard)).join("") ||
    `<div class="card"><p class="muted">Sin resultados.</p></div>`;

  renderPagination(totalItems, totalPages);
}

function renderPagination(totalItems, totalPages) {
  const el = $("libraryPagination");
  if (!el) return;
  if (totalItems <= state.pageSize) {
    el.innerHTML = totalItems ? `<span class="pagination-info">${totalItems} juegos</span>` : "";
    return;
  }
  el.innerHTML = `
    <button class="btn btn-ghost btn-sm" data-page="${state.page - 1}" ${state.page <= 1 ? "disabled" : ""}>${t("prevPage")}</button>
    <span class="pagination-info">${t("pageLabel")} <strong>${state.page}</strong> ${t("ofLabel")} <strong>${totalPages}</strong> (${totalItems} ${t("gamesLabel")})</span>
    <button class="btn btn-ghost btn-sm" data-page="${state.page + 1}" ${state.page >= totalPages ? "disabled" : ""}>${t("nextPage")}</button>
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
  const safeName = (g.nombre || "Sin título").replace(/'/g, "");
  const artHtml = g.imagenUrl
    ? `<img src="${g.imagenUrl}" alt="${g.nombre}" loading="lazy" onload="if(this.naturalHeight>this.naturalWidth)this.classList.add('portrait')" onerror="this.outerHTML='<div class=\\'nfc-art-placeholder\\'>${safeName}</div>'" />`
    : `<div class="nfc-art-placeholder">${g.nombre || "Sin título"}</div>`;

  const frontActionAttr = isPreview
    ? `data-flip-card="1" title="Clic para lanzar/girar carta en 3D"`
    : `data-open-id="${g.id}" title="Clic para girar y abrir editor"`;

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
              <span class="nfc-sub-owner">${g.propietario} · ${done ? "✓ 100%" : pct + "%"}</span>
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

        <div class="nfc-face nfc-face-back" data-flip-card="1" title="Clic para girar de vuelta al frente">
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
  const stars = g.calificacion ? "★".repeat(Math.round(g.calificacion)) : "Sin calif.";
  const coverClass = getCoverClass(g.consola);
  const fallbackHtml = `<div class="game-cover-fallback ${coverClass}"><span>${g.consola || "Game"}</span></div>`;
  const coverHtml = g.imagenUrl
    ? `<img src="${g.imagenUrl}" alt="${g.nombre}" loading="lazy" onerror="this.outerHTML='<div class=\\'game-cover-fallback ${coverClass}\\'><span>${(g.consola || "Game").replace(/'/g, "")}</span></div>'" />`
    : fallbackHtml;

  return `
    <article class="game-card">
      <div class="game-cover" data-open-id="${g.id}" style="cursor:pointer">
        ${coverHtml}
        <span class="badge badge-id cover-badge-id">${g.id}</span>
        <span class="badge ${done ? "badge-done" : "badge-pending"} cover-badge-top">${g.estatus}</span>
      </div>

      <div class="game-body">
        <div class="game-top">
          <div>
            <h3 class="game-title">${g.nombre}</h3>
            <span class="muted" style="font-size:0.75rem">${g.categoriaHumor || "General"}</span>
          </div>
        </div>

        <div class="game-meta">
          <span class="badge">${g.consola}</span>
          <span class="badge">${g.propietario}</span>
          ${g.planes && g.planes !== "-" ? `<span class="badge badge-plan">${g.planes}</span>` : ""}
        </div>

        <div>
          <div class="game-stats">
            <span>${pct}% completado</span>
            <span>${(g.restanteHrs || 0).toFixed(1)}h / ${(g.duracionHrs || 0).toFixed(1)}h</span>
          </div>
          <div class="progress-track" style="margin-top:5px">
            <div class="progress-fill ${done ? "done" : ""}" style="width:${pct}%"></div>
          </div>
        </div>

        <div class="game-stats">
          <span>${stars}</span>
          <span>${g.costo ? "$" + g.costo.toLocaleString("es-MX") : "Gratis / Pass"}</span>
        </div>

        <div class="game-actions">
          <button class="btn btn-ghost btn-sm" data-open-id="${g.id}">${t("editBtn")}</button>
          ${!done ? `<button class="btn btn-ghost btn-sm" data-bump-id="${g.id}">+10%</button>` : ""}
          ${!done ? `<button class="btn btn-primary btn-sm" data-finish-id="${g.id}">${t("finishBtn")}</button>` : ""}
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
    $("consolesSummary").textContent = `${active.length} activas de ${state.consolas.length} registradas · Inversión activa: $${totalInv.toLocaleString("es-MX")} MXN`;
  }
  el.innerHTML = state.consolas.map((c) => {
    const isActive = /uso|activ/i.test(c.estatus);
    return `
      <div class="wish-row">
        <div>
          <strong>${c.nombre}</strong>
          <div class="muted">${c.id || ""} · ${c.marca || "General"} · ${c.perteneceA || "Chris"} · $${(c.costo || 0).toLocaleString("es-MX")}</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <span class="badge ${isActive ? "badge-done" : ""}">${c.estatus || "En Uso"}</span>
          <button class="btn btn-ghost btn-sm" data-edit-console="${c.id}">Editar</button>
        </div>
      </div>
    `;
  }).join("") || `<p class="muted">No hay consolas o cuentas registradas.</p>`;
}

function openConsoleModal(id = "") {
  const c = id ? state.consolas.find((x) => x.id === id) : null;
  $("consoleModalTitle").textContent = c ? `Editar ${c.id}` : "Agregar Consola / Cuenta";
  $("consoleEditId").value = c ? c.id : "";
  $("consoleNombre").value = c ? c.nombre : "";
  $("consoleMarca").value = c ? c.marca : "";
  $("consoleOwner").value = c ? c.perteneceA || "Chris" : "Chris";
  $("consoleStatus").value = c ? c.estatus || "En Uso" : "En Uso";
  $("consoleCosto").value = c ? c.costo || 0 : 0;
  $("consoleModal").classList.remove("hidden");
}

function renderWishlist() {
  const total = state.wishlist.reduce((acc, w) => acc + (w.precioEstimado || 0), 0);
  $("wishlistSummary").textContent = `${state.wishlist.length} juegos · Total estimado: $${total.toLocaleString("es-MX")} MXN`;
  $("wishlistGrid").innerHTML = state.wishlist.map((w) => `
    <div class="wish-row">
      <div>
        <strong>${w.nombre}</strong>
        <div class="muted">${w.id || ""} · ${w.consola} · Prioridad: ${w.prioridad || "Media"} · $${(w.precioEstimado || 0).toLocaleString("es-MX")}</div>
      </div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        <span class="badge">${w.estatusCompra || "Pendiente"}</span>
        <button class="btn btn-primary btn-sm" data-buy-wish="${w.id}">Comprado → Biblioteca</button>
        <button class="btn btn-danger-ghost btn-sm" data-delete-wish="${w.id}" title="Eliminar de WishList">🗑️ Eliminar</button>
      </div>
    </div>
  `).join("") || `<p class="muted">Tu WishList está vacía.</p>`;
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
  const nombre = $("editNombre").value.trim() || "Sin título";
  const consola = $("editConsola").value.trim() || "Game";
  const propietario = $("editPropietario").value || "Chris";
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
  if (ownerEl) ownerEl.textContent = `${propietario} · ${done ? "✓ 100%" : pct + "%"}`;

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
  $("editPropietario").value = g.propietario || "Chris";
  $("editDuracion").value = Math.round(g.duracionHrs || 0);
  $("editCosto").value = g.costo || 0;
  $("editPct").value = Math.round((g.completadoPct || 0) * 100);
  $("editPlanes").value = g.planes || "-";
  if ($("editCategoria")) $("editCategoria").value = g.categoriaHumor || inferCategory(g.nombre);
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
  btn.textContent = "🗑️ Eliminar";
  btn.className = "btn btn-danger-ghost";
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
        // Conservar respaldo visual de portadas de seed si alguna fila quedó sin Imagen_URL
        state.juegos = res.juegos;
        saveLocalCache();
        renderAll();
      }
      showToast(`Eliminado de Google Sheets: ${target.nombre}`);
    } catch (err) {
      showToast(`Eliminado local (actualiza tu Apps Script para borrar en Sheets: ${err.message})`);
    }
  } else {
    showToast(`Juego eliminado: ${target.nombre}`);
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
      showToast(`Eliminado de WishList en Sheets: ${target.nombre}`);
    } catch (err) {
      showToast(`Eliminado local (actualiza tu Apps Script para borrar en Sheets: ${err.message})`);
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

  // 1. HowLongToBeat directo (via servidor local o Apps Script conectado)
  try {
    const h = await lookupHltbDirect(cleanName);
    if (h && (h.imagenUrl || h.mainHrs > 0)) {
      return {
        imageUrl: h.imagenUrl || "",
        playtime: Math.round(h.mainHrs || 0),
      };
    }
  } catch {}

  // 2. Wikipedia (portadas oficiales de artículos de videojuegos, sin API key)
  try {
    const q = encodeURIComponent(`${cleanName} video game`);
    const r = await fetch(`https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${q}&gsrlimit=1&prop=pageimages&pithumbsize=600&format=json&origin=*`);
    const d = await r.json();
    const pages = d?.query?.pages ? Object.values(d.query.pages) : [];
    if (pages[0]?.thumbnail?.source) return { imageUrl: pages[0].thumbnail.source, playtime: 0 };
  } catch {}

  // 3. CheapShark (miniaturas de PC/Steam, sin API key)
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
      showToast(`Guardado en Google Sheets: ${merged.nombre}`);
    } catch (err) {
      showToast(`Guardado local (error Sheets: ${err.message})`);
    }
  } else {
    showToast(`Actualizado localmente: ${merged.nombre}`);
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

  if (state.config.apiUrl) {
    try {
      const res = await apiRequest("addGame", payload);
      state.juegos.push(res.game || localGame);
      saveLocalCache();
      renderAll();
      showToast(`Agregado a Google Sheets: ${payload.nombre}`);
      return;
    } catch (err) {
      showToast(`Guardado local (error Sheets: ${err.message})`);
    }
  }
  state.juegos.push(localGame);
  saveLocalCache();
  renderAll();
  showToast(`Juego agregado: ${localGame.nombre}`);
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
      g.id, g.nombre, g.consola, g.propietario, g.categoriaHumor,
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

// Eventos
document.querySelectorAll(".tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    $(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

function triggerCoinFlip(card, forceToBack) {
  if (!card) return;
  const currentlyBack = card.classList.contains("is-flipped") || card.classList.contains("anim-flip-back");
  const goBack = forceToBack !== undefined ? forceToBack : !currentlyBack;
  if (goBack === currentlyBack) return;

  card.classList.remove("anim-flip-back", "anim-flip-front");
  void card.offsetWidth; // reflow para reiniciar animación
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

document.addEventListener("click", async (e) => {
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
      delWishBtn.textContent = "⚠️ ¿Borrar?";
      delWishBtn.className = "btn btn-danger btn-sm";
      delWishBtn._confirmTimer = setTimeout(() => {
        delete delWishBtn.dataset.confirming;
        delWishBtn.textContent = "🗑️ Eliminar";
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
        propietario: "Chris",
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
  if (closeModal) $(closeModal).classList.add("hidden");

  const editConsoleId = e.target.closest("[data-edit-console]")?.dataset.editConsole;
  if (editConsoleId) return openConsoleModal(editConsoleId);

  const pageTarget = e.target.closest("[data-page]");
  if (pageTarget && !pageTarget.disabled) {
    state.page = Number(pageTarget.dataset.page) || 1;
    renderLibrary();
    $("tab-library").scrollIntoView({ behavior: "smooth", block: "start" });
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
  $("btnDashSortDir").textContent = sel.value === "desc" ? "↓ Mayor" : "↑ Menor";
  renderDashboard();
});

$("btnLibSortDir")?.addEventListener("click", () => {
  const sel = $("sortDir");
  if (!sel) return;
  sel.value = sel.value === "desc" ? "asc" : "desc";
  $("btnLibSortDir").textContent = sel.value === "desc" ? "↓ Mayor" : "↑ Menor";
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
  $(id).addEventListener("change", renderMood)
);
$("btnPickRandom").addEventListener("click", pickRandomMood);

["searchInput", "filterPlayer", "filterConsole", "filterStatus", "filterPlan", "sortBy", "sortDir"].forEach((id) =>
  $(id)?.addEventListener("input", () => {
    state.page = 1;
    updateFilterBadges();
    renderLibrary();
  })
);

function setStarRating(val) {
  const rating = Math.max(0, Math.min(5, Math.round(Number(val) || 0)));
  if ($("editCalif")) $("editCalif").value = rating;
  document.querySelectorAll("#starPicker .star-btn").forEach((b) => {
    b.classList.toggle("active", Number(b.dataset.star) <= rating);
  });
  if ($("starLabel")) {
    $("starLabel").textContent = rating > 0 ? `${rating} / 5 ★` : "Sin calificar";
  }
}

$("starPicker")?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-star]");
  if (!btn) return;
  const clicked = Number(btn.dataset.star);
  const current = Number($("editCalif")?.value || 0);
  // Si vuelve a picar la misma estrella, limpia a 0
  setStarRating(clicked === current ? 0 : clicked);
});

$("editPct").addEventListener("input", updatePctPreview);
$("editDuracion").addEventListener("input", updatePctPreview);
$("editImagen").addEventListener("input", syncLivePreviewCard);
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
    btn.textContent = "⚠️ Confirmar borrado";
    btn.className = "btn btn-danger";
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
  throw new Error("Sin servidor local ni Apps Script conectado");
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

$("btnImportHltb").addEventListener("click", async () => {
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
    showToast("No encontrado en HLTB: " + err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = "⚡ HLTB";
  }
});

$("btnImportHltbUrl").addEventListener("click", async () => {
  const url = $("editHltbUrl").value.trim();
  if (!/^https:\/\/howlongtobeat\.com\/game\/\d+/.test(url)) {
    return showToast("Pega una URL válida, ej: https://howlongtobeat.com/game/129956");
  }
  const btn = $("btnImportHltbUrl");
  btn.disabled = true;
  btn.textContent = "...";
  try {
    const h = await lookupHltbDirect("", url);
    applyHltbResult(h);
  } catch (err) {
    showToast("Error HLTB: " + err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = "⚡ Importar";
  }
});

$("btnNewHltb").addEventListener("click", async () => {
  const name = $("newNombre").value.trim();
  if (!name) return showToast("Escribe primero el nombre del juego");
  const btn = $("btnNewHltb");
  btn.disabled = true;
  btn.textContent = "...";
  try {
    const h = await lookupHltbDirect(name);
    const hrs = Math.round(h.mainHrs || 0);
    if (hrs > 0) $("newDuracion").value = hrs;
    showToast(`HLTB: ${hrs}h`);
  } catch (err) {
    showToast("No encontrado en HLTB: " + err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = "⚡ HLTB";
  }
});

$("btnPasteCover").addEventListener("click", async () => {
  try {
    const text = (await navigator.clipboard.readText()).trim();
    if (!text) return showToast("El portapapeles está vacío");
    $("editImagen").value = text;
    updateCoverPreview(text);
    showToast("URL pegada");
  } catch {
    $("editImagen").focus();
    showToast("Pega la URL con Ctrl+V");
  }
});

$("btnFindCover").addEventListener("click", async () => {
  const title = $("editNombre").value.trim() || $("modalGameTitle").textContent;
  $("btnFindCover").disabled = true;
  $("btnFindCover").textContent = "...";
  const meta = await fetchGameMetadata(title);
  $("btnFindCover").disabled = false;
  $("btnFindCover").textContent = "🔍 Buscar";
  if (meta.imageUrl) {
    $("editImagen").value = meta.imageUrl;
    updateCoverPreview(meta.imageUrl);
  }
  if (meta.playtime > 0 && Number($("editDuracion").value) === 0) {
    $("editDuracion").value = meta.playtime;
    updatePctPreview();
  }
  if (meta.imageUrl || meta.playtime > 0) {
    showToast(meta.playtime > 0 ? `Portada y duración (~${meta.playtime}h) obtenidas` : "Portada encontrada");
  } else {
    showToast("No se encontró portada automática");
  }
});

$("btnFetchMissingCovers").addEventListener("click", async () => {
  const missing = state.juegos.filter((g) => !g.imagenUrl);
  if (!missing.length) {
    showToast("Todos tus juegos ya tienen portada");
    return;
  }
  const btn = $("btnFetchMissingCovers");
  const prog = $("coverProgress");
  btn.disabled = true;
  let found = 0;

  for (let i = 0; i < missing.length; i++) {
    const g = missing[i];
    prog.textContent = `Buscando ${i + 1} / ${missing.length} (${found} encontradas)...`;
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
  prog.textContent = `Listo: ${found} portadas agregadas.`;
  renderAll();
  showToast(`Se encontraron ${found} portadas nuevas`);
});

$("editGameForm").addEventListener("submit", async (e) => {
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

$("btnToggleNfcView").addEventListener("click", () => {
  state.nfcView = !state.nfcView;
  $("btnToggleNfcView").textContent = state.nfcView ? "📋 Vista Compacta" : "🪪 Vista Tarjeta NFC";
  if ($("btnFlipAllCards")) $("btnFlipAllCards").classList.toggle("hidden", !state.nfcView);
  renderMood();
  renderLibrary();
});

$("btnCopyNfcUrl").addEventListener("click", async () => {
  const id = $("editId").value;
  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  const nfcUrl = `${baseUrl}?id=${encodeURIComponent(id)}`;
  try {
    await navigator.clipboard.writeText(nfcUrl);
    showToast(`URL NFC copiada: ?id=${id}`);
  } catch {
    showToast(`URL NFC: ${nfcUrl}`);
  }
});

$("btnOpenHelp")?.addEventListener("click", () => {
  if ($("chkHideWelcome")) $("chkHideWelcome").checked = localStorage.getItem(STORAGE_KEY_WELCOME) === "1";
  $("welcomeModal")?.classList.remove("hidden");
});

$("chkHideWelcome")?.addEventListener("change", (e) => {
  localStorage.setItem(STORAGE_KEY_WELCOME, e.target.checked ? "1" : "0");
});

$("btnWelcomeGoSettings")?.addEventListener("click", () => {
  $("welcomeModal")?.classList.add("hidden");
  document.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
  document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
  document.querySelector('.tab[data-tab="settings"]')?.classList.add("active");
  $("tab-settings")?.classList.add("active");
});

$("btnOpenAddConsole").addEventListener("click", () => openConsoleModal(""));

$("consoleForm").addEventListener("submit", async (e) => {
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
            showToast(`Consola actualizada en Sheets: ${updated.nombre}`);
          })
          .catch((err) => showToast(`Guardado local (error Sheets: ${err.message})`));
      } else {
        showToast(`Consola actualizada: ${updated.nombre}`);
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
        showToast(`Agregado a Google Sheets: ${payload.nombre}`);
      } catch (err) {
        state.consolas.push(localItem);
        saveLocalCache();
        renderAll();
        showToast(`Guardado local (error Sheets: ${err.message})`);
      }
    } else {
      state.consolas.push(localItem);
      saveLocalCache();
      renderAll();
      showToast(`Agregado localmente: ${localItem.nombre}`);
    }
  }
  $("consoleModal").classList.add("hidden");
});

$("btnOpenAddGame").addEventListener("click", () => $("addGameModal").classList.remove("hidden"));
$("addGameForm").addEventListener("submit", async (e) => {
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
  $("addGameModal").classList.add("hidden");
});

$("btnOpenAddWish").addEventListener("click", () => $("addWishModal").classList.remove("hidden"));
$("addWishForm").addEventListener("submit", async (e) => {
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
  $("wishlistCount").textContent = state.wishlist.length;
  e.target.reset();
  $("addWishModal").classList.add("hidden");
  if (state.config.apiUrl) {
    apiRequest("addWishlist", item).then(() => showToast("WishList actualizada en Sheets")).catch(() => {});
  } else {
    showToast("Agregado a WishList local");
  }
});

$("settingsForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  state.config.apiUrl = $("apiUrlInput").value.trim();
  state.config.apiToken = $("apiTokenInput").value.trim();
  saveConfig();
  await $("langSelect")?.addEventListener("change", (e) => {
  state.lang = e.target.value;
  localStorage.setItem(STORAGE_KEY_LANG, state.lang);
  applyTranslations();
  renderAll();
});

applyTranslations();
loadInitialData();
  if (state.isLive) showToast("Conectado y sincronizado con Google Sheets");
});

$("btnTestConn").addEventListener("click", async () => {
  state.config.apiUrl = $("apiUrlInput").value.trim();
  state.config.apiToken = $("apiTokenInput").value.trim();
  try {
    const res = await apiRequest("ping");
    showToast(res.message || "Conexión exitosa");
  } catch (err) {
    showToast("Error: " + err.message);
  }
});

$("btnSyncNow").addEventListener("click", async () => {
  if (!state.config.apiUrl) {
    showToast("Configura primero la URL en la pestaña Conexión");
    return;
  }
  await $("langSelect")?.addEventListener("change", (e) => {
  state.lang = e.target.value;
  localStorage.setItem(STORAGE_KEY_LANG, state.lang);
  applyTranslations();
  renderAll();
});

applyTranslations();
loadInitialData();
  if (state.isLive) showToast("Sincronizado con Google Sheets");
});

$("btnDisconnect").addEventListener("click", () => {
  state.config.apiUrl = "";
  state.config.apiToken = "";
  state.isLive = false;
  saveConfig();
  $("apiUrlInput").value = "";
  $("apiTokenInput").value = "";
  showToast("Cambiado a Modo Local");
});

$("btnResetLocal").addEventListener("click", async () => {
  localStorage.removeItem(STORAGE_KEY_DATA);
  await $("langSelect")?.addEventListener("change", (e) => {
  state.lang = e.target.value;
  localStorage.setItem(STORAGE_KEY_LANG, state.lang);
  applyTranslations();
  renderAll();
});

applyTranslations();
loadInitialData();
  showToast("Copia local restaurada desde seed.json");
});

$("btnExportCsv").addEventListener("click", exportCsv);

// Efecto 3D holográfico tipo carta Pokémon en tarjetas NFC (mouse en web, y táctil habilitado dentro del Preview 3D)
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

$("langSelect")?.addEventListener("change", (e) => {
  state.lang = e.target.value;
  localStorage.setItem(STORAGE_KEY_LANG, state.lang);
  applyTranslations();
  renderAll();
});

applyTranslations();
loadInitialData();
