
Podrias ayudarme a crear un dashboard minimalista? Que el tenga un menu lateral con varias opciones, la tematica seria aprendizaje de ingles y en el dashbaord tiene que haber unas metricas de sus avances

Feb 14

Envisioned dashboard minimalista con menú lateral y métricas de progreso
Envisioned dashboard minimalista con menú lateral y métricas de progreso


Voy a crear un dashboard minimalista y elegante para tu plataforma de aprendizaje de inglés. Voy con una estética refinada y moderna.


Concibió dashboard minimalista con menú lateral y métricas de progreso
Concibió dashboard minimalista con menú lateral y métricas de progreso


Aquí tienes tu dashboard, Miguel. Tiene un diseño dark y minimalista con estas secciones:

Sidebar colapsable con navegación entre Dashboard, Lessons, Practice, Vocabulary, Speaking, Progress y Settings — con un indicador visual del item activo.

Panel principal con métricas de progreso que incluyen: tiempo de estudio semanal, score promedio, palabras aprendidas, lecciones completadas, desglose por habilidad (Reading, Writing, Speaking, Listening, Vocabulary) con barras de progreso con color según nivel, un gráfico circular de meta semanal con actividad diaria, y una tabla de lecciones recientes con scores y tiempos.

Puedes hacer click en el logo "engly" para colapsar/expandir el sidebar. Si quieres que lo conecte con datos reales o que ajuste algo del diseño, me dices.

Dashboard
Code · JSX 
podiras usa rla fuente llamada Inter

Feb 14

Edited 4 files, read a file
Edited 4 files, read a file
Listo, ahora todo el dashboard usa la fuente Inter. Si necesitas algún otro ajuste, me dices.

Dashboard
Code · JSX 
este seria el dark mode, podrias hacerlo ligh tmode tambien y que pueda yo mismo cambiarlo?

Feb 14

Check current file to plan the theme toggle implementation
Check current file to plan the theme toggle implementation
Voy a reescribir el archivo completo con un sistema de temas dinámico y un toggle para cambiar entre dark y light mode.


Created 2 files, ran a command, read a file
Created 2 files, ran a command, read a file
Listo. Ahora el dashboard tiene un toggle de tema en la parte inferior del sidebar — con transiciones suaves entre dark y light mode. El light mode usa tonos cálidos beige/cream con sombras sutiles y colores ajustados para buena legibilidad. Cuando el sidebar está colapsado, el toggle se muestra como un icono compacto de luna/sol.

Dashboard
Code · JSX 
podira shacer que el sidebar se pueda ocultar y abrir?

Feb 14
El sidebar ya tiene esa funcionalidad — al hacer click en el logo "engly" se colapsa y expande. Pero entiendo que quizás quieres un botón más visible para eso, y que se oculte completamente en vez de solo reducirse. Déjame agregar un botón hamburguesa claro para abrir/cerrar el sidebar por completo.


Edited 3 files, viewed a file
Edited 3 files, viewed a file
Now update the theme toggle and profile section at the bottom of the sidebar:


Simplify sidebar bottom - always show full layout since sidebar fully hides
Simplify sidebar bottom - always show full layout since sidebar fully hides
Now add the hamburger button in the main content header:


Edited 2 files, read a file
Edited 2 files, read a file
Listo. Ahora el sidebar se oculta completamente con una animación suave. Tiene un botón ✕ en la esquina superior derecha del sidebar para cerrarlo, y cuando está oculto aparece un botón ☰ (hamburguesa) en el header del contenido principal para volver a abrirlo.

Dashboard
Code · JSX 
dejalo como estaba antes

Feb 14

Ran a command, created a file, read a file
Ran a command, created a file, read a file
Listo, restaurado a la versión anterior con el sidebar colapsable (se reduce a iconos al hacer click en el logo) y el toggle de dark/light mode.

Dashboard
Code · JSX 
podrias hace rque mi dashbard sa 100% ersponsive  ?

Feb 15

