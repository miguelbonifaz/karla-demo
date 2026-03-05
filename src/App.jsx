import { useState, useEffect } from "react";
import LearningExercise from "./components/exercises/LearningExercise";
import WritingExercise from "./components/exercises/WritingExercise";
import SpeakingExercise from "./components/exercises/SpeakingExercise";
import VocabularyExercise from "./components/exercises/VocabularyExercise";

/* ── Data ───────────────────────────────── */
const skillData = [
  { label: "Reading", value: 78, icon: "◎" },
  { label: "Writing", value: 62, icon: "✍" },
  { label: "Speaking", value: 45, icon: "○" },
  { label: "Vocabulary", value: 84, icon: "◇" },
];

const weeklyData = [
  { day: "Mon", minutes: 45 },
  { day: "Tue", minutes: 30 },
  { day: "Wed", minutes: 60 },
  { day: "Thu", minutes: 25 },
  { day: "Fri", minutes: 50 },
  { day: "Sat", minutes: 75 },
  { day: "Sun", minutes: 40 },
];

const recentSessions = [
  {
    title: "The Art of Slow Travel",
    type: "Learning",
    score: 92,
    time: "12 min",
    date: "Today",
  },
  {
    title: "Opinion Essay",
    type: "Writing",
    score: 78,
    time: "18 min",
    date: "Today",
  },
  {
    title: "TH Sounds (/θ/ /ð/)",
    type: "Speaking",
    score: 85,
    time: "10 min",
    date: "Yesterday",
  },
  {
    title: "Advanced Vocab Set 3",
    type: "Vocabulary",
    score: 80,
    time: "8 min",
    date: "Yesterday",
  },
  {
    title: "Business Writing",
    type: "Writing",
    score: 70,
    time: "20 min",
    date: "2 days ago",
  },
];

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: "◈" },
  { id: "learning", label: "Learning", icon: "◎" },
  { id: "writing", label: "Writing", icon: "✍" },
  { id: "speaking", label: "Speaking", icon: "○" },
  { id: "vocabulary", label: "Vocabulary", icon: "◇" },
];

const exerciseComponents = {
  learning: LearningExercise,
  writing: WritingExercise,
  speaking: SpeakingExercise,
  vocabulary: VocabularyExercise,
};

const exerciseMeta = {
  learning: { subtitle: "Reading & Comprehension" },
  writing: { subtitle: "Composition & Expression" },
  speaking: { subtitle: "Pronunciation & Phonetics" },
  vocabulary: { subtitle: "Words & Meanings" },
};

/* ── Sub-components ─────────────────────── */
function CircularProgress({
  value,
  size = 100,
  strokeWidth = 7,
  color,
  trackColor,
  children,
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{
            transition: "stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        {children}
      </div>
    </div>
  );
}

function MiniBar({ data, accent, surface2, border, textDim }) {
  const max = Math.max(...data.map((d) => d.minutes));
  return (
    <div
      style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 72 }}
    >
      {data.map((d, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 4,
            flex: 1,
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 28,
              height: `${(d.minutes / max) * 52}px`,
              background: d.day === "Sat" ? accent : surface2,
              borderRadius: 4,
              border: `1px solid ${border}`,
              transition: "height 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
              transitionDelay: `${i * 0.05}s`,
            }}
          />
          <span
            style={{
              fontSize: 10,
              color: textDim,
              fontFamily: "var(--font-mono)",
            }}
          >
            {d.day}
          </span>
        </div>
      ))}
    </div>
  );
}

function ThemeToggle({ isDark, onToggle, t }) {
  return (
    <button
      onClick={onToggle}
      aria-label="Toggle theme"
      style={{
        position: "relative",
        width: 48,
        height: 26,
        borderRadius: 13,
        border: `1px solid ${t.border}`,
        background: isDark ? "#333" : "#E5E0DA",
        cursor: "pointer",
        transition: "background 0.3s ease",
        display: "flex",
        alignItems: "center",
        padding: "0 3px",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: 18,
          height: 18,
          borderRadius: "50%",
          background: isDark ? "#F5F0EB" : "#1A1714",
          transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          transform: isDark ? "translateX(22px)" : "translateX(0)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 10,
        }}
      >
        {isDark ? "🌙" : "☀️"}
      </div>
    </button>
  );
}

