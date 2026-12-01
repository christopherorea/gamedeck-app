// =========================================================================
// PORTADAS PERSONALIZADAS DEL DECK DE EJEMPLO
// Cuando tengas tus imágenes listas, guárdalas (ej. en assets/showcase/)
// y cambia `imagenUrl` en cada tarjeta abajo.
// =========================================================================
const SHOWCASE_CARDS = [
  {
    id: "J-001",
    nombre: "The Legend of Zelda: Tears of the Kingdom",
    consola: "Switch",
    propietario: "Player 1",
    duracionHrs: 59,
    completadoPct: 0.75,
    imagenUrl: "https://howlongtobeat.com/games/72589_The_Legend_of_Zelda_Tears_of_the_Kingdom.png",
    customTag: "Edición Especial",
  },
  {
    id: "J-014",
    nombre: "Halo Infinite",
    consola: "Xbox",
    propietario: "Player 1",
    duracionHrs: 11,
    completadoPct: 1,
    imagenUrl: "https://media.rawg.io/media/games/e1f/e1ffbeb1bac25b19749ad285ca29e158.jpg",
    customTag: "Acabado Metálico",
  },
  {
    id: "J-027",
    nombre: "Metaphor: ReFantazio",
    consola: "PC",
    propietario: "Player 2",
    duracionHrs: 65,
    completadoPct: 0.4,
    imagenUrl: "https://howlongtobeat.com/games/129956_Metaphor_ReFantazio.jpg",
    customTag: "Portada Fan-Art",
  },
  {
    id: "J-042",
    nombre: "Metroid: Samus Returns",
    consola: "2DS",
    propietario: "Player 1",
    duracionHrs: 12,
    completadoPct: 0.5,
    imagenUrl: "https://howlongtobeat.com/games/46440_Metroid_Samus_Returns.png",
    customTag: "Retro Collector",
  },
];

// Enlace al Google Forms de solicitud / contacto
const LANDING_ORDER_URL = "https://forms.gle/oGmtd6enSeg92W4w5";
const LANDING_EMBED_URL = "https://docs.google.com/forms/d/e/1FAIpQLSerd4QK9ptMlgWzn5kDL1-MBxX3-T3cm8ijOnsmxw9mTP_qNQ/viewform?embedded=true";