Review current file to plan responsive changes
Review current file to plan responsive changes
Voy a reescribir el dashboard completo con responsive design: sidebar drawer en móvil, grids adaptativos, y todo ajustado para cualquier pantalla.


Ran a command, created a file, read a file
Ran a command, created a file, read a file
Ahora el dashboard es 100% responsive con tres breakpoints:

Móvil (<768px): El sidebar se convierte en un drawer que se desliza desde la izquierda con un overlay oscuro, se abre con el botón ☰ y se cierra con ✕ o tocando el fondo. Los stats pasan a grid de 2 columnas, las cards de skills y weekly se apilan en una sola columna, y las lecciones recientes se reorganizan para caber en pantallas pequeñas.

Tablet (768-1024px): Padding intermedio con el sidebar colapsable original.

Desktop (>1024px): Layout completo como estaba antes.

Todo mantiene el dark/light mode y las transiciones suaves. Puedes redimensionar la ventana para probarlo.

Dashboard
Code · JSX 





Claude is AI and can make mistakes. Please double-check responses.
Dashboard · JSX
Copy

import { useState, useEffect } from "react";

const themes = {
  dark: {
    accent: "#E8553A", bg: "#0F0F0F", surface: "#1A1A1A", surface2: "#242424",
    text: "#F5F0EB", textDim: "#8A8580", border: "#2A2A2A",
    scoreGreen: "#4ADE80", scoreYellow: "#F59E0B",
    profileGrad: "linear-gradient(135deg, #6366F1, #8B5CF6)",
    shadow: "none", overlay: "rgba(0,0,0,0.6)",
  },
  light: {
    accent: "#D94420", bg: "#F5F2EE", surface: "#FFFFFF", surface2: "#F0ECE7",
    text: "#1A1714", textDim: "#8C8580", border: "#E5E0DA",
    scoreGreen: "#16A34A", scoreYellow: "#D97706",
    profileGrad: "linear-gradient(135deg, #6366F1, #8B5CF6)",
    shadow: "0 1px 3px rgba(0,0,0,0.05)", overlay: "rgba(0,0,0,0.3)",
  },
};

const skillData = [
  { label: "Reading", value: 78, icon: "📖" },
  { label: "Writing", value: 62, icon: "✍️" },
  { label: "Speaking", value: 45, icon: "🎙️" },
  { label: "Listening", value: 71, icon: "🎧" },
  { label: "Vocabulary", value: 84, icon: "🔤" },
];

const weeklyData = [
  { day: "Mon", minutes: 45 }, { day: "Tue", minutes: 30 },
  { day: "Wed", minutes: 60 }, { day: "Thu", minutes: 25 },
  { day: "Fri", minutes: 50 }, { day: "Sat", minutes: 75 },
  { day: "Sun", minutes: 40 },
];

const recentLessons = [
  { title: "Past Perfect Tense", type: "Grammar", score: 92, time: "12 min", date: "Today" },
  { title: "Business Vocabulary", type: "Vocabulary", score: 88, time: "8 min", date: "Today" },
  { title: "Listening: TED Talk", type: "Listening", score: 75, time: "15 min", date: "Yesterday" },
  { title: "Essay Writing Practice", type: "Writing", score: 70, time: "20 min", date: "Yesterday" },
  { title: "Pronunciation Drills", type: "Speaking", score: 65, time: "10 min", date: "2 days ago" },
];

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: "◈" },
  { id: "lessons", label: "Lessons", icon: "◎" },
  { id: "practice", label: "Practice", icon: "△" },
  { id: "vocabulary", label: "Vocabulary", icon: "◇" },
  { id: "speaking", label: "Speaking", icon: "○" },
  { id: "progress", label: "Progress", icon: "▣" },
  { id: "settings", label: "Settings", icon: "⚙" },
];

function useWindowWidth() {
  const [width, setWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const handle = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handle);
    return () => window.removeEventListener("resize", handle);
  }, []);
  return width;
}

