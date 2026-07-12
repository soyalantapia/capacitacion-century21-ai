import { useState, useEffect } from "react";

/* ============================================================
 * XNOD Activate — Landing Page
 * Estructura: Propuesta de valor → Problema → Solución →
 * Cómo lo hacemos → Impacto → Qué incluye → Diferenciador →
 * Por qué XNOD → Eventos → Para quién → Marketing → Inversión
 * → FAQ → CTA Final → Footer
 * Paleta: Century 21 (dorado champagne + negro) · Tipografía: Poppins
 * ============================================================ */

/* Paleta Century 21 ("Relentless", rebrand 2018): dorado champagne + negro.
 * El dorado brillante (accent/accentLight) luce sobre fondos NEGROS; sobre fondos
 * claros se usa el bronce dorado (primary/primaryDeep) para mantener legibilidad. */
const C = {
  primary: "#8C7A4E",       // Gold medio legible — eyebrows, íconos, bordes, inicio de gradientes sobre claro
  primaryDark: "#6E5E38",   // Gold oscuro — hover, labels, sombra metálica
  primaryDeep: "#1A1A1A",   // Near-black — fin de gradiente (oro→negro, firma C21), títulos sobre claro
  primaryNight: "#121212",  // Digital Black — fondos de sección oscuros + color base de h1-h4
  accent: "#BEAF88",        // Relentless Gold oficial — acento brillante sobre negro
  accentLight: "#E8D8A8",   // champagne claro — texto/eyebrows dorados sobre negro
  accentSoft: "#F1E9D4",    // oro pálido — chips/badges sobre claro
  white: "#FFFFFF",
  surface: "#FAF8F2",       // warm off-white — fondo de secciones claras
  surfaceCard: "#F1ECE0",   // beige card
  border: "#E4DCC8",        // borde arena
  textPrimary: "#1A1A1A",
  textSecondary: "#55503F", // gris cálido
  textMuted: "#6E6A5C",
  whatsapp: "#25D366",
  whatsappHover: "#1EBE5C",
  success: "#047857",
  danger: "#8F897A",
};

const WHATSAPP_BASE = "https://wa.me/5491154596266";
const WA_MAIN = `${WHATSAPP_BASE}?text=${encodeURIComponent(
  "Hola Alan, vi la propuesta de XNOD para inmobiliarias de la red Century 21 y quiero coordinar una activación para mi oficina. ¿Cuándo podemos hablar?"
)}`;
const WA_PAY = `${WHATSAPP_BASE}?text=${encodeURIComponent(
  "Hola Alan, quiero coordinar fecha y activar XNOD en mi inmobiliaria Century 21. ¿Cómo seguimos?"
)}`;

const GLOBAL_CSS = `
  *, *::before, *::after { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }

  /* Focus visible for accessibility (keyboard nav) */
  *:focus { outline: none; }
  *:focus-visible {
    outline: 3px solid #7A6234;
    outline-offset: 2px;
    border-radius: 4px;
  }

  /* Smooth scroll respeta prefers-reduced-motion */
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
    html { scroll-behavior: auto; }
  }

  body {
    font-family: 'Poppins', -apple-system, BlinkMacSystemFont, sans-serif;
    background: ${C.white};
    color: ${C.textPrimary};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    line-height: 1.6;
    font-weight: 400;
  }
  h1, h2, h3, h4 {
    margin: 0; font-weight: 700; line-height: 1.2; color: ${C.primaryNight};
    letter-spacing: -0.015em;
    overflow-wrap: break-word;
    word-wrap: break-word;
  }
  p { margin: 0; overflow-wrap: break-word; word-wrap: break-word; }
  a { color: inherit; text-decoration: none; }
  img { max-width: 100%; display: block; }
  html { scroll-behavior: smooth; }

  .xnod-cta {
    display: inline-flex; align-items: center; justify-content: center; gap: 10px;
    background: ${C.whatsapp}; color: #fff; font-weight: 600; font-size: 17px;
    padding: 18px 32px; border-radius: 999px; border: none; cursor: pointer;
    transition: background 0.2s ease, transform 0.15s ease, box-shadow 0.2s ease;
    box-shadow: 0 4px 16px rgba(37, 211, 102, 0.25);
    text-align: center; line-height: 1.2; min-height: 56px;
  }
  .xnod-cta:hover { background: ${C.whatsappHover}; transform: translateY(-1px); box-shadow: 0 6px 20px rgba(37, 211, 102, 0.35); }

  .xnod-cta-ghost {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    background: transparent; color: #fff; font-weight: 600; font-size: 16px;
    padding: 16px 28px; border-radius: 999px;
    border: 1.5px solid rgba(255,255,255,0.45);
    cursor: pointer; transition: all 0.2s ease;
  }
  .xnod-cta-ghost:hover { background: rgba(255,255,255,0.12); border-color: #fff; }

  .xnod-section { padding: 96px 24px; }
  .xnod-container { max-width: 1180px; margin: 0 auto; }

  .xnod-h1 { font-size: 38px; font-weight: 800; line-height: 1.08; }
  .xnod-h2 { font-size: 30px; font-weight: 700; line-height: 1.15; margin-bottom: 20px; }
  .xnod-h3 { font-size: 22px; font-weight: 600; line-height: 1.3; }
  .xnod-eyebrow { font-size: 13px; font-weight: 700; letter-spacing: 1.5px; color: ${C.primaryDark}; margin-bottom: 14px; text-transform: uppercase; }
  .xnod-eyebrow-light { color: ${C.accentLight}; }
  .xnod-lead { font-size: 18px; color: ${C.textSecondary}; line-height: 1.65; }

  @media (min-width: 768px) {
    .xnod-section { padding: 128px 40px; }
    .xnod-h1 { font-size: 64px; }
    .xnod-h2 { font-size: 46px; margin-bottom: 28px; }
    .xnod-h3 { font-size: 26px; }
    .xnod-lead { font-size: 19px; }
  }

  .xnod-fade-in { opacity: 0; transform: translateY(20px); transition: opacity 0.7s ease, transform 0.7s ease; }
  .xnod-fade-in.visible { opacity: 1; transform: translateY(0); }

  @keyframes xnodFadeDown {
    from { opacity: 0; transform: translate(-50%, -10px); }
    to { opacity: 1; transform: translate(-50%, 0); }
  }

  details > summary { list-style: none; cursor: pointer; }
  details > summary::-webkit-details-marker { display: none; }

  .xnod-grid-include {
    display: grid; gap: 20px;
    grid-template-columns: 1fr;
  }
  @media (min-width: 640px) { .xnod-grid-include { grid-template-columns: repeat(2, 1fr); } }
  @media (min-width: 1024px) { .xnod-grid-include { grid-template-columns: repeat(4, 1fr); } }

  .xnod-grid-3 { display: grid; gap: 24px; grid-template-columns: 1fr; }
  @media (min-width: 900px) { .xnod-grid-3 { grid-template-columns: repeat(3, 1fr); } }

  .xnod-grid-gallery { display: grid; gap: 16px; grid-template-columns: 1fr; }
  @media (min-width: 640px) { .xnod-grid-gallery { grid-template-columns: repeat(2, 1fr); } }
  @media (min-width: 1024px) { .xnod-grid-gallery { grid-template-columns: repeat(4, 1fr); } }

  .xnod-grid-2 { display: grid; gap: 24px; grid-template-columns: 1fr; }
  @media (min-width: 900px) { .xnod-grid-2 { grid-template-columns: 1fr 1fr; } }

  .xnod-step {
    display: grid;
    gap: 20px;
    grid-template-columns: 1fr;
    align-items: start;
    padding: 28px;
    background: ${C.white};
    border: 1px solid ${C.border};
    border-left: 4px solid ${C.primary};
    border-radius: 16px;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }
  .xnod-step:hover { transform: translateY(-2px); box-shadow: 0 12px 30px rgba(140, 122, 78, 0.12); }
  @media (min-width: 768px) {
    .xnod-step { grid-template-columns: 96px 1fr auto; gap: 28px; align-items: center; padding: 32px 36px; }
  }

  .xnod-hero-features {
    display: grid; gap: 16px; grid-template-columns: 1fr;
  }
  @media (min-width: 640px) { .xnod-hero-features { grid-template-columns: repeat(3, 1fr); } }

  @media (min-width: 768px) {
    .xnod-quote-grid { grid-template-columns: minmax(240px, 320px) 1fr !important; gap: 64px !important; }
  }

  .xnod-stats-grid { display: grid; gap: 16px; grid-template-columns: repeat(2, 1fr); }
  @media (min-width: 768px) { .xnod-stats-grid { grid-template-columns: repeat(4, 1fr); gap: 20px; } }

  @media (min-width: 768px) {
    .xnod-speaker-card { grid-template-columns: 360px 1fr !important; align-items: stretch; }
    .xnod-speaker-card > div:first-child { aspect-ratio: auto !important; }
  }

  @media (min-width: 768px) {
    .xnod-pricing-header { grid-template-columns: 1fr minmax(280px, 360px) !important; gap: 48px !important; }
  }

`;

/* ====================  COMPONENTES PEQUEÑOS  ==================== */

function Section({ id, bg = C.white, children, style }) {
  return (
    <section id={id} className="xnod-section" style={{ background: bg, ...style }}>
      <div className="xnod-container">{children}</div>
    </section>
  );
}

function CTAPrimary({ href = WA_MAIN, children }) {
  return (
    <a className="xnod-cta" href={href} target="_blank" rel="noopener noreferrer">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
      </svg>
      {children}
    </a>
  );
}

function FadeIn({ children, delay = 0 }) {
  const [visible, setVisible] = useState(false);
  const ref = (el) => {
    if (!el || visible) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -50px 0px" }
    );
    observer.observe(el);
  };
  return (
    <div ref={ref} className={`xnod-fade-in ${visible ? "visible" : ""}`}>
      {children}
    </div>
  );
}

/* ====================  PICTURE (WebP + JPG fallback)  ==================== */

function Picture({ src, alt, width, height, loading = "lazy", fetchPriority, style, className, decoding = "async" }) {
  // src can come with .jpg or without extension. Always serve WebP first, JPG fallback.
  const base = src.replace(/\.(jpg|jpeg|png|webp)$/i, "");
  const webp = `${base}.webp`;
  const jpg = `${base}.jpg`;
  return (
    <picture>
      <source srcSet={webp} type="image/webp" />
      <img
        src={jpg}
        alt={alt}
        loading={loading}
        decoding={decoding}
        fetchpriority={fetchPriority}
        width={width}
        height={height}
        style={style}
        className={className}
      />
    </picture>
  );
}

/* ====================  ICONOS  ==================== */