/* ── Dashboard panel ────────────────────── */
function DashboardPanel({ t, isMobile }) {
  const totalMinutes = weeklyData.reduce((a, b) => a + b.minutes, 0);
  const avgScore = Math.round(
    skillData.reduce((a, b) => a + b.value, 0) / skillData.length,
  );
  const streak = 15;

  const statsCols = isMobile ? "repeat(2, 1fr)" : "repeat(4, 1fr)";
  const midCols = isMobile ? "1fr" : "1fr 1fr";
  const tr = "background 0.4s ease, color 0.4s ease, border-color 0.4s ease";

  const card = (children, delay = 0, accent = false) => ({
    padding: isMobile ? "16px" : "20px 22px",
    background: accent
      ? `linear-gradient(135deg, ${t.accent}18, ${t.accent}08)`
      : t.surface,
    border: `1px solid ${accent ? t.accent + "40" : t.border}`,
    borderRadius: 12,
    transition: tr,
    animation: "fadeUp 0.5s ease forwards",
    animationDelay: `${delay}s`,
    opacity: 0,
    boxShadow: t.shadow,
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: isMobile ? 14 : 20,
      }}
    >
      {/* ── Stats row ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: statsCols,
          gap: isMobile ? 10 : 14,
        }}
      >
        {[
          { label: "Study Time", value: `${totalMinutes}m`, sub: "this week" },
          { label: "Avg. Score", value: `${avgScore}%`, sub: "across skills" },
          { label: "Words Learned", value: "1,247", sub: "total" },
          {
            label: "Streak",
            value: `${streak}d`,
            sub: "current",
            accent: true,
          },
        ].map((s, i) => (
          <div key={i} style={card(null, i * 0.07, s.accent)}>
            <div
              style={{
                fontSize: 10,
                color: t.textDim,
                fontFamily: "var(--font-mono)",
                letterSpacing: "0.1em",
                marginBottom: 6,
              }}
            >
              {s.label.toUpperCase()}
            </div>
            <div
              style={{
                fontSize: isMobile ? 22 : 26,
                fontWeight: 700,
                letterSpacing: "-0.03em",
                lineHeight: 1,
                color: s.accent ? t.accent : t.text,
              }}
            >
              {s.value}
            </div>
            <div style={{ fontSize: 11, color: t.textDim, marginTop: 4 }}>
              {s.sub}
            </div>
          </div>
        ))}
      </div>

      {/* ── Skills + Weekly ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: midCols,
          gap: isMobile ? 10 : 14,
        }}
      >
        {/* Skills */}
        <div
          style={{
            ...card(null, 0.28),
            padding: isMobile ? "20px 16px" : "22px 24px",
          }}
        >
          <div
            style={{
              fontSize: 10,
              color: t.textDim,
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.1em",
              marginBottom: 16,
            }}
          >
            SKILLS BREAKDOWN
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {skillData.map((skill, i) => (
              <div
                key={i}
                style={{ display: "flex", alignItems: "center", gap: 12 }}
              >
                <span
                  style={{
                    fontSize: 14,
                    width: 22,
                    textAlign: "center",
                    color: t.textDim,
                  }}
                >
                  {skill.icon}
                </span>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 5,
                    }}
                  >
                    <span
                      style={{ fontSize: 13, fontWeight: 500, color: t.text }}
                    >
                      {skill.label}
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        color: t.textDim,
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      {skill.value}%
                    </span>
                  </div>
                  <div
                    style={{
                      height: 4,
                      background: t.surface2,
                      borderRadius: 2,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        borderRadius: 2,
                        width: `${skill.value}%`,
                        background:
                          skill.value > 75
                            ? t.scoreGreen
                            : skill.value > 55
                              ? t.accent
                              : t.scoreYellow,
                        transition: "width 1s cubic-bezier(0.4, 0, 0.2, 1)",
                        transitionDelay: `${i * 0.1}s`,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly */}
        <div
          style={{
            ...card(null, 0.32),
            padding: isMobile ? "20px 16px" : "22px 24px",
          }}
        >
          <div
            style={{
              fontSize: 10,
              color: t.textDim,
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.1em",
              marginBottom: 16,
            }}
          >
            WEEKLY ACTIVITY
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: 18,
            }}
          >
            <CircularProgress
              value={Math.round((totalMinutes / 420) * 100)}
              size={isMobile ? 90 : 110}
              strokeWidth={7}
              color={t.accent}
              trackColor={t.border}
            >
              <span
                style={{
                  fontSize: isMobile ? 18 : 22,
                  fontWeight: 700,
                  color: t.text,
                  letterSpacing: "-0.02em",
                }}
              >
                {Math.round((totalMinutes / 420) * 100)}%
              </span>
              <span
                style={{
                  fontSize: 9,
                  color: t.textDim,
                  fontFamily: "var(--font-mono)",
                }}
              >
                GOAL
              </span>
            </CircularProgress>
          </div>
          <MiniBar
            data={weeklyData}
            accent={t.accent}
            surface2={t.surface2}
            border={t.border}
            textDim={t.textDim}
          />
          <div
            style={{
              marginTop: 12,
              padding: "10px 14px",
              background: t.surface2,
              borderRadius: 8,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              transition: tr,
            }}
          >
            <span style={{ fontSize: 12, color: t.textDim }}>Weekly goal</span>
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                fontFamily: "var(--font-mono)",
                color: t.text,
              }}
            >
              {totalMinutes} / 420 min
            </span>
          </div>
        </div>
      </div>

      {/* ── Recent sessions ── */}
      <div
        style={{
          ...card(null, 0.38),
          padding: isMobile ? "20px 16px" : "22px 24px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 14,
          }}
        >
          <div
            style={{
              fontSize: 10,
              color: t.textDim,
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.1em",
            }}
          >
            RECENT SESSIONS
          </div>
          <span
            style={{
              fontSize: 10,
              color: t.accent,
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.06em",
            }}
          >
            Last 7 days
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {recentSessions.map((s, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                gap: isMobile ? 6 : 0,
                padding: isMobile ? "10px 4px" : "11px 8px",
                borderBottom:
                  i < recentSessions.length - 1
                    ? `1px solid ${t.border}`
                    : "none",
              }}
            >
              <div style={{ flex: 1, minWidth: isMobile ? "100%" : 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: t.text }}>
                  {s.title}
                </div>
                <div style={{ fontSize: 11, color: t.textDim }}>{s.type}</div>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: isMobile ? 14 : 28,
                }}
              >
                <div
                  style={{
                    fontSize: 11,
                    color: t.textDim,
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {s.time}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    fontFamily: "var(--font-mono)",
                    color:
                      s.score >= 85
                        ? t.scoreGreen
                        : s.score >= 70
                          ? t.accent
                          : t.scoreYellow,
                    minWidth: 36,
                    textAlign: "right",
                  }}
                >
                  {s.score}%
                </div>
                <div
                  style={{
                    fontSize: 10,
                    color: t.textDim,
                    fontFamily: "var(--font-mono)",
                    minWidth: 60,
                    textAlign: "right",
                  }}
                >
                  {s.date}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Main App ───────────────────────────── */