function CircularProgress({ value, size = 80, strokeWidth = 5, color, trackColor, children }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={trackColor} strokeWidth={strokeWidth} />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={strokeWidth}
          strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)" }}
        />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
        {children}
      </div>
    </div>
  );
}

function MiniBar({ data, t }) {
  const max = Math.max(...data.map(d => d.minutes));
  return (
    <div style={{ display: "flex", alignItems: "end", gap: 6, height: 80 }}>
      {data.map((d, i) => (
        <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, flex: 1 }}>
          <div style={{
            width: "100%", maxWidth: 28,
            height: `${(d.minutes / max) * 60}px`,
            background: d.day === "Sat" ? t.accent : t.surface2,
            borderRadius: 4,
            transition: "height 0.8s cubic-bezier(0.4, 0, 0.2, 1), background 0.4s ease",
            transitionDelay: `${i * 0.05}s`,
          }} />
          <span style={{ fontSize: 10, color: t.textDim, fontFamily: "'DM Mono', monospace" }}>{d.day}</span>
        </div>
      ))}
    </div>
  );
}

function ThemeToggle({ isDark, onToggle }) {
  return (
    <button onClick={onToggle} style={{
      position: "relative", width: 52, height: 28, borderRadius: 14,
      border: "none", background: isDark ? "#333" : "#E5E0DA",
      cursor: "pointer", transition: "background 0.3s ease",
      display: "flex", alignItems: "center", padding: "0 4px", flexShrink: 0,
    }}>
      <div style={{
        width: 20, height: 20, borderRadius: "50%",
        background: isDark ? "#F5F0EB" : "#1A1714",
        transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        transform: isDark ? "translateX(24px)" : "translateX(0px)",
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11,
      }}>
        {isDark ? "🌙" : "☀️"}
      </div>
    </button>
  );
}