const Icon = ({ children, size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const IconTarget = () => (<Icon><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></Icon>);
const IconClock = () => (<Icon><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></Icon>);
const IconUsers = () => (<Icon><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></Icon>);
const IconBot = () => (<Icon><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M12 8V4"/><circle cx="9" cy="14" r="1"/><circle cx="15" cy="14" r="1"/><path d="M8 4h8"/></Icon>);
const IconWhatsapp = () => (<Icon><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></Icon>);
const IconAward = () => (<Icon><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></Icon>);
const IconVideo = () => (<Icon><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></Icon>);
const IconPhone = () => (<Icon><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></Icon>);
const IconCheck = ({ color = C.success }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const IconX = ({ color = C.danger }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);
const IconChevron = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);
const IconArrowRight = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
  </svg>
);
const IconSpark = () => (
  <Icon><path d="M12 2L13.5 8.5 20 10 13.5 11.5 12 18 10.5 11.5 4 10 10.5 8.5z"/></Icon>
);

/* Wordmark CENTURY 21 — mayúsculas, tracking amplio, dorado.
 * Recreado tipográficamente (propuesta de XNOD co-brandeada para la red, no logo oficial). */
function Wordmark({ size = 16, color = C.accentLight }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "baseline", gap: "0.3em",
      fontWeight: 700, fontSize: size, letterSpacing: "0.2em",
      color, textTransform: "uppercase", whiteSpace: "nowrap", lineHeight: 1,
    }}>
      CENTURY<span style={{ fontWeight: 800 }}>21</span>
    </span>
  );
}

/* Logo XNOD: isotipo (anillo + eje con nodos + X) recreado + wordmark XNOD.
 * Violeta de marca XNOD junto al dorado Century 21 (los dos logotipos conviven). */
const XNOD_VIOLET = "#5B34E0";
function XnodLogo({ height = 18, textColor = "#FFFFFF" }) {
  const iso = height * 1.08;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: height * 0.32, whiteSpace: "nowrap" }}>
      <svg width={iso} height={iso} viewBox="0 0 100 100" fill="none" aria-hidden="true" style={{ display: "block", flexShrink: 0 }}>
        {/* anillo violeta abierto (gaps por donde cruza el eje) */}
        <circle cx="50" cy="50" r="33" fill="none" stroke={XNOD_VIOLET} strokeWidth="9" strokeDasharray="73 31" transform="rotate(-45 50 50)" />
        {/* eje diagonal con nodos (trazo de la X extendido) */}
        <line x1="16" y1="84" x2="84" y2="16" stroke={XNOD_VIOLET} strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="15" cy="85" r="8" fill={XNOD_VIOLET} />
        <circle cx="85" cy="15" r="8" fill={XNOD_VIOLET} />
        {/* segundo trazo de la X */}
        <line x1="34" y1="34" x2="66" y2="66" stroke="#F5F2EA" strokeWidth="7" strokeLinecap="round" />
      </svg>
      <span style={{ fontSize: height * 0.74, fontWeight: 700, letterSpacing: "0.1em", color: textColor }}>XNOD</span>
    </span>
  );
}

/* ============================================================
 *  1 · HERO — Propuesta de valor cristalina
 * ============================================================ */