const L_I18N = {
  es: {
    brandSub: "Colección Phygital · Tarjetas NFC NTAG215",
    navApp: "🚀 Abrir App",
    navOrder: "🖨️ Solicitar Deck",
    heroBadge: "✨ PHYGITAL · NTAG215 · PERSONALIZADO",
    heroTitle: "Tus juegos digitales, convertidos en tarjetas físicas coleccionables.",
    heroDesc: "Cada tarjeta incluye tu portada personalizada, acabado holográfico, consola e ID único. Acércala a tu teléfono para abrir tu progreso al instante en GameDeck Hub.",
    heroCta1: "🪪 Ver Deck de Ejemplo",
    heroCta2: "⚙️ Probar la App Gratis",
    trust1: "✓ Chip NFC NTAG215",
    trust2: "✓ Compatible iOS y Android",
    trust3: "✓ Portadas personalizadas",
    heroCardHint: "Mueve el cursor o toca la tarjeta para girarla en 3D",
    deckTitle: "Ejemplo de tu Deck Phygital",
    deckSub: "Explora cómo lucen tus juegos con portadas personalizadas y marcos por consola. Toca cualquier carta para girarla.",
    flipAllBtn: "🪙 Voltear todas",
    howTitle: "¿Cómo funciona?",
    step1Title: "Organiza tu biblioteca",
    step1Desc: "Usa GameDeck Hub con tu Google Sheet (100% tuyo y privado) o arma tu lista de juegos favoritos.",
    step2Title: "Personaliza tus portadas",
    step2Desc: "Elige el arte oficial o envíanos tus propias portadas personalizadas para cada tarjeta del Deck.",
    step3Title: "Escanea y juega",
    step3Desc: "Recibe tus tarjetas impresas con chip NTAG215 pregrabado. Toca con tu celular para abrir tu juego.",
    ctaBadge: "🖨️ IMPRESIÓN BAJO PEDIDO · CUPO LIMITADO (50 SOLICITUDES)",
    ctaTitle: "¿Listo para imprimir tu propio Deck?",
    ctaDesc: "Lote inicial limitado a 50 solicitudes. Solicita tarjetas individuales o tu colección completa directamente aquí.",
    ctaBtnApp: "🪪 Ir a mi Biblioteca",
    ctaBtnContact: "✉️ Solicitar / Contactar",
    formModalTitle: "🖨️ Solicitar Tarjetas / Contacto",
    formModalSub: "Solo aceptamos 50 solicitudes en este lote · Completa el formulario para apartar tu lugar.",
    formOpenExt: "↗ Abrir aparte",
    galTitle: "Así luce tu colección GameDeck en físico",
    galSub: "Tarjetas NFC frente/reverso, carpetas coleccionables y portadas grabadas personalizadas por saga.",
    gal1Title: "Ecosistema Phygital Completo",
    gal1Desc: "Escanea cualquier tarjeta física con tu celular para abrir tu juego y actualizar tu avance al instante.",
    gal2Title: "Carpetas con Portadas Personalizadas",
    gal2Desc: "Ediciones temáticas grabadas (Gears of War, God of War, Zelda o tu diseño).",
    gal3Title: "Tarjetas NFC + Reverso Universal",
    gal3Desc: "Acabado a color por consola con chip NTAG215 integrado.",
    gal4Title: "Tu Deck Listo para Coleccionar",
    gal4Desc: "Organiza cientos de juegos digitales en una carpeta física de colección.",
  },
  en: {
    brandSub: "Phygital Collection · NTAG215 NFC Cards",
    navApp: "🚀 Open App",
    navOrder: "🖨️ Order Deck",
    heroBadge: "✨ PHYGITAL · NTAG215 · CUSTOM",
    heroTitle: "Your digital games, turned into collectible physical cards.",
    heroDesc: "Each card features your custom cover art, holographic finish, console frame, and unique ID. Tap your phone to launch your progress instantly in GameDeck Hub.",
    heroCta1: "🪪 See Example Deck",
    heroCta2: "⚙️ Try the App Free",
    trust1: "✓ NTAG215 NFC Chip",
    trust2: "✓ Works on iOS & Android",
    trust3: "✓ Custom cover art",
    heroCardHint: "Move cursor or tap the card to flip it in 3D",
    deckTitle: "Phygital Deck Showcase",
    deckSub: "Explore how your games look with custom cover art and console frames. Tap any card to flip it.",
    flipAllBtn: "🪙 Flip all",
    howTitle: "How does it work?",
    step1Title: "Organize your library",
    step1Desc: "Use GameDeck Hub with your own private Google Sheet or build your favorite games list.",
    step2Title: "Customize your covers",
    step2Desc: "Pick official art or send us your own custom covers for every card in your Deck.",
    step3Title: "Tap & play",
    step3Desc: "Receive your printed cards with pre-programmed NTAG215 chips. Tap with your phone to open your game.",
    ctaBadge: "🖨️ PRINT ON DEMAND · LIMITED TO 50 REQUESTS",
    ctaTitle: "Ready to print your own Deck?",
    ctaDesc: "Initial batch limited to 50 requests. Order single cards or your full collection right here.",
    ctaBtnApp: "🪪 Go to Library",
    ctaBtnContact: "✉️ Order / Contact",
    formModalTitle: "🖨️ Order Cards / Contact",
    formModalSub: "We only accept 50 requests in this batch · Fill out the form to reserve your spot.",
    formOpenExt: "↗ Open externally",
    galTitle: "How your physical GameDeck collection looks",
    galSub: "Front/back NFC cards, collector binders, and custom embossed covers by saga.",
    gal1Title: "Complete Phygital Ecosystem",
    gal1Desc: "Scan any physical card with your phone to open your game and update progress instantly.",
    gal2Title: "Custom Embossed Binders",
    gal2Desc: "Themed collector editions (Gears of War, God of War, Zelda, or your own design).",
    gal3Title: "NFC Cards + Universal Back",
    gal3Desc: "Color-coded console frames with an embedded NTAG215 chip.",
    gal4Title: "Your Deck Ready to Collect",
    gal4Desc: "Organize hundreds of digital games inside a physical collector binder.",
  },
  pt: {
    brandSub: "Coleção Phygital · Cartões NFC NTAG215",
    navApp: "🚀 Abrir App",
    navOrder: "🖨️ Solicitar Deck",
    heroBadge: "✨ PHYGITAL · NTAG215 · PERSONALIZADO",
    heroTitle: "Seus jogos digitais transformados em cartões físicos colecionáveis.",
    heroDesc: "Cada cartão traz sua capa personalizada, acabamento holográfico, moldura do console e ID único. Aproxime do celular para abrir seu progresso na hora no GameDeck Hub.",
    heroCta1: "🪪 Ver Deck de Exemplo",
    heroCta2: "⚙️ Testar o App Grátis",
    trust1: "✓ Chip NFC NTAG215",
    trust2: "✓ Compatível iOS e Android",
    trust3: "✓ Capas personalizadas",
    heroCardHint: "Mova o cursor ou toque no cartão para virá-lo em 3D",
    deckTitle: "Exemplo do seu Deck Phygital",
    deckSub: "Veja como seus jogos ficam com capas personalizadas e molduras por console. Toque em qualquer cartão para virar.",
    flipAllBtn: "🪙 Virar todos",
    howTitle: "Como funciona?",
    step1Title: "Organize sua biblioteca",
    step1Desc: "Use o GameDeck Hub com sua própria planilha Google ou monte sua lista de jogos favoritos.",
    step2Title: "Personalize suas capas",
    step2Desc: "Escolha a arte oficial ou envie suas próprias capas personalizadas para cada cartão do Deck.",
    step3Title: "Escaneie e jogue",
    step3Desc: "Receba seus cartões impressos com chip NTAG215 pré-gravado. Encoste no celular para abrir seu jogo.",
    ctaBadge: "🖨️ IMPRESSÃO SOB DEMANDA · LIMITADO A 50 SOLICITAÇÕES",
    ctaTitle: "Pronto para imprimir seu próprio Deck?",
    ctaDesc: "Lote inicial limitado a 50 solicitações. Peça cartões avulsos ou sua coleção completa direto por aqui.",
    ctaBtnApp: "🪪 Ir para Biblioteca",
    ctaBtnContact: "✉️ Solicitar / Contato",
    formModalTitle: "🖨️ Solicitar Cartões / Contato",
    formModalSub: "Aceitamos apenas 50 solicitações neste lote · Preencha o formulário para garantir sua vaga.",
    formOpenExt: "↗ Abrir em nova aba",
    galTitle: "Como fica sua coleção GameDeck física",
    galSub: "Cartões NFC frente/verso, fichários colecionáveis e capas gravadas personalizadas por saga.",
    gal1Title: "Ecossistema Phygital Completo",
    gal1Desc: "Escaneie qualquer cartão físico com seu celular para abrir seu jogo e atualizar o progresso na hora.",
    gal2Title: "Fichários com Capas Personalizadas",
    gal2Desc: "Edições temáticas gravadas (Gears of War, God of War, Zelda ou seu próprio design).",
    gal3Title: "Cartões NFC + Verso Universal",
    gal3Desc: "Acabamento colorido por console com chip NTAG215 integrado.",
    gal4Title: "Seu Deck Pronto para Colecionar",
    gal4Desc: "Organize centenas de jogos digitais em um fichário físico de coleção.",
  },
};