const themes = {
  dark: {
    accent: "#E8553A",
    bg: "#0F0F0F",
    surface: "#1A1A1A",
    surface2: "#242424",
    text: "#F5F0EB",
    textDim: "#8A8580",
    border: "#2A2A2A",
    scoreGreen: "#4ADE80",
    scoreYellow: "#F59E0B",
    profileGrad: "linear-gradient(135deg, #6366F1, #8B5CF6)",
    shadow: "none",
    overlay: "rgba(0,0,0,0.6)",
  },
  light: {
    accent: "#D94420",
    bg: "#F5F2EE",
    surface: "#FFFFFF",
    surface2: "#F0ECE7",
    text: "#1A1714",
    textDim: "#8C8580",
    border: "#E5E0DA",
    scoreGreen: "#16A34A",
    scoreYellow: "#D97706",
    profileGrad: "linear-gradient(135deg, #6366F1, #8B5CF6)",
    shadow: "0 1px 3px rgba(0,0,0,0.05)",
    overlay: "rgba(0,0,0,0.3)",
  },
};

function useWindowWidth() {
  const [width, setWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200,
  );
  useEffect(() => {
    const handle = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handle);
    return () => window.removeEventListener("resize", handle);
  }, []);
  return width;
}

export default function App() {
  const [active, setActive] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const width = useWindowWidth();

  const isMobile = width < 768;
  const t = isDark ? themes.dark : themes.light;
  const tr =
    "background 0.4s ease, color 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease";

  // Sync CSS custom properties with current theme
  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      isDark ? "dark" : "light",
    );
  }, [isDark]);

  const mainPad = isMobile
    ? "20px 16px"
    : width < 1024
      ? "28px 24px"
      : "32px 36px";

  const ExerciseComponent = exerciseComponents[active];
  const meta = exerciseMeta[active];

  // ── Sidebar content ──────────────────────
  const sidebarContent = (
    <>
      {/* Logo */}
      <div
        style={{
          padding: isMobile
            ? "24px 20px"
            : sidebarOpen
              ? "24px 20px"
              : "24px 16px",
          borderBottom: `1px solid ${t.border}`,
          display: "flex",
          alignItems: "center",
          gap: 12,
          cursor: isMobile ? "default" : "pointer",
          transition: `padding 0.3s ease, ${tr}`,
        }}
        onClick={isMobile ? undefined : () => setSidebarOpen(!sidebarOpen)}
      >
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: 8,
            background: `linear-gradient(135deg, ${t.accent}, #F4845F)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 14,
            fontWeight: 700,
            color: "#fff",
            flexShrink: 0,
          }}
        >
          L
        </div>
        {(sidebarOpen || isMobile) && (
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: 14,
                fontWeight: 600,
                letterSpacing: "-0.02em",
                color: t.text,
              }}
            >
              Lingua
            </div>
            <div
              style={{
                fontSize: 10,
                color: t.textDim,
                fontFamily: "var(--font-mono)",
                letterSpacing: "0.06em",
              }}
            >
              ENGLISH LEARNING
            </div>
          </div>
        )}
        {isMobile && (
          <button
            onClick={() => setMobileOpen(false)}
            style={{
              background: "none",
              border: "none",
              color: t.textDim,
              fontSize: 18,
              cursor: "pointer",
              padding: 4,
            }}
          >
            ✕
          </button>
        )}
      </div>

      {/* Nav */}
      <nav style={{ padding: "12px 8px", flex: 1 }}>
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setActive(item.id);
              if (isMobile) setMobileOpen(false);
            }}
            style={{
              width: "100%",
              padding: sidebarOpen || isMobile ? "10px 14px" : "10px 0",
              display: "flex",
              alignItems: "center",
              gap: 11,
              background: active === item.id ? t.surface2 : "transparent",
              border: "none",
              borderRadius: 8,
              color: active === item.id ? t.text : t.textDim,
              cursor: "pointer",
              fontSize: 13,
              fontWeight: active === item.id ? 500 : 400,
              transition: "all 0.2s ease",
              justifyContent: sidebarOpen || isMobile ? "flex-start" : "center",
              marginBottom: 2,
              position: "relative",
            }}
          >
            {active === item.id && (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: 3,
                  height: 14,
                  background: t.accent,
                  borderRadius: 2,
                }}
              />
            )}
            <span
              style={{
                fontSize: 14,
                width: 20,
                textAlign: "center",
                flexShrink: 0,
                color: active === item.id ? t.accent : t.textDim,
              }}
            >
              {item.icon}
            </span>
            {(sidebarOpen || isMobile) && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Bottom */}
      <div style={{ borderTop: `1px solid ${t.border}`, transition: tr }}>
        {sidebarOpen || isMobile ? (
          <div
            style={{
              padding: "12px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontSize: 10,
                color: t.textDim,
                fontFamily: "var(--font-mono)",
              }}
            >
              {isDark ? "DARK" : "LIGHT"}
            </span>
            <ThemeToggle
              isDark={isDark}
              onToggle={() => setIsDark(!isDark)}
              t={t}
            />
          </div>
        ) : (
          <div
            style={{
              padding: "12px 0",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <button
              onClick={() => setIsDark(!isDark)}
              style={{
                background: "none",
                border: "none",
                fontSize: 16,
                cursor: "pointer",
              }}
            >
              {isDark ? "🌙" : "☀️"}
            </button>
          </div>
        )}
        {(sidebarOpen || isMobile) && (
          <div
            style={{
              padding: "10px 20px 16px",
              borderTop: `1px solid ${t.border}`,
              display: "flex",
              alignItems: "center",
              gap: 10,
              transition: tr,
            }}
          >
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: "50%",
                background: t.profileGrad,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                fontWeight: 600,
                color: "#fff",
              }}
            >
              M
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: t.text }}>
                Miguel
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: t.textDim,
                  fontFamily: "var(--font-mono)",
                }}
              >
                Level B1
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: t.bg,
        color: t.text,
        fontFamily: "var(--font-body)",
        transition: tr,
      }}
    >
      {/* Mobile overlay */}
      {isMobile && mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: t.overlay,
            zIndex: 40,
          }}
        />
      )}

      {/* Sidebar */}
      {isMobile ? (
        <aside
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            bottom: 0,
            width: 240,
            background: t.surface,
            zIndex: 50,
            transform: mobileOpen ? "translateX(0)" : "translateX(-100%)",
            transition: `transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), ${tr}`,
            display: "flex",
            flexDirection: "column",
            overflowY: "auto",
            borderRight: `1px solid ${t.border}`,
          }}
        >
          {sidebarContent}
        </aside>
      ) : (
        <aside
          style={{
            width: sidebarOpen ? 210 : 60,
            background: t.surface,
            borderRight: `1px solid ${t.border}`,
            display: "flex",
            flexDirection: "column",
            transition: `width 0.3s cubic-bezier(0.4, 0, 0.2, 1), ${tr}`,
            overflow: "hidden",
            flexShrink: 0,
            position: "sticky",
            top: 0,
            height: "100vh",
          }}
        >
          {sidebarContent}
        </aside>
      )}

      {/* Main */}
      <main
        style={{ flex: 1, overflow: "auto", padding: mainPad, transition: tr }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: isMobile ? 22 : 28,
            animation: "fadeUp 0.5s ease forwards",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              flex: 1,
              minWidth: 0,
            }}
          >
            {isMobile && (
              <button
                onClick={() => setMobileOpen(true)}
                style={{
                  background: t.surface,
                  border: `1px solid ${t.border}`,
                  color: t.text,
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  fontSize: 18,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  flexShrink: 0,
                  boxShadow: t.shadow,
                }}
              >
                ☰
              </button>
            )}
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontSize: 10,
                  color: t.textDim,
                  fontFamily: "var(--font-mono)",
                  letterSpacing: "0.1em",
                  marginBottom: 3,
                }}
              >
                {new Date()
                  .toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })
                  .toUpperCase()}
              </div>
              {active === "dashboard" ? (
                <>
                  <h1
                    style={{
                      fontSize: isMobile ? 19 : 24,
                      fontWeight: 600,
                      letterSpacing: "-0.03em",
                      color: t.text,
                    }}
                  >
                    Welcome back, Miguel
                  </h1>
                  {!isMobile && (
                    <p style={{ fontSize: 13, color: t.textDim, marginTop: 3 }}>
                      You're on a 15-day streak. Keep it up!
                    </p>
                  )}
                </>
              ) : (
                <>
                  <h1
                    style={{
                      fontSize: isMobile ? 19 : 24,
                      fontWeight: 600,
                      letterSpacing: "-0.03em",
                      color: t.text,
                    }}
                  >
                    {menuItems.find((m) => m.id === active)?.label}
                  </h1>
                  {!isMobile && meta && (
                    <p
                      style={{
                        fontSize: 12,
                        color: t.accent,
                        fontFamily: "var(--font-mono)",
                        letterSpacing: "0.08em",
                        marginTop: 3,
                      }}
                    >
                      {meta.subtitle.toUpperCase()}
                    </p>
                  )}
                </>
              )}
            </div>
          </div>

          {active !== "dashboard" && (
            <button
              onClick={() => setActive("dashboard")}
              style={{
                background: t.surface,
                border: `1px solid ${t.border}`,
                color: t.textDim,
                fontSize: 12,
                padding: "7px 14px",
                borderRadius: 8,
                cursor: "pointer",
                fontFamily: "var(--font-mono)",
                letterSpacing: "0.06em",
                boxShadow: t.shadow,
                transition: tr,
                flexShrink: 0,
              }}
            >
              ← Dashboard
            </button>
          )}
        </div>

        {/* Content */}
        {active === "dashboard" ? (
          <DashboardPanel t={t} isMobile={isMobile} />
        ) : (
          <div key={active} style={{ animation: "fadeUp 0.4s ease forwards" }}>
            <ExerciseComponent />
          </div>
        )}
      </main>
    </div>
  );
}