export default function EnglishDashboard() {
  const [active, setActive] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const width = useWindowWidth();

  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;

  const t = isDark ? themes.dark : themes.light;
  const totalMinutes = weeklyData.reduce((a, b) => a + b.minutes, 0);
  const avgScore = Math.round(skillData.reduce((a, b) => a + b.value, 0) / skillData.length);
  const totalWords = 1247;
  const currentStreak = 15;
  const tr = "background 0.4s ease, color 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease";

  const statsCols = isMobile ? "repeat(2, 1fr)" : "repeat(4, 1fr)";
  const midCols = isMobile ? "1fr" : "1fr 1fr";
  const mainPad = isMobile ? "20px 16px" : isTablet ? "28px 24px" : "32px 36px";

  // Sidebar content (shared between desktop and mobile drawer)
  const sidebarContent = (
    <>
      {/* Logo */}
      <div style={{
        padding: isMobile ? "24px 20px" : (sidebarOpen ? "28px 24px" : "28px 16px"),
        borderBottom: `1px solid ${t.border}`,
        display: "flex", alignItems: "center", gap: 12,
        cursor: isMobile ? "default" : "pointer",
        transition: `padding 0.3s ease, ${tr}`,
      }} onClick={isMobile ? undefined : () => setSidebarOpen(!sidebarOpen)}>
        <div style={{
          width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, ${t.accent}, #F4845F)`,
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700, color: "#fff", flexShrink: 0,
        }}>E</div>
        {(sidebarOpen || isMobile) && (
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "-0.02em" }}>engly</div>
            <div style={{ fontSize: 10, color: t.textDim, fontFamily: "'DM Mono', monospace", letterSpacing: "0.05em" }}>LEARN · GROW</div>
          </div>
        )}
        {isMobile && (
          <button onClick={() => setMobileMenuOpen(false)} style={{
            background: "none", border: "none", color: t.textDim, fontSize: 20, cursor: "pointer", padding: 4,
          }}>✕</button>
        )}
      </div>

      {/* Nav */}
      <nav style={{ padding: "16px 8px", flex: 1 }}>
        {menuItems.map((item) => (
          <button key={item.id} onClick={() => { setActive(item.id); if (isMobile) setMobileMenuOpen(false); }} style={{
            width: "100%", padding: (sidebarOpen || isMobile) ? "10px 16px" : "10px 0",
            display: "flex", alignItems: "center", gap: 12,
            background: active === item.id ? t.surface2 : "transparent",
            border: "none", borderRadius: 8, color: active === item.id ? t.text : t.textDim,
            cursor: "pointer", fontSize: 13, fontFamily: "'Inter', sans-serif",
            fontWeight: active === item.id ? 500 : 400, transition: "all 0.2s ease",
            justifyContent: (sidebarOpen || isMobile) ? "flex-start" : "center", marginBottom: 2, position: "relative",
          }}>
            {active === item.id && (
              <div style={{ position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)", width: 3, height: 16, background: t.accent, borderRadius: 2 }} />
            )}
            <span style={{ fontSize: 15, width: 20, textAlign: "center", flexShrink: 0 }}>{item.icon}</span>
            {(sidebarOpen || isMobile) && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Bottom */}
      <div style={{ borderTop: `1px solid ${t.border}`, transition: tr }}>
        {(sidebarOpen || isMobile) ? (
          <div style={{ padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 11, color: t.textDim, fontFamily: "'DM Mono', monospace" }}>{isDark ? "DARK" : "LIGHT"}</span>
            <ThemeToggle isDark={isDark} onToggle={() => setIsDark(!isDark)} />
          </div>
        ) : (
          <div style={{ padding: "14px 0", display: "flex", justifyContent: "center" }}>
            <button onClick={() => setIsDark(!isDark)} style={{ background: "none", border: "none", fontSize: 18, cursor: "pointer" }}>
              {isDark ? "🌙" : "☀️"}
            </button>
          </div>
        )}
        {(sidebarOpen || isMobile) && (
          <div style={{
            padding: "12px 20px 16px", borderTop: `1px solid ${t.border}`,
            display: "flex", alignItems: "center", gap: 10, transition: tr,
          }}>
            <div style={{
              width: 32, height: 32, borderRadius: "50%", background: t.profileGrad,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 600, color: "#fff",
            }}>M</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500 }}>Miguel</div>
              <div style={{ fontSize: 10, color: t.textDim, fontFamily: "'DM Mono', monospace" }}>Level B1</div>
            </div>
          </div>
        )}
      </div>
    </>
  );

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: t.bg, color: t.text, fontFamily: "'Inter', sans-serif", transition: tr }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${t.border}; border-radius: 4px; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      {/* Mobile overlay */}
      {isMobile && mobileMenuOpen && (
        <div onClick={() => setMobileMenuOpen(false)} style={{
          position: "fixed", inset: 0, background: t.overlay, zIndex: 40,
          transition: "opacity 0.3s ease",
        }} />
      )}

      {/* Sidebar - Desktop: static | Mobile: drawer */}
      {isMobile ? (
        <aside style={{
          position: "fixed", top: 0, left: 0, bottom: 0, width: 260,
          background: t.surface, zIndex: 50,
          transform: mobileMenuOpen ? "translateX(0)" : "translateX(-100%)",
          transition: `transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), ${tr}`,
          display: "flex", flexDirection: "column",
          overflowY: "auto",
        }}>
          {sidebarContent}
        </aside>
      ) : (
        <aside style={{
          width: sidebarOpen ? 220 : 64, background: t.surface, borderRight: `1px solid ${t.border}`,
          display: "flex", flexDirection: "column", transition: `width 0.3s cubic-bezier(0.4, 0, 0.2, 1), ${tr}`,
          overflow: "hidden", flexShrink: 0,
        }}>
          {sidebarContent}
        </aside>
      )}

      {/* Main */}
      <main style={{ flex: 1, overflow: "auto", padding: mainPad, transition: tr, width: "100%" }}>

        {/* Header */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: isMobile ? "center" : "flex-start",
          marginBottom: isMobile ? 24 : 32, animation: "fadeUp 0.5s ease forwards",
          gap: 12, flexWrap: "wrap",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, minWidth: 0 }}>
            {isMobile && (
              <button onClick={() => setMobileMenuOpen(true)} style={{
                background: t.surface, border: `1px solid ${t.border}`, color: t.text,
                width: 40, height: 40, borderRadius: 10, fontSize: 20,
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer", flexShrink: 0, transition: tr, boxShadow: t.shadow,
              }}>☰</button>
            )}
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 11, color: t.textDim, fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em", marginBottom: 4 }}>FEBRUARY 14, 2026</div>
              <h1 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 600, letterSpacing: "-0.03em", margin: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                Welcome back, Miguel
              </h1>
              {!isMobile && <p style={{ fontSize: 14, color: t.textDim, marginTop: 4 }}>You're on a {currentStreak}-day streak. Keep it up!</p>}
            </div>
          </div>
          <div style={{
            display: "flex", alignItems: "center", gap: 8, padding: isMobile ? "6px 12px" : "8px 16px",
            background: t.surface, borderRadius: 10, border: `1px solid ${t.border}`, transition: tr, boxShadow: t.shadow,
            flexShrink: 0,
          }}>
            <span style={{ fontSize: isMobile ? 16 : 18 }}>🔥</span>
            <div>
              <div style={{ fontSize: isMobile ? 16 : 18, fontWeight: 600, color: t.accent }}>{currentStreak}</div>
              <div style={{ fontSize: 9, color: t.textDim, fontFamily: "'DM Mono', monospace" }}>STREAK</div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: statsCols, gap: isMobile ? 10 : 16, marginBottom: isMobile ? 20 : 28 }}>
          {[
            { label: "Study Time", value: `${totalMinutes}m`, sub: "this week", accent: false },
            { label: "Avg. Score", value: `${avgScore}%`, sub: "across skills", accent: false },
            { label: "Words Learned", value: totalWords.toLocaleString(), sub: "total", accent: false },
            { label: "Lessons Done", value: "23", sub: "this month", accent: true },
          ].map((stat, i) => (
            <div key={i} style={{
              padding: isMobile ? "16px" : "20px 22px",
              background: stat.accent ? `linear-gradient(135deg, ${t.accent}15, ${t.accent}08)` : t.surface,
              border: `1px solid ${stat.accent ? t.accent + "30" : t.border}`, borderRadius: isMobile ? 12 : 14, transition: tr,
              animation: "fadeUp 0.5s ease forwards", animationDelay: `${i * 0.08}s`, opacity: 0, boxShadow: t.shadow,
            }}>
              <div style={{ fontSize: isMobile ? 10 : 11, color: t.textDim, fontFamily: "'DM Mono', monospace", letterSpacing: "0.05em", marginBottom: 6 }}>{stat.label.toUpperCase()}</div>
              <div style={{ fontSize: isMobile ? 22 : 28, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1 }}>{stat.value}</div>
              <div style={{ fontSize: isMobile ? 10 : 11, color: t.textDim, marginTop: 4 }}>{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* Skills + Weekly */}
        <div style={{ display: "grid", gridTemplateColumns: midCols, gap: isMobile ? 10 : 16, marginBottom: isMobile ? 20 : 28 }}>
          {/* Skills */}
          <div style={{
            padding: isMobile ? "20px 16px" : "24px", background: t.surface, border: `1px solid ${t.border}`, borderRadius: isMobile ? 12 : 14,
            transition: tr, animation: "fadeUp 0.6s ease forwards", animationDelay: "0.3s", opacity: 0, boxShadow: t.shadow,
          }}>
            <div style={{ fontSize: 11, color: t.textDim, fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em", marginBottom: 18 }}>SKILLS BREAKDOWN</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {skillData.map((skill, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontSize: 16, width: 24, textAlign: "center" }}>{skill.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                      <span style={{ fontSize: 13, fontWeight: 500 }}>{skill.label}</span>
                      <span style={{ fontSize: 12, color: t.textDim, fontFamily: "'DM Mono', monospace" }}>{skill.value}%</span>
                    </div>
                    <div style={{ height: 4, background: t.surface2, borderRadius: 2, overflow: "hidden", transition: tr }}>
                      <div style={{
                        height: "100%", borderRadius: 2, width: `${skill.value}%`,
                        background: skill.value > 75 ? t.scoreGreen : skill.value > 55 ? t.accent : t.scoreYellow,
                        transition: "width 1s cubic-bezier(0.4, 0, 0.2, 1)", transitionDelay: `${i * 0.1}s`,
                      }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly */}
          <div style={{
            padding: isMobile ? "20px 16px" : "24px", background: t.surface, border: `1px solid ${t.border}`, borderRadius: isMobile ? 12 : 14,
            transition: tr, animation: "fadeUp 0.6s ease forwards", animationDelay: "0.35s", opacity: 0, boxShadow: t.shadow,
          }}>
            <div style={{ fontSize: 11, color: t.textDim, fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em", marginBottom: 18 }}>WEEKLY ACTIVITY</div>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
              <CircularProgress value={Math.round((totalMinutes / 420) * 100)} size={isMobile ? 100 : 120} strokeWidth={8} color={t.accent} trackColor={t.border}>
                <span style={{ fontSize: isMobile ? 20 : 24, fontWeight: 700, letterSpacing: "-0.02em" }}>{Math.round((totalMinutes / 420) * 100)}%</span>
                <span style={{ fontSize: 10, color: t.textDim, fontFamily: "'DM Mono', monospace" }}>GOAL</span>
              </CircularProgress>
            </div>
            <MiniBar data={weeklyData} t={t} />
            <div style={{
              marginTop: 14, padding: "10px 14px", background: t.surface2, borderRadius: 8,
              display: "flex", justifyContent: "space-between", alignItems: "center", transition: tr,
            }}>
              <span style={{ fontSize: 12, color: t.textDim }}>Weekly goal</span>
              <span style={{ fontSize: 13, fontWeight: 500, fontFamily: "'DM Mono', monospace" }}>{totalMinutes} / 420 min</span>
            </div>
          </div>
        </div>

        {/* Recent Lessons */}
        <div style={{
          padding: isMobile ? "20px 16px" : "24px", background: t.surface, border: `1px solid ${t.border}`, borderRadius: isMobile ? 12 : 14,
          transition: tr, animation: "fadeUp 0.6s ease forwards", animationDelay: "0.4s", opacity: 0, boxShadow: t.shadow,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: t.textDim, fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em" }}>RECENT LESSONS</div>
            <button style={{
              background: "none", border: `1px solid ${t.border}`, color: t.textDim,
              fontSize: 11, padding: "5px 12px", borderRadius: 6, cursor: "pointer", fontFamily: "'DM Mono', monospace", transition: tr,
            }}>View all →</button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {recentLessons.map((lesson, i) => (
              <div key={i} style={{
                display: "flex", flexWrap: "wrap", alignItems: "center",
                padding: isMobile ? "10px 4px" : "12px 8px",
                borderBottom: i < recentLessons.length - 1 ? `1px solid ${t.border}` : "none",
                transition: tr, gap: isMobile ? 6 : 16,
              }}>
                <div style={{ flex: 1, minWidth: isMobile ? "100%" : 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{lesson.title}</div>
                  <div style={{ fontSize: 11, color: t.textDim }}>{lesson.type}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: isMobile ? 12 : 24 }}>
                  <div style={{ fontSize: 11, color: t.textDim, fontFamily: "'DM Mono', monospace" }}>{lesson.time}</div>
                  <div style={{
                    fontSize: 12, fontWeight: 600, fontFamily: "'DM Mono', monospace",
                    color: lesson.score >= 85 ? t.scoreGreen : lesson.score >= 70 ? t.accent : t.scoreYellow,
                  }}>{lesson.score}%</div>
                  <div style={{ fontSize: 10, color: t.textDim, fontFamily: "'DM Mono', monospace", minWidth: 60, textAlign: "right" }}>{lesson.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