let currentLang = localStorage.getItem("gamedeck_lang_v1") || "es";
if (!L_I18N[currentLang]) currentLang = "es";

function getFrameClass(consola) {
  const c = (consola || "").toLowerCase();
  if (c.includes("xbox")) return "nfc-frame-xbox";
  if (c.includes("switch")) return "nfc-frame-switch";
  if (c.includes("2ds") || c.includes("3ds")) return "nfc-frame-2ds";
  return "nfc-frame-default";
}

function buildShowcaseCard(g) {
  const pct = Math.round((g.completadoPct || 0) * 100);
  const done = pct >= 100;
  const frameClass = getFrameClass(g.consola);
  const safeName = (g.nombre || "").replace(/'/g, "");
  const artHtml = g.imagenUrl
    ? `<img src="${g.imagenUrl}" alt="${g.nombre}" loading="lazy" onload="if(this.naturalHeight>this.naturalWidth)this.classList.add('portrait')" onerror="this.outerHTML='<div class=\\'nfc-art-placeholder\\'>${safeName}</div>'" />`
    : `<div class="nfc-art-placeholder">${g.nombre}<span class="landing-art-badge">${g.customTag || "Custom Cover"}</span></div>`;

  return `
    <article class="nfc-card">
      <div class="nfc-card-inner">
        <div class="nfc-face nfc-face-front ${frameClass}" data-flip-card="1">
          <div class="nfc-header">
            <span class="nfc-brand">GAMEDECK</span>
            <span class="nfc-wave">))) NFC ↻</span>
          </div>
          <div class="nfc-art">
            ${artHtml}
            <span class="nfc-serial-pill">${g.id} · ${g.consola}</span>
          </div>
          <div class="nfc-footer">
            <h3 class="nfc-title">${g.nombre}</h3>
            <div class="nfc-sub">
              <span>${g.propietario} · ${done ? "✓ 100%" : pct + "%"}</span>
              <span>${Math.round(g.duracionHrs || 0)}h</span>
            </div>
            <div class="progress-track" style="height:5px">
              <div class="progress-fill ${done ? "done" : ""}" style="width:${pct}%"></div>
            </div>
            <div class="nfc-chip-row">
              <span>NTAG215</span>
              <span>?id=${g.id}</span>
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

function triggerFlip(card, forceBack) {
  if (!card) return;
  const isBack = card.classList.contains("is-flipped");
  const goBack = forceBack !== undefined ? forceBack : !isBack;
  if (goBack === isBack) return;
  card.classList.remove("anim-flip-back", "anim-flip-front");
  void card.offsetWidth;
  card.classList.add("is-tossing");
  if (goBack) card.classList.add("is-flipped", "anim-flip-back");
  else {
    card.classList.remove("is-flipped");
    card.classList.add("anim-flip-front");
  }
  clearTimeout(card._t);
  card._t = setTimeout(() => card.classList.remove("is-tossing"), 850);
}

function applyLandingLang(lang) {
  currentLang = L_I18N[lang] ? lang : "es";
  document.documentElement.lang = currentLang;
  const sel = document.getElementById("landingLang");
  if (sel) sel.value = currentLang;
  document.querySelectorAll("[data-l]").forEach((el) => {
    const k = el.getAttribute("data-l");
    if (L_I18N[currentLang][k]) el.textContent = L_I18N[currentLang][k];
  });
}

document.getElementById("heroFeaturedCard").innerHTML = buildShowcaseCard(SHOWCASE_CARDS[0]);
document.getElementById("showcaseGrid").innerHTML = SHOWCASE_CARDS.map(buildShowcaseCard).join("");

function openLandingFormModal() {
  const modal = document.getElementById("landingFormModal");
  const frame = document.getElementById("landingFormFrame");
  const ext = document.getElementById("btnOpenFormExternal");
  if (ext) ext.href = LANDING_ORDER_URL;
  if (frame && !frame.getAttribute("src")) {
    frame.setAttribute("src", LANDING_EMBED_URL);
  }
  modal?.classList.remove("hidden");
}

document.getElementById("btnOpenLandingFormTop")?.addEventListener("click", openLandingFormModal);
document.getElementById("btnOpenLandingFormCta")?.addEventListener("click", openLandingFormModal);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.getElementById("landingFormModal")?.classList.add("hidden");
  }
});

document.addEventListener("click", (e) => {
  const closeId = e.target.closest("[data-close-landing]")?.getAttribute("data-close-landing");
  if (closeId) {
    document.getElementById(closeId)?.classList.add("hidden");
    return;
  }
  const flip = e.target.closest("[data-flip-card]");
  if (flip) triggerFlip(flip.closest(".nfc-card"));
});

document.getElementById("btnFlipShowcase")?.addEventListener("click", () => {
  const cards = [...document.querySelectorAll("#showcaseGrid .nfc-card")];
  const anyFront = cards.some((c) => !c.classList.contains("is-flipped"));
  cards.forEach((c, idx) => setTimeout(() => triggerFlip(c, anyFront), idx * 55));
});

document.addEventListener("pointermove", (e) => {
  const card = e.target.closest(".nfc-card");
  if (!card) return;
  if (e.pointerType && e.pointerType !== "mouse" && !card.closest("#heroFeaturedCard")) return;
  const rect = card.getBoundingClientRect();
  const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
  card.classList.add("is-tilting");
  card.style.setProperty("--rx", `${((0.5 - y) * 22).toFixed(2)}deg`);
  card.style.setProperty("--ry", `${((x - 0.5) * 22).toFixed(2)}deg`);
  card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
  card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
  card.style.setProperty("--holo", "1");
});

document.addEventListener("pointerout", (e) => {
  const card = e.target.closest(".nfc-card");
  if (!card || card.contains(e.relatedTarget)) return;
  card.classList.remove("is-tilting");
  card.style.setProperty("--rx", "0deg");
  card.style.setProperty("--ry", "0deg");
  card.style.setProperty("--holo", "0");
});

document.getElementById("landingLang")?.addEventListener("change", (e) => {
  localStorage.setItem("gamedeck_lang_v1", e.target.value);
  applyLandingLang(e.target.value);
});

applyLandingLang(currentLang);