function Hero() {
  return (
    <section style={{
      background: `linear-gradient(135deg, #121212 0%, #1A1A1A 55%, #2A2418 100%)`,
      color: "#fff",
      position: "relative",
      overflow: "hidden",
    }}>
      <div aria-hidden="true" style={{
        position: "absolute", top: -160, right: -160, width: 560, height: 560,
        borderRadius: "50%", background: `radial-gradient(closest-side, ${C.accent}33, transparent 70%)`,
        pointerEvents: "none",
      }}/>
      <div aria-hidden="true" style={{
        position: "absolute", bottom: -240, left: -200, width: 600, height: 600,
        borderRadius: "50%", background: "radial-gradient(closest-side, rgba(190,175,136,0.12), transparent 70%)",
        pointerEvents: "none",
      }}/>

      <div className="xnod-section" style={{ paddingTop: 96, paddingBottom: 96, position: "relative" }}>
        <div className="xnod-container">
          <FadeIn>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "8px 16px", borderRadius: 999, background: "rgba(255,255,255,0.10)", color: "#fff", fontSize: 12.5, fontWeight: 600, marginBottom: 28, letterSpacing: 1.2, border: "1px solid rgba(255,255,255,0.18)", textTransform: "uppercase" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: C.accentLight, display: "inline-block", boxShadow: `0 0 0 4px ${C.accent}33` }}/>
              Propuesta XNOD para la red CENTURY 21
            </div>

            <h1 className="xnod-h1" style={{ marginBottom: 28, maxWidth: 980, color: "#fff" }}>
              Tus asesores ya usan IA.<br/>
              <span style={{ color: C.accentLight }}>Falta que tu inmobiliaria tome el control.</span>
            </h1>

            <p className="xnod-lead" style={{ maxWidth: 760, marginBottom: 28, color: "rgba(255,255,255,0.92)", fontSize: 20 }}>
              <strong style={{ color: "#fff" }}>En 2 horas activamos a toda tu oficina en el uso productivo de IA</strong>, con casos reales del rubro: captación, tasación, respuesta a leads y marketing de propiedades. Tu equipo se va con todo el material de la charla cargado en un asistente de ChatGPT o Claude, listo para usar.
            </p>

            {/* Hero stats strip */}
            <div style={{
              display: "flex", flexWrap: "wrap", alignItems: "center", gap: 0,
              marginBottom: 32,
              padding: "16px 20px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.10)",
              borderRadius: 14,
              maxWidth: 680,
            }}>
              {[
                { num: "+1.000", label: "personas capacitadas" },
                { num: "8–12 h", label: "recuperadas por asesor / semana" },
                { num: "USD 750", label: "una vez, toda tu oficina" },
              ].map((s, i, arr) => (
                <div key={i} style={{
                  flex: "1 1 0",
                  paddingLeft: i === 0 ? 0 : 18,
                  paddingRight: i === arr.length - 1 ? 0 : 18,
                  borderLeft: i > 0 ? "1px solid rgba(255,255,255,0.12)" : "none",
                  minWidth: 110,
                }}>
                  <p style={{
                    fontSize: 22, fontWeight: 800, lineHeight: 1, marginBottom: 4,
                    background: `linear-gradient(135deg, ${C.accentLight}, ${C.accent})`,
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}>{s.num}</p>
                  <p style={{ fontSize: 11.5, color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>{s.label}</p>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center", marginBottom: 8 }}>
              <CTAPrimary>Reservar la activación</CTAPrimary>
              <a href="#como-lo-hacemos" className="xnod-cta-ghost">Ver qué aprendés</a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
 *  2 · PROBLEMA — Pain agitation
 * ============================================================ */

function Problema() {
  const sintomas = [
    {
      titulo: "Datos de clientes donde no deberían estar",
      texto: "Información de propietarios y compradores, valores de tasación y autorizaciones subiéndose a herramientas que nadie controla.",
      stat: "Riesgo de confianza y reputación",
    },
    {
      titulo: "Productividad dispareja entre asesores",
      texto: "Uno ya contesta el lead en segundos con IA. Otro tarda cuatro horas y la consulta se enfría. Esa brecha define quién capta.",
      stat: "Brecha entre asesores",
    },
    {
      titulo: "Cada uno con la herramienta que encontró",
      texto: "Sin prompts probados, sin criterio común, sin marco. La oficina no tiene un estándar de cómo se usa la IA.",
      stat: "Cero método común",
    },
  ];
  return (
    <Section bg={C.surface}>
      <FadeIn>
        <p className="xnod-eyebrow">El problema</p>
        <h2 className="xnod-h2" style={{ maxWidth: 920 }}>
          La IA ya entró a tu inmobiliaria.<br/>Sin permiso, sin reglas, sin criterio.
        </h2>
        <p className="xnod-lead" style={{ maxWidth: 820, marginBottom: 48 }}>
          Tus asesores ya usan ChatGPT para redactar avisos y contestar consultas. La pregunta no es si la usan; la usan. La pregunta es <strong style={{ color: C.primary }}>cómo</strong>, <strong style={{ color: C.primary }}>con qué datos de tus clientes</strong> y <strong style={{ color: C.primary }}>bajo qué reglas</strong>.
        </p>
      </FadeIn>

      <div className="xnod-grid-3">
        {sintomas.map((s, i) => (
          <FadeIn key={i} delay={i * 100}>
            <div style={{ background: C.white, padding: 28, borderRadius: 16, border: `1px solid ${C.border}`, height: "100%", display: "flex", flexDirection: "column" }}>
              <div style={{ width: 40, height: 40, background: C.accentSoft, color: C.primary, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, marginBottom: 18, fontSize: 16 }}>
                0{i + 1}
              </div>
              <h3 style={{ fontSize: 19, marginBottom: 12, color: C.primaryDeep, lineHeight: 1.3 }}>{s.titulo}</h3>
              <p style={{ color: C.textSecondary, fontSize: 15.5, marginBottom: 20, flex: 1 }}>{s.texto}</p>
              <div style={{
                fontSize: 12, fontWeight: 700, color: C.primaryDark, letterSpacing: 0.8,
                paddingTop: 16, borderTop: `1px solid ${C.border}`,
                textTransform: "uppercase",
              }}>{s.stat}</div>
            </div>
          </FadeIn>
        ))}
      </div>

      <FadeIn>
        <figure style={{
          marginTop: 80,
          padding: 0,
          maxWidth: 1080,
          marginLeft: "auto",
          marginRight: "auto",
        }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: 48,
            alignItems: "center",
          }} className="xnod-quote-grid">
            {/* Stat side */}
            <div style={{ textAlign: "center", position: "relative" }}>
              <div style={{
                fontSize: "clamp(72px, 10vw, 130px)",
                fontWeight: 800,
                lineHeight: 0.9,
                color: C.primary,
                letterSpacing: "-0.04em",
                marginBottom: 8,
                background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryDeep} 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                85%
              </div>
              <p style={{
                fontSize: 14,
                fontWeight: 700,
                color: C.primary,
                letterSpacing: 2,
                textTransform: "uppercase",
              }}>
                de los leads que se pierden
              </p>
            </div>

            {/* Quote side */}
            <div>
              <blockquote style={{
                margin: 0,
                fontSize: "clamp(20px, 2.4vw, 28px)",
                fontWeight: 500,
                lineHeight: 1.4,
                color: C.primaryDeep,
                letterSpacing: "-0.01em",
                marginBottom: 28,
              }}>
                <p style={{ marginBottom: 16 }}>
                  se caen por seguimiento inconsistente, <span style={{ color: C.textSecondary }}>no por falta de consultas: nadie contesta a tiempo, nadie recontacta, y la operación se enfría antes de la segunda llamada.</span>
                </p>
                <p style={{
                  fontWeight: 700,
                  color: C.primary,
                  fontSize: "clamp(24px, 2.8vw, 34px)",
                  lineHeight: 1.2,
                }}>
                  Eso es lo que ordenamos en una jornada.
                </p>
              </blockquote>

              <div style={{
                width: 60,
                height: 2,
                background: C.primary,
                marginBottom: 20,
              }}/>

              <figcaption style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Picture
                  src="fotos/alan-portrait"
                  alt="Alan Tapia"
                  width={52}
                  height={52}
                  style={{
                    width: 52, height: 52,
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: `2px solid ${C.primary}`,
                    flexShrink: 0,
                  }}
                />
                <div>
                  <p style={{ fontSize: 15, fontWeight: 700, color: C.primaryDeep, marginBottom: 2 }}>
                    Alan Tapia
                  </p>
                  <p style={{ fontSize: 12.5, color: C.textMuted, fontWeight: 500, letterSpacing: 0.3 }}>
                    Fundador de XNOD
                  </p>
                </div>
              </figcaption>
            </div>
          </div>
        </figure>
      </FadeIn>
    </Section>
  );
}

/* ============================================================
 *  3 · SOLUCIÓN — Qué es XNOD Activate
 * ============================================================ */

function Solucion() {
  return (
    <Section id="solucion" bg={C.white}>
      <div className="xnod-grid-2" style={{ alignItems: "center", gap: 56 }}>
        <FadeIn>
          <p className="xnod-eyebrow">La solución</p>
          <h2 className="xnod-h2">
            XNOD Activate ordena cómo tu inmobiliaria usa IA en una sola jornada.
          </h2>
          <p className="xnod-lead" style={{ marginBottom: 18 }}>
            Es una sesión de trabajo en vivo, no una charla. Alan Tapia trabaja con toda tu oficina en simultáneo, con casos y herramientas del negocio inmobiliario: captación, tasación, leads, portales y papeleo.
          </p>
          <p className="xnod-lead" style={{ marginBottom: 24 }}>
            Cada asesor se va con tareas reales resueltas con IA y un marco claro de qué se sube, qué no y bajo qué reglas.
          </p>

          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {[
              "Activación masiva: broker, gerentes y asesores en simultáneo, sin importar el tamaño de la oficina.",
              "100% inmobiliaria: cada ejemplo está armado sobre captación, tasación, leads y marketing de propiedades.",
              "Termina con infraestructura entregada, no con un PDF.",
            ].map((item, i) => (
              <li key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 12, fontSize: 15.5 }}>
                <div style={{ flexShrink: 0, marginTop: 2, color: C.primary }}><IconCheck color={C.primary} /></div>
                <span style={{ color: C.textPrimary }}>{item}</span>
              </li>
            ))}
          </ul>
        </FadeIn>

        <FadeIn delay={150}>
          {/* Card visual: comparación "no es / es" */}
          <div style={{ display: "grid", gap: 16 }}>
            <div style={{ padding: 24, borderRadius: 14, background: "#FAFAFA", border: `1px solid #E5E5E5` }}>
              <p style={{ fontSize: 12, fontWeight: 700, color: "#888", letterSpacing: 1.2, marginBottom: 14 }}>NO ES</p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, fontSize: 14, color: "#666" }}>
                {[
                  "Una charla teórica de PowerPoint",
                  "Un curso online que tu equipo verá \"después\"",
                  "Material genérico que no habla de captación ni de portales",
                  "Diapositivas que se olvidan en una semana",
                  "Una suscripción que vence o se renueva",
                  "Capacitación técnica solo para programadores",
                  "Un consultor que entra, presenta y se va",
                ].map((item, i) => (
                  <li key={i} style={{ display: "flex", gap: 10, marginBottom: 8, alignItems: "flex-start" }}>
                    <div style={{ flexShrink: 0, marginTop: 2, opacity: 0.7 }}><IconX /></div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ padding: 28, borderRadius: 16, background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryDeep} 100%)`, color: "#fff", boxShadow: `0 12px 40px ${C.primary}33` }}>
              <p style={{ fontSize: 12, fontWeight: 700, color: "#fff", letterSpacing: 1.5, marginBottom: 14 }}>SÍ ES</p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, fontSize: 14.5, color: "rgba(255,255,255,0.95)" }}>
                {[
                  "Trabajo práctico: cada asesor resuelve tareas reales en vivo",
                  "Hecho sobre tu operación real, no ejemplos genéricos",
                  "El material de la charla cargado en ChatGPT o Claude, listo para tu equipo",
                  "Kit de prompts inmobiliarios listos para copiar y usar",
                  "Grupo de WhatsApp Inmobiliarios AI con novedades cada semana",
                  "Examen + certificación individual, con reporte a la dirección",
                  "Método ya aplicado en Mercedes-Benz, Banco de Panamá, Isuzu",
                ].map((item, i) => (
                  <li key={i} style={{ display: "flex", gap: 10, marginBottom: 8, alignItems: "flex-start" }}>
                    <div style={{ flexShrink: 0, marginTop: 2 }}><IconCheck color="#fff" /></div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}

/* ============================================================
 *  4 · CÓMO LO HACEMOS — Método de 4 etapas (NUEVA)
 * ============================================================ */

function ComoLoHacemos() {
  const steps = [
    {
      num: "01",
      label: "BLOQUE 1 · FUNDAMENTOS · ~20 MIN",
      titulo: "Entender qué es (y qué no es) la IA",
      texto: "Arrancamos por los fundamentos, con ejemplos del día a día de una inmobiliaria: qué puede resolver, qué no, y por qué no hay que tenerle miedo ni esperar magia. Todo el equipo parte del mismo piso, del asesor que ya la usa al que nunca la tocó.",
      output: "Fundamentos claros",
    },
    {
      num: "02",
      label: "BLOQUE 2 · CÓMO PEDIRLE · ~30 MIN",
      titulo: "Cómo hacer que haga lo que le pedimos",
      texto: "Aprendemos a darle instrucciones (prompts) claras para que devuelva lo que necesitás a la primera: un aviso, una respuesta a un cliente, el borrador de una tasación. La diferencia entre pelearla y que salga bien está en cómo se le pide.",
      output: "Kit de prompts inmobiliarios",
    },
    {
      num: "03",
      label: "BLOQUE 3 · QUE TRABAJE SOLA · ~30 MIN",
      titulo: "Cómo hacer que trabaje para vos",
      texto: "Pasamos de pedirle cosas de a una a que la IA trabaje en tu lugar: seguimientos que se mandan solos, un asistente que responde consultas y tareas que se resuelven sin que estés encima. Siempre con criterio de qué datos usar y qué no.",
      output: "Un asistente que trabaja solo",
    },
    {
      num: "04",
      label: "BLOQUE 4 · EJEMPLOS · ~40 MIN",
      titulo: "Tu inmobiliaria, funcionando con IA",
      texto: "Cada área trabaja en vivo sus propias tareas: Comercial (captación, tasación, leads), Operaciones (documentación, CRM, coordinación) y Marketing (avisos, portales, redes). No es hacer cosas nuevas: es hacer lo mismo de siempre en una fracción del tiempo. El equipo sale produciendo, no tomando notas.",
      output: "Un flujo listo por área",
    },
  ];

  return (
    <Section id="como-lo-hacemos" bg={C.surface}>
      <FadeIn>
        <p className="xnod-eyebrow">Qué vas a aprender</p>
        <h2 className="xnod-h2" style={{ maxWidth: 880 }}>
          Dos horas, cuatro bloques, un equipo que sale produciendo.
        </h2>
        <p className="xnod-lead" style={{ maxWidth: 760, marginBottom: 56 }}>
          La activación tiene una progresión clara: entender la IA, aprender a pedirle bien, lograr que trabaje para vos y aplicarla al trabajo real de tu inmobiliaria. Cada bloque termina con algo que tu equipo se lleva puesto. El grueso del tiempo son manos a la obra.
        </p>
      </FadeIn>

      <div style={{ display: "grid", gap: 16 }}>
        {steps.map((step, i) => (
          <FadeIn key={i} delay={i * 100}>
            <div className="xnod-step">
              <div style={{
                fontSize: 56, fontWeight: 800, color: C.primary,
                lineHeight: 1, fontVariantNumeric: "tabular-nums",
              }}>{step.num}</div>

              <div>
                <p style={{ fontSize: 12, fontWeight: 700, color: C.primaryDark, letterSpacing: 1.5, marginBottom: 8, textTransform: "uppercase" }}>{step.label}</p>
                <h3 className="xnod-h3" style={{ marginBottom: 8, fontSize: 22 }}>{step.titulo}</h3>
                <p style={{ color: C.textSecondary, fontSize: 15.5, lineHeight: 1.65 }}>{step.texto}</p>
              </div>

              <div style={{
                background: C.white,
                color: C.primaryDark,
                padding: "10px 16px",
                borderRadius: 999,
                fontSize: 13,
                fontWeight: 600,
                whiteSpace: "nowrap",
                border: `1.5px solid ${C.primary}`,
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                alignSelf: "start",
              }}>
                <IconArrowRight />
                {step.output}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}

/* ============================================================
 *  5 · IMPACTO — Casos reales con resultados
 * ============================================================ */

/* ============================================================
 *  4c · TESTIMONIALES — Voz de clientes
 * ============================================================ */

function Testimoniales() {
  const quotes = [
    {
      quote: "Alan trajo claridad sobre cómo usar IA en el trabajo diario de una inmobiliaria: captación, tasaciones y seguimiento de clientes. Lo recomendamos a cualquier corredor que quiera dar el paso.",
      autor: "Autoridades de CUCICBA",
      empresa: "Colegio Único de Corredores Inmobiliarios de CABA",
      iniciales: "CU",
      destacado: true,
    },
    {
      quote: "Una activación muy enfocada, sin perder tiempo en abstracciones. Cada minuto agregó algo concreto que nuestros matriculados pudieron aplicar en su operación al día siguiente.",
      autor: "Presidencia del CPI",
      empresa: "Consejo Profesional Inmobiliario",
      iniciales: "CP",
      destacado: true,
    },
    {
      quote: "Alan dio una conferencia excelente. Muy clara, muy aplicada. Después de escucharlo, todos en el salón nos quedamos hablando de cómo aplicar la IA a nuestro trabajo.",
      autor: "Germán López",
      empresa: "Presidente de la Unión de Parlamentarios",
      iniciales: "GL",
    },
    {
      quote: "Una gran charla, muy enfocada en hacer y aportar valor real. No fue teoría: fue una activación con casos concretos que pudimos llevarnos a nuestros equipos al día siguiente.",
      autor: "Germán Daleffe",
      empresa: "Director de Carrera, Instituto Cervantes",
      iniciales: "GD",
    },
  ];

  return (
    <Section id="testimoniales" bg={C.surface}>
      <FadeIn>
        <p className="xnod-eyebrow">Testimoniales</p>
        <h2 className="xnod-h2" style={{ maxWidth: 880 }}>
          El sector inmobiliario ya lo vivió.
        </h2>
        <p className="xnod-lead" style={{ maxWidth: 760, marginBottom: 56 }}>
          CUCICBA y CPI, los colegios que nuclean a los corredores, ya invitaron a XNOD, junto con cámaras e instituciones de otros rubros. Ahora lo llevamos puertas adentro de tu franquicia Century 21.
        </p>
      </FadeIn>

      <div className="xnod-grid-2" style={{ gap: 20 }}>
        {quotes.map((t, i) => (
          <FadeIn key={i} delay={i * 80}>
            <article style={{
              padding: 0,
              background: C.white,
              borderRadius: 20,
              border: t.destacado ? `1.5px solid ${C.accent}` : `1px solid ${C.border}`,
              height: "100%",
              display: "flex",
              flexDirection: "column",
              position: "relative",
              overflow: "hidden",
              boxShadow: `0 4px 20px rgba(140, 122, 78, 0.06)`,
              transition: "transform 0.25s ease, box-shadow 0.25s ease",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = `0 14px 32px rgba(140, 122, 78, 0.12)`; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = `0 4px 20px rgba(140, 122, 78, 0.06)`; }}
            >
              {/* Top stripe with stars */}
              <div style={{
                background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryDeep} 100%)`,
                padding: "18px 28px",
                color: "#fff",
                display: "flex", alignItems: "center", justifyContent: "space-between",
              }}>
                <div style={{ display: "flex", gap: 3 }}>
                  {[1,2,3,4,5].map(n => (
                    <svg key={n} width="14" height="14" viewBox="0 0 24 24" fill={C.accentLight} aria-hidden="true">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, color: C.accentLight }}>
                  {t.destacado ? "DESTACADO · INMOBILIARIO" : "TESTIMONIO"}
                </span>
              </div>

              <div style={{ padding: "28px 28px 24px", flex: 1, display: "flex", flexDirection: "column" }}>
                <p style={{
                  fontSize: 16,
                  lineHeight: 1.55,
                  color: C.primaryDeep,
                  fontWeight: 500,
                  marginBottom: 28,
                  flex: 1,
                }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 14, paddingTop: 20, borderTop: `1px solid ${C.border}` }}>
                  <div style={{
                    width: 44, height: 44,
                    borderRadius: "50%",
                    background: `linear-gradient(135deg, ${C.primary}, ${C.primaryDeep})`,
                    color: "#fff",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontWeight: 700, fontSize: 14,
                    flexShrink: 0,
                  }}>
                    {t.iniciales}
                  </div>
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 700, color: C.primaryDeep }}>{t.autor}</p>
                    <p style={{ fontSize: 12.5, color: C.textMuted, fontWeight: 500 }}>{t.empresa}</p>
                  </div>
                </div>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}

/* ============================================================
 *  4b · IMPACTO DIRECTO A TU EMPRESA — Aggregated benefits
 * ============================================================ */

function ImpactoDirecto() {
  const items = [
    { icon: <IconUsers />, area: "TU EQUIPO", titulo: "Asesores con criterio común", texto: "Broker, gerentes y asesores con el mismo marco. Cero brecha entre quien ya usa IA y quien nunca la tocó." },
    { icon: <IconTarget />, area: "TUS CLIENTES", titulo: "Datos protegidos con reglas claras", texto: "Definimos qué información de propietarios, compradores e inquilinos se sube y qué no. Cero datos sensibles flotando." },
    { icon: <IconClock />, area: "TU PRODUCTIVIDAD", titulo: "8 a 12 horas por asesor / semana", texto: "Tareas que tomaban horas resueltas en minutos. Ese tiempo vuelve a captación y cierre." },
    { icon: <IconBot />, area: "TU OPERACIÓN", titulo: "Un asistente con el material de la charla", texto: "Cargamos el contenido en ChatGPT o Claude, según lo que use tu equipo. Redacta avisos, contesta consultas y resume documentación." },
    { icon: <IconAward />, area: "TU MARCA", titulo: "Material listo para mostrar", texto: "Casos reales de tu oficina para redes, prensa y para posicionar tu inmobiliaria dentro de la red." },
    { icon: <IconSpark />, area: "TU TALENTO", titulo: "Asesores que ven inversión en ellos", texto: "Capacitación + certificado individual. Un equipo que se queda y atrae a los mejores." },
    { icon: <IconWhatsapp />, area: "TU CONTINUIDAD", titulo: "Soporte que sigue", texto: "Grupo de WhatsApp Inmobiliarios AI con contenido nuevo cada semana. El material y el asistente quedan para tu equipo." },
    { icon: <IconPhone />, area: "TU INVERSIÓN", titulo: "USD 750 fijo, una sola vez", texto: "Sin niveles ocultos, sin renovaciones. Un solo paquete con todo." },
  ];

  return (
    <Section bg={C.surface}>
      <FadeIn>
        <p className="xnod-eyebrow">Beneficios concretos</p>
        <h2 className="xnod-h2" style={{ maxWidth: 880 }}>
          8 cosas que cambian en tu inmobiliaria el día después.
        </h2>
        <p className="xnod-lead" style={{ maxWidth: 760, marginBottom: 48 }}>
          Cada activación termina dejando ocho cambios medibles que tu equipo y tu operación notan desde la primera semana.
        </p>
      </FadeIn>

      <div className="xnod-grid-include">
        {items.map((item, i) => (
          <FadeIn key={i} delay={i * 50}>
            <div style={{
              background: C.white,
              padding: 24,
              borderRadius: 14,
              border: `1px solid ${C.border}`,
              height: "100%",
              display: "flex",
              flexDirection: "column",
              transition: "transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease",
              position: "relative",
              overflow: "hidden",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = `0 12px 30px rgba(140, 122, 78, 0.14)`; e.currentTarget.style.borderColor = `${C.primary}40`; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = C.border; }}
            >
              <div aria-hidden="true" style={{
                position: "absolute", top: -20, right: -20, width: 80, height: 80,
                borderRadius: "50%", background: `${C.primary}10`,
                pointerEvents: "none",
              }}/>
              <div style={{
                width: 44, height: 44,
                background: `linear-gradient(135deg, ${C.primary}, ${C.primaryDeep})`,
                color: "#fff", borderRadius: 10,
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: 16, position: "relative",
              }}>
                {item.icon}
              </div>
              <p style={{ fontSize: 11, fontWeight: 700, color: C.primaryDark, letterSpacing: 1.2, marginBottom: 8 }}>{item.area}</p>
              <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: C.primaryDeep, lineHeight: 1.3 }}>{item.titulo}</h3>
              <p style={{ color: C.textSecondary, fontSize: 14, lineHeight: 1.55 }}>{item.texto}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}

function Impacto() {
  const casos = [
    {
      industria: "Comercial · Respuesta a leads",
      titulo: "Del lead que se enfría al lead que se agenda",
      antes: "Una consulta entraba por ZonaProp y el asesor la contestaba varias horas después, cuando el comprador ya había escrito a otras tres inmobiliarias.",
      despues: "La IA responde en segundos con los datos de la ficha y ofrece coordinar la visita. El asesor entra a cerrar, no a contestar tarde.",
      metric: "4 h → 2 min",
      metricLabel: "en la primera respuesta al lead",
    },
    {
      industria: "Comercial · Tasación / ACM",
      titulo: "El análisis comparativo que gana la captación",
      antes: "Armar el ACM con comparables, promedios y el fundamento del valor tomaba dos o tres horas. A veces llegaba tarde a la listing presentation.",
      despues: "La IA arma el borrador del análisis comparativo y redacta el fundamento del valor. El tasador valida el precio final y llega primero, con mejor material.",
      metric: "3 h → 25 min",
      metricLabel: "por tasación; el tasador decide el precio",
    },
    {
      industria: "Marketing · Avisos y portales",
      titulo: "Un aviso que vende, en los tres portales a la vez",
      antes: "Redactar un buen aviso y adaptarlo a ZonaProp, Argenprop y Mercado Libre llevaba media hora por propiedad. Muchas fichas quedaban con la lista fría de características.",
      despues: "La IA redacta el aviso con gancho y lo adapta al formato de cada portal. Publicar en tres cuesta lo que antes costaba uno.",
      metric: "30 min → 3 min",
      metricLabel: "por aviso, listo para los 3 portales",
    },
  ];
  return (
    <Section id="impacto" bg={C.white}>
      <FadeIn>
        <p className="xnod-eyebrow">Impacto</p>
        <h2 className="xnod-h2" style={{ maxWidth: 880 }}>
          Esto es lo que pasa cuando una inmobiliaria activa IA en serio.
        </h2>
        <p className="xnod-lead" style={{ maxWidth: 720, marginBottom: 56 }}>
          Tres tareas del día a día que hoy se pagan caro en horas de asesor. La IA es el copiloto del equipo comercial, nunca el piloto automático: acelera la tasación, no decide el precio.
        </p>
      </FadeIn>

      <div className="xnod-grid-3">
        {casos.map((c, i) => (
          <FadeIn key={i} delay={i * 100}>
            <article style={{
              background: C.white,
              borderRadius: 16,
              border: `1px solid ${C.border}`,
              borderTop: `4px solid ${C.primary}`,
              padding: 28,
              height: "100%",
              display: "flex",
              flexDirection: "column",
              boxShadow: `0 4px 20px rgba(140, 122, 78, 0.06)`,
            }}>
              <p style={{ fontSize: 11.5, fontWeight: 700, color: C.primary, letterSpacing: 1.2, marginBottom: 14, textTransform: "uppercase" }}>
                {c.industria}
              </p>
              <h3 style={{ fontSize: 19, marginBottom: 18, color: C.primaryDeep, lineHeight: 1.3 }}>{c.titulo}</h3>

              <div style={{ marginBottom: 14, paddingBottom: 14, borderBottom: `1px solid ${C.border}` }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: C.textMuted, letterSpacing: 1, marginBottom: 4 }}>ANTES</p>
                <p style={{ color: C.textSecondary, fontSize: 14, lineHeight: 1.55 }}>{c.antes}</p>
              </div>

              <div style={{ marginBottom: 22, flex: 1 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: C.primary, letterSpacing: 1, marginBottom: 4 }}>DESPUÉS</p>
                <p style={{ color: C.textPrimary, fontSize: 14, lineHeight: 1.55, fontWeight: 500 }}>{c.despues}</p>
              </div>

              <div style={{
                padding: 18,
                background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryDeep} 100%)`,
                color: "#fff",
                borderRadius: 12,
                textAlign: "center",
              }}>
                <p style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.1, marginBottom: 6, letterSpacing: "-0.01em" }}>{c.metric}</p>
                <p style={{ fontSize: 12.5, opacity: 0.9, fontWeight: 500 }}>{c.metricLabel}</p>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}

/* ============================================================
 *  7 · DIFERENCIADOR — El material cargado en tu herramienta
 * ============================================================ */

function Diferenciador() {
  return (
    <Section bg={C.white}>
      <div className="xnod-grid-2" style={{ alignItems: "center", gap: 56 }}>
        <FadeIn>
          <p className="xnod-eyebrow">Diferenciador clave</p>
          <h2 className="xnod-h2">
            Otros te dan una capacitación.<br/>Nosotros dejamos un sistema.
          </h2>
          <p className="xnod-lead" style={{ marginBottom: 18 }}>
            La mayoría de las capacitaciones se diluyen en una semana. La nuestra deja todo el material de la charla cargado en un asistente de ChatGPT o Claude, en la herramienta que tu equipo ya usa. Le piden un aviso, una tasación o un mensaje de seguimiento cuando quieran.
          </p>
          <p className="xnod-lead" style={{ marginBottom: 18 }}>
            Y sumás a tu equipo al grupo de WhatsApp de Inmobiliarios AI: prompts, herramientas y novedades de IA aplicadas al rubro, cada semana.
          </p>
          <p style={{ fontSize: 20, fontWeight: 700, color: C.primary, marginTop: 24, lineHeight: 1.4 }}>
            No vendemos formación que se olvida.<br/>Dejamos infraestructura que se usa.
          </p>
        </FadeIn>

        <FadeIn delay={150}>
          <div style={{ background: C.surfaceCard, padding: 28, borderRadius: 20, border: `1px solid ${C.border}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20, paddingBottom: 16, borderBottom: `1px solid ${C.border}` }}>
              <div style={{ width: 44, height: 44, background: `linear-gradient(135deg, ${C.primary}, ${C.primaryDeep})`, color: "#fff", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <IconBot />
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.primaryDeep }}>Asistente IA · Tu Inmobiliaria</div>
                <div style={{ fontSize: 12, color: C.success, display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: C.success, display: "inline-block" }}/>
                  Cargado con el material de la charla
                </div>
              </div>
            </div>
            <ChatBubble side="user">Necesito el aviso de un 3 ambientes en Palermo para publicar en ZonaProp.</ChatBubble>
            <ChatBubble side="bot">Tomo la ficha de la propiedad y armo un aviso con gancho y llamado a la acción, optimizado para búsqueda. ¿Lo adapto también al formato de Argenprop y Mercado Libre?</ChatBubble>
            <ChatBubble side="user">Sí, los tres.</ChatBubble>
            <ChatBubble side="bot" loading>Redactando los tres avisos…</ChatBubble>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}

function ChatBubble({ side, children, loading }) {
  const isUser = side === "user";
  return (
    <div style={{ display: "flex", justifyContent: isUser ? "flex-end" : "flex-start", marginBottom: 10 }}>
      <div style={{
        maxWidth: "85%",
        padding: "10px 14px",
        background: isUser ? C.primary : C.white,
        color: isUser ? "#fff" : C.textPrimary,
        borderRadius: 14,
        borderBottomRightRadius: isUser ? 4 : 14,
        borderBottomLeftRadius: isUser ? 14 : 4,
        fontSize: 14,
        lineHeight: 1.45,
        border: isUser ? "none" : `1px solid ${C.border}`,
        fontStyle: loading ? "italic" : "normal",
        opacity: loading ? 0.75 : 1,
      }}>
        {children}
      </div>
    </div>
  );
}

/* ============================================================
 *  8 · POR QUÉ XNOD — Autoridad
 * ============================================================ */

function PorQueXNOD() {
  const stats = [
    { num: "+1.000", label: "personas capacitadas" },
    { num: "+50", label: "empresas implementando IA" },
    { num: "3", label: "áreas activadas: comercial · ops · marketing" },
    { num: "+10 años", label: "construyendo tecnología para empresas" },
  ];

  const pillars = [
    {
      icon: <IconBot />,
      titulo: "Venimos de implementar, no de enseñar",
      texto: "No somos una academia. Construimos software con IA todos los días. Cuando llegamos a tu oficina, llegamos con cicatrices, no con teoría.",
    },
    {
      icon: <IconAward />,
      titulo: "Trabajamos con instituciones serias",
      texto: "Mercedes-Benz, Banco de Panamá e Isuzu nos confiaron sus procesos. Ese nivel de exigencia se traslada a tu activación.",
    },
    {
      icon: <IconSpark />,
      titulo: "Método de élite, formato accesible",
      texto: "El mismo método que usamos en proyectos de gran escala, condensado en una jornada de 2 horas para toda tu oficina.",
    },
  ];

  const credentials = [
    "Lidera proyectos de IA en Mercedes-Benz, Banco de Panamá e Isuzu. Empresas que no contratan a cualquiera.",
    "Más de 10 años haciendo software a medida para empresas exigentes en Argentina, Brasil, México, Chile, Colombia, Estados Unidos y España.",
    "No es un curso pregrabado ni un consultor que pasa una sola vez: está en la sala, en vivo, con tu equipo.",
  ];

  const historia = "Alan empezó hace más de diez años haciendo software a medida para empresas. Vio de primera mano el caos que genera la IA mal usada y armó XNOD para ordenarlo. Hoy implementa IA en compañías de toda Latinoamérica y dicta cada activación él mismo.";

  return (
    <Section id="por-que-xnod" bg={C.primaryNight} style={{ color: "#fff", position: "relative", overflow: "hidden" }}>
      <div aria-hidden="true" style={{
        position: "absolute", top: -160, right: -160, width: 480, height: 480,
        borderRadius: "50%", background: `radial-gradient(closest-side, ${C.primary}55, transparent 70%)`,
        pointerEvents: "none",
      }}/>
      <div aria-hidden="true" style={{
        position: "absolute", bottom: -200, left: -200, width: 520, height: 520,
        borderRadius: "50%", background: `radial-gradient(closest-side, ${C.accent}33, transparent 70%)`,
        pointerEvents: "none",
      }}/>

      <FadeIn>
        <p className="xnod-eyebrow xnod-eyebrow-light">Por qué con XNOD</p>
        <h2 className="xnod-h2" style={{ maxWidth: 880, color: "#fff" }}>
          La IA en tu inmobiliaria no la activa cualquiera.
        </h2>
        <p className="xnod-lead" style={{ maxWidth: 820, marginBottom: 64, color: "rgba(255,255,255,0.85)" }}>
          Somos una fábrica de software y consultora en inteligencia artificial. No es una capacitación armada para vender. Es la puerta de entrada al método con el que ya transformamos empresas en Latinoamérica, Estados Unidos y España.
        </p>
      </FadeIn>

      {/* Stats row */}
      <FadeIn>
        <div className="xnod-stats-grid" style={{ marginBottom: 72 }}>
          {stats.map((s, i) => (
            <div key={i} style={{
              padding: "28px 24px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.10)",
              borderRadius: 16,
              textAlign: "center",
            }}>
              <p style={{
                fontSize: "clamp(36px, 5vw, 56px)",
                fontWeight: 800,
                lineHeight: 1,
                marginBottom: 10,
                background: `linear-gradient(135deg, ${C.accentLight} 0%, ${C.accent} 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                letterSpacing: "-0.02em",
              }}>
                {s.num}
              </p>
              <p style={{ fontSize: 12.5, color: "rgba(255,255,255,0.7)", fontWeight: 500, letterSpacing: 0.3 }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </FadeIn>

      {/* 3 pilares */}
      <div className="xnod-grid-3" style={{ marginBottom: 72 }}>
        {pillars.map((p, i) => (
          <FadeIn key={i} delay={i * 100}>
            <div style={{
              padding: 32,
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.10)",
              borderRadius: 16,
              height: "100%",
              transition: "transform 0.25s ease, border-color 0.25s ease",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.borderColor = `${C.accentLight}66`; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.10)"; }}
            >
              <div style={{
                width: 52, height: 52,
                background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryDeep} 100%)`,
                color: "#fff",
                borderRadius: 12,
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: 20,
                boxShadow: `0 8px 20px ${C.primary}44`,
              }}>
                {p.icon}
              </div>
              <h3 style={{ fontSize: 18, marginBottom: 12, color: "#fff", fontWeight: 600 }}>{p.titulo}</h3>
              <p style={{ color: "rgba(255,255,255,0.78)", fontSize: 14.5, lineHeight: 1.6 }}>{p.texto}</p>
            </div>
          </FadeIn>
        ))}
      </div>

      {/* Logos clientes */}
      <FadeIn>
        <div style={{
          padding: "28px 0", marginBottom: 72,
          borderTop: "1px solid rgba(255,255,255,0.18)",
          borderBottom: "1px solid rgba(255,255,255,0.18)",
        }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: C.accentLight, letterSpacing: 2, marginBottom: 18, textAlign: "center" }}>
            EMPRESAS QUE NOS CONFIARON SUS PROCESOS
          </p>
          <div style={{
            display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 36,
          }}>
            {["Mercedes-Benz", "Banco de Panamá", "Isuzu", "+ Retail", "+ Fintech", "+ Inmobiliario"].map((nombre, i) => (
              <div key={i} style={{ color: "rgba(255,255,255,0.85)", fontSize: 17, fontWeight: 600, letterSpacing: 0.4 }}>
                {nombre}
              </div>
            ))}
          </div>
        </div>
      </FadeIn>

      {/* Speaker featured — Alan */}
      <FadeIn>
        <div className="xnod-speaker-card" style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)",
          padding: 0,
          borderRadius: 24,
          border: "1px solid rgba(255,255,255,0.15)",
          overflow: "hidden",
          maxWidth: 1080,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr",
        }}>
          <div style={{
            position: "relative",
            aspectRatio: "1/1",
            background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryDeep} 100%)`,
            overflow: "hidden",
          }}>
            <Picture
              src="fotos/alan-portrait"
              alt="Alan Tapia, fundador de XNOD"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            <div style={{
              position: "absolute", inset: 0,
              background: `linear-gradient(180deg, transparent 60%, rgba(18,18,18,0.7) 100%)`,
              pointerEvents: "none",
            }}/>
          </div>
          <div style={{ padding: "36px 32px" }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: C.accentLight, letterSpacing: 2, marginBottom: 12 }}>
              QUIEN DICTA CADA ACTIVACIÓN
            </p>
            <h3 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 800, color: "#fff", marginBottom: 8, letterSpacing: "-0.02em" }}>
              Alan Tapia
            </h3>
            <p style={{ fontSize: 15, color: C.accentLight, fontWeight: 600, marginBottom: 20, letterSpacing: 0.3 }}>
              Fundador de XNOD
            </p>

            <p style={{
              fontSize: 15.5,
              lineHeight: 1.6,
              color: "rgba(255,255,255,0.88)",
              marginBottom: 24,
              fontWeight: 400,
            }}>
              {historia}
            </p>

            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {credentials.map((cred, i) => (
                <li key={i} style={{
                  display: "flex", gap: 12, alignItems: "flex-start",
                  marginBottom: 12, fontSize: 14.5,
                  color: "rgba(255,255,255,0.92)",
                  lineHeight: 1.45,
                }}>
                  <div style={{ flexShrink: 0, marginTop: 4, color: C.accentLight }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <circle cx="12" cy="12" r="4"/>
                    </svg>
                  </div>
                  <span>{cred}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}

/* ============================================================
 *  9 · EVENTOS ANTERIORES — Galería
 * ============================================================ */

function EventosAnteriores() {
  const eventos = [
    { src: "fotos/event-1.jpg", caption: "Aceleración de startups", meta: "Taller · Buenos Aires" },
    { src: "fotos/event-3.jpg", caption: "Uso de IA en empresas", meta: "Charla · San Pedro" },
    { src: "fotos/event-4.jpg", caption: "IA aplicada a cadenas gastronómicas", meta: "Capacitación corporativa" },
    { src: "fotos/event-5.jpg", caption: "Aceleradora Sparklab", meta: "Programa de aceleración" },
    { src: "fotos/event-6.jpg", caption: "Charla de negocios", meta: "Conferencia · San Pedro" },
    { src: "fotos/event-7.jpg", caption: "El impacto real de la IA", meta: "Invitado principal" },
    { src: "fotos/event-2014.jpg", caption: "Entrevista en podcast", meta: "Negocios · Internacional" },
    { src: "fotos/event-startup-nicho.jpg", caption: "Cómo crear una startup en un nicho", meta: "Conferencia · Inmobiliario" },
  ];
  return (
    <Section bg={C.white}>
      <FadeIn>
        <p className="xnod-eyebrow">En escenario</p>
        <h2 className="xnod-h2" style={{ maxWidth: 880 }}>
          Donde compartimos lo que implementamos.
        </h2>
        <p className="xnod-lead" style={{ maxWidth: 760, marginBottom: 48 }}>
          Conferencias, paneles, podcasts y capacitaciones sobre IA aplicada a los negocios. Esto es lo que hacemos además de implementar IA en empresas.
        </p>
      </FadeIn>

      <div className="xnod-grid-gallery">
        {eventos.map((ev, i) => (
          <FadeIn key={i} delay={i * 50}>
            <article
              style={{
                borderRadius: 16,
                overflow: "hidden",
                border: `1px solid ${C.border}`,
                background: C.white,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow = `0 12px 30px rgba(140, 122, 78, 0.14)`;
                e.currentTarget.style.borderColor = `${C.primary}40`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.borderColor = C.border;
              }}
            >
              <div style={{ aspectRatio: "4/3", overflow: "hidden", background: C.surfaceCard }}>
                <Picture
                  src={ev.src}
                  alt={ev.caption}
                  width={320}
                  height={240}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>
              <div style={{ padding: "16px 20px" }}>
                <p style={{ fontSize: 15, fontWeight: 600, color: C.primaryDeep, lineHeight: 1.35, marginBottom: 4 }}>{ev.caption}</p>
                <p style={{ fontSize: 12.5, color: C.textMuted, fontWeight: 500, letterSpacing: 0.2 }}>{ev.meta}</p>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}

/* ============================================================
 *  10 · PARA QUIÉN ES — Qualification
 * ============================================================ */

function ParaQuienEs() {
  const si = [
    "Tenés una oficina de 5 a 100+ personas entre broker, gerentes y asesores",
    "Querés ordenar el uso de IA antes de que se te vaya de las manos",
    "Buscás un primer paso concreto, no un curso teórico",
    "Querés que tus asesores capten y cierren más rápido",
    "Te importa proteger los datos de propietarios y compradores con un marco claro",
    "Buscás cerrar la brecha entre los asesores que ya usan IA y los que no",
  ];
  const no = [
    "Buscás capacitación técnica para programadores",
    "Querés un programa de varios meses de duración",
    "Tu equipo aún no usa portales ni CRM en su día a día",
    "Querés que XNOD opere por vos la oficina",
    "Necesitás integrar la IA con tu CRM o 21ONLINE (eso es otro alcance)",
    "Buscás solo material grabado para enviar al equipo",
  ];
  return (
    <Section bg={C.surface}>
      <FadeIn>
        <p className="xnod-eyebrow" style={{ textAlign: "center" }}>Para quién es</p>
        <h2 className="xnod-h2" style={{ textAlign: "center" }}>
          ¿Esto es para mi inmobiliaria?
        </h2>
      </FadeIn>

      <div className="xnod-grid-2" style={{ marginTop: 40 }}>
        <FadeIn>
          <div style={{ background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryDeep} 100%)`, padding: 32, borderRadius: 20, height: "100%", color: "#fff", boxShadow: `0 12px 40px ${C.primary}33` }}>
            <h3 style={{ fontSize: 20, marginBottom: 24, color: "#fff" }}>Esta activación es para vos si:</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {si.map((item, i) => (
                <li key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 16 }}>
                  <div style={{ flexShrink: 0, marginTop: 2, color: C.accentLight }}><IconCheck color={C.accentLight} /></div>
                  <span style={{ color: "rgba(255,255,255,0.95)", fontSize: 16 }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div style={{ background: C.white, padding: 32, borderRadius: 20, border: `1px solid ${C.border}`, height: "100%" }}>
            <h3 style={{ fontSize: 20, marginBottom: 24, color: C.textSecondary }}>No es para vos si:</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {no.map((item, i) => (
                <li key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 16 }}>
                  <div style={{ flexShrink: 0, marginTop: 2 }}><IconX /></div>
                  <span style={{ color: C.textSecondary, fontSize: 16 }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}

/* ============================================================
 *  11 · MARKETING PARA TU MARCA
 * ============================================================ */

function MarketingMarca() {
  return (
    <Section bg={C.white}>
      <div className="xnod-grid-2" style={{ alignItems: "center", gap: 56 }}>
        <FadeIn>
          <p className="xnod-eyebrow">Complemento opcional · +USD 200</p>
          <h2 className="xnod-h2">
            Una inmobiliaria que invierte en IA tiene algo para mostrar.
          </h2>
          <p className="xnod-lead" style={{ marginBottom: 16 }}>
            La activación no es solo capacitación. Es contenido para que tu oficina se posicione frente a propietarios, compradores y frente a la propia red Century 21.
          </p>
          <p className="xnod-lead" style={{ marginBottom: 24 }}>
            Con la cobertura audiovisual opcional (+USD 200), viene un fotógrafo y un camarógrafo a grabar toda la jornada: te llevás fotos y video listos para redes, presentaciones de captación y prensa.
          </p>
          <p style={{ fontSize: 18, fontWeight: 600, color: C.primary }}>
            Pasás de "estamos viendo lo de la IA" a "ya la estamos aplicando con un equipo profesional". Eso capta: a propietarios, a compradores y a los mejores asesores.
          </p>
        </FadeIn>

        <FadeIn delay={150}>
          <div style={{ background: C.surfaceCard, borderRadius: 20, padding: 36, border: `1px solid ${C.border}` }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: C.primaryDark, letterSpacing: 1.5, marginBottom: 20 }}>
CON LA COBERTURA OPCIONAL (+USD 200)
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {[
                { titulo: "Cobertura fotográfica del evento", sub: "Material listo para redes y prensa" },
                { titulo: "Casos de uso documentados de tu oficina", sub: "Para presentaciones de captación y notas internas" },
                { titulo: "Captura de Alan dictando + tu equipo trabajando", sub: "Imagen institucional de innovación real" },
                { titulo: "Storytelling listo para publicar", sub: "Templates de copy adaptables a tu marca" },
              ].map((item, i) => (
                <li key={i} style={{
                  display: "flex", gap: 14, alignItems: "flex-start",
                  paddingBottom: 16, marginBottom: 16,
                  borderBottom: i < 3 ? `1px solid ${C.border}` : "none",
                }}>
                  <div style={{
                    flexShrink: 0, width: 36, height: 36,
                    background: `linear-gradient(135deg, ${C.primary}, ${C.primaryDeep})`,
                    color: "#fff", borderRadius: 8,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontWeight: 700, fontSize: 14,
                  }}>{i + 1}</div>
                  <div>
                    <p style={{ fontSize: 15, fontWeight: 600, color: C.primaryDeep, marginBottom: 2 }}>{item.titulo}</p>
                    <p style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.5 }}>{item.sub}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p style={{ fontSize: 12, color: C.textMuted, marginTop: 8, fontStyle: "italic" }}>
              * Cobertura audiovisual profesional con fotógrafo y camarógrafo: +USD 200.
            </p>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}

/* ============================================================
 *  12 · INVERSIÓN
 * ============================================================ */

function Inversion() {
  const incluye = [
    "Llamada previa de coordinación con vos",
    "Jornada personalizada de 2 hs (presencial u online)",
    "Examen individual + certificado por asesor",
    "El material de la charla cargado en un asistente (ChatGPT o Claude)",
    "Kit de prompts inmobiliarios (captación, tasación, avisos, seguimiento)",
    "Grupo de WhatsApp Inmobiliarios AI con contenido semanal",
    "Viáticos incluidos",
  ];
  const noIncluye = [
    "Cobertura audiovisual profesional: fotógrafo + camarógrafo (+USD 200)",
    "Grupos segmentados por área (cada grupo se cotiza aparte)",
  ];
  const comparativa = [
    { item: "Plataforma de e-learning inmobiliaria", costo: "USD 2.000+", costoLabel: "por año", note: "Videos genéricos que nadie termina" },
    { item: "Consultoría de transformación digital", costo: "USD 5.000+", costoLabel: "por proyecto", note: "Sin entregables reutilizables" },
    { item: "XNOD Activate", costo: "USD 750", costoLabel: "todo incluido · una sola vez", note: "Toda tu oficina capacitada", highlight: true },
  ];

  return (
    <section id="inversion" style={{
      background: `linear-gradient(180deg, ${C.primaryNight} 0%, #1C160B 50%, ${C.primaryNight} 100%)`,
      color: "#fff",
      position: "relative",
      overflow: "hidden",
    }}>
      <div aria-hidden="true" style={{
        position: "absolute", top: -200, right: -200, width: 600, height: 600,
        borderRadius: "50%", background: `radial-gradient(closest-side, ${C.primary}66, transparent 70%)`,
        pointerEvents: "none",
      }}/>
      <div aria-hidden="true" style={{
        position: "absolute", bottom: -240, left: -240, width: 600, height: 600,
        borderRadius: "50%", background: `radial-gradient(closest-side, ${C.accent}44, transparent 70%)`,
        pointerEvents: "none",
      }}/>

      <div className="xnod-section" style={{ position: "relative" }}>
        <div className="xnod-container">
          {/* Header */}
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <p className="xnod-eyebrow xnod-eyebrow-light">Inversión</p>
              <h2 className="xnod-h2" style={{
                color: "#fff",
                maxWidth: 920,
                margin: "0 auto 20px",
                fontSize: "clamp(32px, 5vw, 56px)",
                lineHeight: 1.05,
              }}>
                Un pago. Toda tu oficina.<br/>
                <span style={{
                  background: `linear-gradient(135deg, ${C.accentLight} 0%, ${C.accent} 100%)`,
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}>Para siempre, sin cuotas.</span>
              </h2>
              <p className="xnod-lead" style={{ color: "rgba(255,255,255,0.85)", maxWidth: 720, margin: "0 auto" }}>
                Pago anticipado al confirmar fecha. Aceptamos pesos al dólar venta oficial, USD o cripto. Sin niveles, sin cuotas, sin renovaciones.
              </p>
            </div>
          </FadeIn>

          {/* Pricing Card destacada */}
          <FadeIn>
            <div style={{
              maxWidth: 1080,
              margin: "0 auto 72px",
              background: "rgba(255,255,255,0.04)",
              border: `1px solid ${C.accentLight}40`,
              borderRadius: 28,
              overflow: "hidden",
              boxShadow: `0 30px 80px rgba(0,0,0,0.4), 0 0 100px ${C.primary}33`,
              backdropFilter: "blur(8px)",
              position: "relative",
            }}>
              {/* Top banner: precio gigante */}
              <div style={{
                background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryDeep} 100%)`,
                padding: "48px 32px",
                position: "relative",
                overflow: "hidden",
              }}>
                <div aria-hidden="true" style={{
                  position: "absolute", top: -80, right: -80, width: 280, height: 280,
                  borderRadius: "50%", background: "rgba(255,255,255,0.06)", pointerEvents: "none",
                }}/>
                <div className="xnod-pricing-header" style={{
                  display: "grid", gridTemplateColumns: "1fr", gap: 28, alignItems: "center",
                  position: "relative",
                }}>
                  <div>
                    <span style={{
                      display: "inline-block",
                      padding: "6px 14px", borderRadius: 999,
                      background: "rgba(255,255,255,0.15)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      fontSize: 11, fontWeight: 700, letterSpacing: 2, marginBottom: 18,
                      color: "#fff",
                    }}>
                      ★ PAQUETE ÚNICO
                    </span>
                    <p style={{ fontSize: 13, fontWeight: 600, color: "#fff", letterSpacing: 1.5, marginBottom: 8 }}>
                      XNOD ACTIVATE
                    </p>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 14, flexWrap: "nowrap" }}>
                      <span style={{ fontSize: "clamp(18px, 3vw, 26px)", fontWeight: 600, color: "rgba(255,255,255,0.7)", lineHeight: 1 }}>USD</span>
                      <span style={{
                        fontSize: "clamp(64px, 11vw, 120px)",
                        fontWeight: 800,
                        color: "#fff",
                        lineHeight: 0.9,
                        letterSpacing: "-0.04em",
                      }}>750</span>
                    </div>
                    <p style={{ fontSize: 16, color: "rgba(255,255,255,0.92)", fontWeight: 500, marginBottom: 6 }}>
                      Para toda tu oficina. Una sola vez.
                    </p>
                    <p style={{ fontSize: 13, color: "rgba(255,255,255,0.65)" }}>
                      Equivale a <strong style={{ color: "#fff" }}>USD 15/asesor</strong> en una oficina de 50 · <strong style={{ color: "#fff" }}>menos que un almuerzo por persona</strong>
                    </p>
                  </div>

                  <div style={{ display: "grid", gap: 12 }}>
                    {[
                      { num: "2h", label: "Una jornada con toda tu oficina" },
                      { num: "0", label: "Software nuevo que instalar" },
                      { num: "1", label: "Pago, sin renovaciones" },
                    ].map((b, i) => (
                      <div key={i} style={{
                        display: "flex", alignItems: "center", gap: 14,
                        padding: "12px 16px",
                        background: "rgba(255,255,255,0.10)",
                        borderRadius: 12,
                        border: "1px solid rgba(255,255,255,0.12)",
                      }}>
                        <div style={{
                          width: 44, height: 44, flexShrink: 0,
                          background: "rgba(255,255,255,0.15)",
                          borderRadius: 10,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 22, fontWeight: 800, color: "#fff",
                        }}>
                          {b.num}
                        </div>
                        <span style={{ fontSize: 14, color: "rgba(255,255,255,0.92)", fontWeight: 500 }}>
                          {b.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Body: incluye / no incluye */}
              <div className="xnod-grid-2" style={{ padding: 40, gap: 40 }}>
                <div>
                  <p style={{ fontSize: 11, fontWeight: 700, color: C.accentLight, letterSpacing: 1.8, marginBottom: 18 }}>
                    ✓ TODO ESTO INCLUIDO
                  </p>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {incluye.map((item, i) => (
                      <li key={i} style={{
                        display: "flex", gap: 12, alignItems: "flex-start",
                        marginBottom: 12, fontSize: 14.5,
                        color: "rgba(255,255,255,0.92)",
                        lineHeight: 1.5,
                      }}>
                        <div style={{ flexShrink: 0, marginTop: 2 }}><IconCheck color={C.accentLight} /></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.5)", letterSpacing: 1.8, marginBottom: 18 }}>
                    × NO INCLUYE (TRANSPARENCIA)
                  </p>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, marginBottom: 28 }}>
                    {noIncluye.map((item, i) => (
                      <li key={i} style={{
                        display: "flex", gap: 12, alignItems: "flex-start",
                        marginBottom: 12, fontSize: 14,
                        color: "rgba(255,255,255,0.6)",
                        lineHeight: 1.5,
                      }}>
                        <div style={{ flexShrink: 0, marginTop: 2 }}><IconX color="rgba(255,255,255,0.4)" /></div>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div style={{
                    padding: 16,
                    background: "rgba(255,255,255,0.06)",
                    borderRadius: 10,
                    border: "1px solid rgba(255,255,255,0.10)",
                  }}>
                    <p style={{ fontSize: 12, fontWeight: 700, color: C.accentLight, marginBottom: 6, letterSpacing: 1 }}>
                      MEDIOS DE PAGO
                    </p>
                    <p style={{ fontSize: 13, color: "rgba(255,255,255,0.85)" }}>
                      Pesos al dólar venta oficial · USD · Cripto (USDT/USDC)
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA grande */}
              <div style={{
                padding: "0 40px 40px",
                textAlign: "center",
              }}>
                <a
                  className="xnod-cta"
                  href={WA_PAY}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ width: "100%", maxWidth: 460, fontSize: 18, padding: "20px 36px", minHeight: 64 }}
                >
                  Reservar la activación de mi oficina
                </a>
              </div>
            </div>
          </FadeIn>

          {/* Comparativa con alternativas */}
          <FadeIn>
            <div style={{ maxWidth: 980, margin: "0 auto" }}>
              <p style={{ textAlign: "center", fontSize: 13, fontWeight: 700, color: C.accentLight, letterSpacing: 2, marginBottom: 28 }}>
                CÓMO SE COMPARA CON LAS ALTERNATIVAS
              </p>
              <div className="xnod-grid-3">
                {comparativa.map((c, i) => (
                  <div key={i} style={{
                    padding: "26px 22px",
                    background: c.highlight ? `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryDeep} 100%)` : "rgba(255,255,255,0.04)",
                    border: c.highlight ? `2px solid ${C.accentLight}` : "1px solid rgba(255,255,255,0.10)",
                    borderRadius: 14,
                    textAlign: "center",
                    position: "relative",
                    transform: c.highlight ? "scale(1.03)" : "none",
                    boxShadow: c.highlight ? `0 12px 32px ${C.primary}55` : "none",
                  }}>
                    {c.highlight && (
                      <span style={{
                        position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)",
                        padding: "4px 14px", borderRadius: 999,
                        background: C.accentLight, color: C.primaryNight,
                        fontSize: 10, fontWeight: 800, letterSpacing: 1.4,
                      }}>
                        TU OPCIÓN
                      </span>
                    )}
                    <p style={{
                      fontSize: 11.5, fontWeight: 700,
                      color: c.highlight ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.55)",
                      letterSpacing: 1, marginBottom: 14, marginTop: c.highlight ? 4 : 0,
                      textTransform: "uppercase",
                    }}>
                      {c.item}
                    </p>
                    <p style={{
                      fontSize: 30, fontWeight: 800,
                      color: c.highlight ? "#fff" : "rgba(255,255,255,0.7)",
                      lineHeight: 1, marginBottom: 6,
                      textDecoration: !c.highlight ? "line-through" : "none",
                      textDecorationColor: "rgba(255,255,255,0.3)",
                    }}>
                      {c.costo}
                    </p>
                    <p style={{
                      fontSize: 11.5,
                      color: c.highlight ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.5)",
                      marginBottom: 14,
                    }}>
                      {c.costoLabel}
                    </p>
                    <p style={{
                      fontSize: 13,
                      color: c.highlight ? "#fff" : "rgba(255,255,255,0.7)",
                      fontWeight: c.highlight ? 600 : 400,
                      paddingTop: 14,
                      borderTop: `1px solid ${c.highlight ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.10)"}`,
                    }}>
                      {c.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
 *  13 · FAQ — Objection handling
 * ============================================================ */

function FAQ() {
  const preguntas = [
    { q: "¿Cuánto dura la activación?", a: "2 horas. Presencial u online." },
    { q: "¿Cuántas personas pueden participar?", a: "No hay límite. Vos definís el tope: broker, gerentes y asesores. Si querés grupos separados por área, cada grupo se cotiza aparte." },
    { q: "¿Qué queda después de la activación?", a: "El material completo de la charla cargado en un asistente de ChatGPT o Claude, en la herramienta que tu equipo ya usa. Queda para siempre y lo consultan cuando quieran." },
    { q: "¿Hay que pagarle algo a XNOD después?", a: "No. El asistente queda en la cuenta de ChatGPT o Claude que tu equipo ya usa. No hay cuotas ni renovaciones con nosotros." },
    { q: "¿Cuándo se paga y cuánto es?", a: "Son USD 750, una sola vez, anticipado al confirmar fecha. Aceptamos pesos al dólar venta oficial, USD o cripto." },
    { q: "¿Política de cancelación?", a: "Más de 7 días antes: reembolso 100% o reprogramación sin cargo. Entre 3 y 7 días: 50% o reprogramación con cargo. Menos de 3 días: sin reembolso." },
    { q: "Mis asesores ya usan ChatGPT, ¿vale la pena?", a: "Saber abrir ChatGPT no es lo mismo que tenerlo integrado a la captación, la tasación y el seguimiento. La activación ordena el uso disperso, define qué se sube y qué no, y deja un asistente común y un kit de prompts para toda la oficina." },
    { q: "¿Sirve para una oficina chica?", a: "Sí. Funciona desde 5 personas hasta 100+." },
    { q: "¿Cómo personalizan los ejemplos al rubro?", a: "En la llamada previa entendemos tu operación: cómo captás, en qué portales publicás, qué CRM usás y tus casos críticos. Con eso preparamos ejemplos que ejecutamos en vivo con datos similares a los tuyos, sin tocar información real de clientes." },
    { q: "¿En qué idioma se dicta?", a: "Español argentino por defecto. Podemos dictarlo en inglés con confirmación previa." },
    { q: "¿Qué necesita preparar mi oficina antes?", a: "Solo participar de la llamada de 15 minutos previa y avisar al equipo de la fecha. El asistente, el material y los ejemplos los traemos listos." },
    { q: "¿Esto es material oficial de Century 21?", a: "No. Es una propuesta de XNOD preparada especialmente para las oficinas de la red Century 21. La activación y el material son de XNOD; los personalizamos para tu franquicia y quedan cargados en la cuenta de ChatGPT o Claude de tu equipo. Podemos compartir referencias verificables en la llamada de coordinación." },
  ];
  return (
    <Section id="faq" bg={C.white}>
      <FadeIn>
        <p className="xnod-eyebrow" style={{ textAlign: "center" }}>FAQ</p>
        <h2 className="xnod-h2" style={{ textAlign: "center" }}>Preguntas frecuentes</h2>
      </FadeIn>

      <div style={{ maxWidth: 820, margin: "40px auto 0" }}>
        {preguntas.map((p, i) => (
          <FadeIn key={i} delay={i * 30}>
            <details style={{
              background: C.surface,
              borderRadius: 12,
              marginBottom: 12,
              border: `1px solid ${C.border}`,
              transition: "background 0.2s ease",
            }}>
              <summary style={{
                padding: "20px 24px",
                fontSize: 16,
                fontWeight: 600,
                color: C.primaryDeep,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 16,
              }}>
                <span>{p.q}</span>
                <span style={{ color: C.primary, flexShrink: 0 }}><IconChevron /></span>
              </summary>
              <div style={{ padding: "0 24px 20px", color: C.textSecondary, fontSize: 15.5, lineHeight: 1.65 }}>
                {p.a}
              </div>
            </details>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}

/* ============================================================
 *  14 · CTA FINAL
 * ============================================================ */

function CTAFinal() {
  return (
    <section style={{
      background: `linear-gradient(135deg, ${C.primaryNight} 0%, #201A0F 100%)`,
      color: "#fff",
      position: "relative",
      overflow: "hidden",
    }}>
      <div aria-hidden="true" style={{
        position: "absolute", top: -120, right: -120, width: 460, height: 460,
        borderRadius: "50%", background: `radial-gradient(closest-side, ${C.accent}33, transparent 70%)`,
        pointerEvents: "none",
      }}/>
      <div aria-hidden="true" style={{
        position: "absolute", bottom: -160, left: -160, width: 460, height: 460,
        borderRadius: "50%", background: "radial-gradient(closest-side, rgba(190,175,136,0.15), transparent 70%)",
        pointerEvents: "none",
      }}/>
      <div className="xnod-section" style={{ position: "relative" }}>
        <div className="xnod-container">
          <FadeIn>
            <div style={{ textAlign: "center", maxWidth: 880, margin: "0 auto" }}>
              <p className="xnod-eyebrow xnod-eyebrow-light">No esperes más</p>
              <h2 className="xnod-h2" style={{ lineHeight: 1.05, color: "#fff", marginBottom: 28, fontSize: "clamp(34px, 5vw, 52px)" }}>
                Cada consulta que se enfría<br/>
                <span style={{ background: `linear-gradient(135deg, ${C.accentLight}, ${C.accent})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  es una operación que se lleva otra inmobiliaria.
                </span>
              </h2>
              <p className="xnod-lead" style={{ marginBottom: 40, color: "rgba(255,255,255,0.85)", maxWidth: 720, marginLeft: "auto", marginRight: "auto" }}>
                Ya viste qué es, cómo funciona y qué incluye. Solo falta una llamada de 15 minutos para coordinar fecha y formato.
              </p>

              <CTAPrimary>Reservar la activación de mi oficina</CTAPrimary>

              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", marginTop: 20 }}>
                Te respondemos en menos de 24hs hábiles.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
 *  15 · FOOTER
 * ============================================================ */

function Footer() {
  return (
    <footer style={{ background: "#0E0E0E", color: "rgba(255,255,255,0.65)", padding: "28px 24px" }}>
      <div className="xnod-container" style={{
        display: "flex", flexWrap: "wrap", justifyContent: "space-between",
        alignItems: "center", gap: 20, fontSize: 13,
      }}>
        {/* Brand igual al header */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Wordmark size={16} color={C.accentLight} />
          <span style={{ fontSize: 13, fontWeight: 400, color: "rgba(255,255,255,0.35)" }}>×</span>
          <XnodLogo height={18} textColor="rgba(255,255,255,0.92)" />
        </div>

        {/* Tagline central */}
        <span style={{ color: "rgba(255,255,255,0.55)", fontSize: 12.5, fontStyle: "italic" }}>
          Activamos inmobiliarias en uso productivo de inteligencia artificial.
        </span>

        {/* Contacto + copyright */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 12.5 }}>
          <a
            href={WA_MAIN}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: C.accentLight, fontWeight: 600 }}
          >
            +54 9 11 5459 6266
          </a>
          <span style={{ opacity: 0.4 }}>·</span>
          <span style={{ opacity: 0.55 }}>© 2026</span>
        </div>

        {/* Disclaimer honesto: propuesta de XNOD, no material oficial C21 */}
        <div style={{
          width: "100%", paddingTop: 16, marginTop: 4,
          borderTop: "1px solid rgba(255,255,255,0.08)",
          fontSize: 11, color: "rgba(255,255,255,0.4)", textAlign: "center", lineHeight: 1.5,
        }}>
          Propuesta preparada por XNOD para las oficinas de la red Century 21. No es material oficial de Century 21.
        </div>
      </div>
    </footer>
  );
}

/* ============================================================
 *  Floating WhatsApp
 * ============================================================ */

function FloatingWA() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <a
      href={WA_MAIN}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      style={{
        position: "fixed", bottom: 24, right: 24, zIndex: 50,
        background: C.whatsapp, color: "#fff",
        width: 60, height: 60, borderRadius: "50%",
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: "0 8px 24px rgba(37, 211, 102, 0.4)",
        transition: "transform 0.2s ease",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
      </svg>
    </a>
  );
}

/* ============================================================
 *  HEADER — Sticky pill nav
 * ============================================================ */

function NavHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cierra menú al hacer click en un anchor
  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e) => {
      if (e.target.tagName === "A" || e.target.closest("a")) setMenuOpen(false);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [menuOpen]);

  const links = [
    ["Solución", "#solucion"],
    ["Qué aprendés", "#como-lo-hacemos"],
    ["Casos", "#impacto"],
    ["Testimoniales", "#testimoniales"],
    ["Por qué XNOD", "#por-que-xnod"],
    ["Inversión", "#inversion"],
    ["FAQ", "#faq"],
  ];

  return (
    <>
      <style>{`
        .xnod-nav-links { display: none; }
        .xnod-nav-burger { display: inline-flex; }
        .xnod-nav-cta-text { display: none; }
        @media (min-width: 1024px) {
          .xnod-nav-links { display: flex !important; }
          .xnod-nav-burger { display: none !important; }
          .xnod-nav-cta-text { display: inline !important; }
        }
      `}</style>
      <nav
        style={{
          position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)",
          zIndex: 100, padding: "8px 12px 8px 18px", borderRadius: 100,
          background: scrolled ? "rgba(18,18,18,0.92)" : "rgba(18,18,18,0.65)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          border: `1px solid ${scrolled ? "rgba(190,175,136,0.35)" : "rgba(255,255,255,0.10)"}`,
          boxShadow: scrolled ? "0 8px 32px rgba(0,0,0,0.45)" : "0 4px 20px rgba(0,0,0,0.25)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          gap: 12, width: "min(1080px, 96vw)", transition: "all 0.4s ease",
        }}
      >
        <a
          href="#top"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          style={{ display: "inline-flex", alignItems: "center", gap: 10, whiteSpace: "nowrap", cursor: "pointer" }}
          aria-label="XNOD Activate, una propuesta de XNOD para la red Century 21"
        >
          <Wordmark size={16} color={C.accentLight} />
          <span style={{ fontSize: 13, fontWeight: 400, color: "rgba(255,255,255,0.35)" }}>×</span>
          <XnodLogo height={18} textColor="rgba(255,255,255,0.92)" />
        </a>

        <div className="xnod-nav-links" style={{ alignItems: "center", gap: 18 }}>
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              style={{
                fontSize: 13, fontWeight: 500, color: "rgba(255,255,255,0.75)",
                letterSpacing: 0.2, transition: "color 0.2s ease", whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.75)"; }}
            >
              {label}
            </a>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <a
            href={WA_MAIN}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Reservar por WhatsApp"
            style={{
              padding: "8px 14px", borderRadius: 100, fontSize: 13, fontWeight: 600,
              background: `linear-gradient(135deg, ${C.primary}, ${C.primaryDeep})`,
              color: "#fff", letterSpacing: 0.3,
              transition: "transform 0.2s, box-shadow 0.2s",
              display: "inline-flex", alignItems: "center", gap: 6, whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.04)"; e.currentTarget.style.boxShadow = `0 0 20px ${C.primary}66`; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "none"; }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
            </svg>
            <span className="xnod-nav-cta-text">Reservar</span>
          </a>

          {/* Hamburger mobile */}
          <button
            type="button"
            className="xnod-nav-burger"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              alignItems: "center", justifyContent: "center",
              width: 40, height: 40, borderRadius: 100,
              background: "rgba(255,255,255,0.10)",
              border: "1px solid rgba(255,255,255,0.18)",
              color: "#fff", cursor: "pointer",
              flexShrink: 0,
            }}
          >
            {menuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu drawer */}
      {menuOpen && (
        <div
          style={{
            position: "fixed", top: 76, left: "50%", transform: "translateX(-50%)",
            zIndex: 99, width: "min(1080px, 96vw)",
            background: "rgba(18,18,18,0.96)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid rgba(190,175,136,0.35)",
            borderRadius: 18,
            padding: 16,
            boxShadow: "0 12px 40px rgba(0,0,0,0.5)",
            animation: "xnodFadeDown 0.25s ease-out",
          }}
        >
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 4 }}>
            {links.map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  style={{
                    display: "block",
                    padding: "12px 16px",
                    borderRadius: 10,
                    fontSize: 15, fontWeight: 500,
                    color: "rgba(255,255,255,0.85)",
                    transition: "background 0.2s ease",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

/* ====================  EXPORT  ==================== */

export default function LandingPage() {
  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <a
        href="#top"
        style={{
          position: "absolute", left: "-9999px", top: 8,
          padding: "10px 18px", borderRadius: 8,
          background: C.primary, color: "#fff",
          fontSize: 14, fontWeight: 600,
          zIndex: 9999, textDecoration: "none",
        }}
        onFocus={(e) => { e.currentTarget.style.left = "16px"; }}
        onBlur={(e) => { e.currentTarget.style.left = "-9999px"; }}
      >
        Saltar al contenido principal
      </a>
      <NavHeader />
      <main id="top">
        <Hero />
        <Problema />
        <Solucion />
        <ComoLoHacemos />
        <Impacto />
        <Testimoniales />
        <ImpactoDirecto />
        <Diferenciador />
        <PorQueXNOD />
        <EventosAnteriores />
        <ParaQuienEs />
        <Inversion />
        <MarketingMarca />
        <FAQ />
        <CTAFinal />
        <Footer />
        <FloatingWA />
      </main>
    </>
  );
}
