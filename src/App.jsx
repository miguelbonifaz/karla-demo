import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  PenLine,
  Headphones,
  Mic,
  BookOpen,
  BookText,
  LetterText,
  LogOut,
} from "lucide-react";
import WritingExercise from "./components/exercises/WritingExercise";
import SpeakingExercise from "./components/exercises/SpeakingExercise";
import VocabularyExercise from "./components/exercises/VocabularyExercise";
import LearningExercise from "./components/exercises/LearningExercise";
import ListeningExercise from "./components/exercises/ListeningExercise";
import GrammarExercise from "./components/exercises/GrammarExercise";
import LoginScreen, { isAuthenticated, logout } from "./components/LoginScreen";

const INSTALL_DISMISS_KEY = "lingua-install-dismissed-at";
const INSTALL_REMINDER_MS = 1000 * 60 * 60 * 24 * 7;

/* ── Data ───────────────────────────────── */
const menuItems = [
  { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard, group: null },
  { id: "writing", label: "Writing", Icon: PenLine, group: "skills" },
  { id: "listening", label: "Listening", Icon: Headphones, group: "skills" },
  { id: "speaking", label: "Speaking", Icon: Mic, group: "skills" },
  { id: "vocabulary", label: "Vocabulary", Icon: BookOpen, group: "skills" },
  { id: "reading", label: "Reading", Icon: BookText, group: "skills" },
  { id: "grammar", label: "Grammar", Icon: LetterText, group: "skills" },
];

const exerciseComponents = {
  writing: WritingExercise,
  listening: ListeningExercise,
  speaking: SpeakingExercise,
  vocabulary: VocabularyExercise,
  reading: LearningExercise,
  grammar: GrammarExercise,
};

const exerciseMeta = {
  writing: { subtitle: "Composition & Expression" },
  listening: { subtitle: "Audio Comprehension" },
  speaking: { subtitle: "Pronunciation & Fluency" },
  vocabulary: { subtitle: "Words & Meanings" },
  reading: { subtitle: "Reading & Comprehension" },
  grammar: { subtitle: "Structure & Rules" },
};

/* ── Weekly skill plan data ─────────────── */
const TOTAL_WEEKS = 12;
const CURRENT_WEEK = 4;

const weeklyPlan = [
  {
    week: 1,
    skills: [
      {
        id: "writing",
        label: "Writing",
        Icon: PenLine,
        exercises: 3,
        done: 3,
        score: 84,
        type: "Personal Paragraph",
      },
      {
        id: "listening",
        label: "Listening",
        Icon: Headphones,
        exercises: 2,
        done: 2,
        score: 89,
        type: "Short Dialogues",
      },
      {
        id: "speaking",
        label: "Speaking",
        Icon: Mic,
        exercises: 2,
        done: 2,
        score: 81,
        type: "Read Aloud",
      },
      {
        id: "vocabulary",
        label: "Vocabulary",
        Icon: BookOpen,
        exercises: 2,
        done: 2,
        score: 86,
        type: "Home Essentials",
      },
    ],
  },
  {
    week: 2,
    skills: [
      {
        id: "writing",
        label: "Writing",
        Icon: PenLine,
        exercises: 3,
        done: 3,
        score: 85,
        type: "Routine Email",
      },
      {
        id: "reading",
        label: "Reading",
        Icon: BookText,
        exercises: 2,
        done: 2,
        score: 80,
        type: "Read & Comprehend",
      },
      {
        id: "grammar",
        label: "Grammar",
        Icon: LetterText,
        exercises: 4,
        done: 4,
        score: 83,
        type: "Present Simple Review",
      },
      {
        id: "vocabulary",
        label: "Vocabulary",
        Icon: BookOpen,
        exercises: 2,
        done: 2,
        score: 88,
        type: "Food & Shopping",
      },
    ],
  },
  {
    week: 3,
    skills: [
      {
        id: "writing",
        label: "Writing",
        Icon: PenLine,
        exercises: 4,
        done: 2,
        score: 74,
        type: "Opinion Paragraph",
      },
      {
        id: "listening",
        label: "Listening",
        Icon: Headphones,
        exercises: 2,
        done: 1,
        score: 78,
        type: "Podcast Notes",
      },
      {
        id: "grammar",
        label: "Grammar",
        Icon: LetterText,
        exercises: 5,
        done: 3,
        score: 72,
        type: "Past Tense Practice",
      },
    ],
  },
  {
    week: 4,
    skills: [
      {
        id: "writing",
        label: "Writing",
        Icon: PenLine,
        exercises: 4,
        done: 4,
        score: 82,
        type: "Free Write · Paragraph",
      },
      {
        id: "listening",
        label: "Listening",
        Icon: Headphones,
        exercises: 2,
        done: 2,
        score: 91,
        type: "Listen & Answer",
      },
      {
        id: "speaking",
        label: "Speaking",
        Icon: Mic,
        exercises: 2,
        done: 1,
        score: 76,
        type: "Read Aloud",
      },
      {
        id: "vocabulary",
        label: "Vocabulary",
        Icon: BookOpen,
        exercises: 1,
        done: 0,
        score: null,
        type: "Flashcards · 5 cards",
      },
      {
        id: "reading",
        label: "Reading",
        Icon: BookText,
        exercises: 2,
        done: 0,
        score: null,
        type: "Read & Comprehend",
      },
      {
        id: "grammar",
        label: "Grammar",
        Icon: LetterText,
        exercises: 6,
        done: 0,
        score: null,
        type: "Correction · Fill in the Blank",
      },
    ],
  },
];

const recentSessions = [
  {
    title: "Opinion Essay: Technology",
    skill: "Writing",
    score: 88,
    time: "18 min",
    date: "Today",
  },
  {
    title: "Free Write: My Hometown",
    skill: "Writing",
    score: 76,
    time: "12 min",
    date: "Today",
  },
  {
    title: "Business Podcast — Ep. 4",
    skill: "Listening",
    score: 91,
    time: "10 min",
    date: "Today",
  },
  {
    title: "Read Aloud: Daily Sentences",
    skill: "Speaking",
    score: 76,
    time: "8 min",
    date: "Yesterday",
  },
  {
    title: "Home Vocabulary Sample",
    skill: "Vocabulary",
    score: 100,
    time: "3 min",
    date: "Today",
  },
];

function isIosSafari() {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  const isIos =
    /iPad|iPhone|iPod/.test(ua) ||
    (ua.includes("Mac") &&
      typeof navigator.maxTouchPoints === "number" &&
      navigator.maxTouchPoints > 1);
  const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
  return isIos && isSafari;
}

function isStandaloneMode() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true
  );
}

function wasInstallPromptDismissed() {
  if (typeof window === "undefined") return false;
  const rawValue = window.localStorage.getItem(INSTALL_DISMISS_KEY);
  const dismissedAt = Number(rawValue);

  if (!Number.isFinite(dismissedAt)) {
    window.localStorage.removeItem(INSTALL_DISMISS_KEY);
    return false;
  }

  return Date.now() - dismissedAt < INSTALL_REMINDER_MS;
}

function usePwaInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [standalone, setStandalone] = useState(() => isStandaloneMode());
  const [iosSafari] = useState(() => isIosSafari());
  const [dismissed, setDismissed] = useState(() => wasInstallPromptDismissed());

  useEffect(() => {
    const mediaQuery = window.matchMedia("(display-mode: standalone)");
    const handleDisplayMode = (event) =>
      setStandalone(event.matches || window.navigator.standalone === true);
    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault();
      setDeferredPrompt(event);
    };
    const handleInstalled = () => {
      window.localStorage.removeItem(INSTALL_DISMISS_KEY);
      setDismissed(false);
      setDeferredPrompt(null);
      setStandalone(true);
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleDisplayMode);
    } else {
      mediaQuery.addListener(handleDisplayMode);
    }
    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleInstalled);

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handleDisplayMode);
      } else {
        mediaQuery.removeListener(handleDisplayMode);
      }
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt,
      );
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  const dismiss = () => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(INSTALL_DISMISS_KEY, String(Date.now()));
    }
    setDismissed(true);
  };

  const promptInstall = async () => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    if (outcome !== "accepted") dismiss();
    return outcome === "accepted";
  };

  return {
    canPromptInstall: Boolean(deferredPrompt),
    iosSafari,
    standalone,
    dismissed,
    shouldShow:
      !standalone && !dismissed && (Boolean(deferredPrompt) || iosSafari),
    dismiss,
    promptInstall,
  };
}

function InstallCard({ t, isMobile, installState }) {
  const cardStyle = {
    display: "flex",
    alignItems: isMobile ? "flex-start" : "center",
    justifyContent: "space-between",
    flexDirection: isMobile ? "column" : "row",
    gap: 14,
    padding: isMobile ? "16px" : "18px 20px",
    borderRadius: 12,
    border: `1px solid ${t.accent}33`,
    background: `linear-gradient(135deg, ${t.accent}1C, ${t.surface})`,
  };

  return (
    <div style={cardStyle}>
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            fontSize: 10,
            color: t.accent,
            fontFamily: "var(--font-mono)",
            letterSpacing: "0.1em",
            marginBottom: 6,
          }}
        >
          INSTALL APP
        </div>
        <div
          style={{
            fontSize: isMobile ? 15 : 16,
            fontWeight: 600,
            color: t.text,
            letterSpacing: "-0.02em",
          }}
        >
          {installState.canPromptInstall
            ? "Add Expertise to your home screen"
            : "Install Expertise from Safari"}
        </div>
        <p
          style={{
            fontSize: 12,
            color: t.textDim,
            marginTop: 4,
            maxWidth: 560,
          }}
        >
          {installState.canPromptInstall
            ? "Install Expertise for a fullscreen experience and faster relaunches from your phone."
            : "On iPhone, tap Share and choose Add to Home Screen to install Expertise as a standalone app."}
        </p>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          width: isMobile ? "100%" : "auto",
        }}
      >
        {installState.canPromptInstall && (
          <button
            onClick={installState.promptInstall}
            style={{
              background: t.accent,
              color: "#fff",
              border: "none",
              borderRadius: 10,
              padding: "10px 14px",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.02em",
              boxShadow: t.shadow,
              width: isMobile ? "100%" : "auto",
            }}
          >
            Install app
          </button>
        )}
        <button
          onClick={installState.dismiss}
          style={{
            background: "transparent",
            color: t.textDim,
            border: `1px solid ${t.border}`,
            borderRadius: 10,
            padding: "10px 14px",
            fontSize: 12,
            fontFamily: "var(--font-mono)",
            width: isMobile ? "100%" : "auto",
          }}
        >
          Maybe later
        </button>
      </div>
    </div>
  );
}

/* ── Sub-components ─────────────────────── */
function CircularProgress({
  value,
  size = 80,
  strokeWidth = 6,
  color,
  trackColor,
  children,
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  return (
    <div
      style={{ position: "relative", width: size, height: size, flexShrink: 0 }}
    >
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
            transition: "stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)",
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
function DashboardPanel({ t, isMobile, onNavigate, installState }) {
  const tr = "background 0.4s ease, color 0.4s ease, border-color 0.4s ease";
  const currentWeekPlan = weeklyPlan.find(
    (week) => week.week === CURRENT_WEEK,
  ) ?? {
    week: CURRENT_WEEK,
    skills: [],
  };
  const currentWeekSkills = currentWeekPlan.skills;
  const totalExercises = currentWeekSkills.reduce(
    (sum, skill) => sum + skill.exercises,
    0,
  );
  const doneExercises = currentWeekSkills.reduce(
    (sum, skill) => sum + skill.done,
    0,
  );
  const weekProgress =
    totalExercises > 0 ? Math.round((doneExercises / totalExercises) * 100) : 0;
  const completedWeeks = weeklyPlan.filter(
    (week) =>
      week.skills.length > 0 &&
      week.skills.every((skill) => skill.done >= skill.exercises),
  ).length;
  const priorWeeks = weeklyPlan.filter((week) => week.week < CURRENT_WEEK);
  const overdueWeeks = priorWeeks.filter((week) =>
    week.skills.some((skill) => skill.done < skill.exercises),
  );
  const overdueSkills = overdueWeeks.flatMap((week) =>
    week.skills
      .filter((skill) => skill.done < skill.exercises)
      .map((skill) => ({
        ...skill,
        week: week.week,
        remaining: skill.exercises - skill.done,
      })),
  );
  const courseProgress = Math.round((completedWeeks / TOTAL_WEEKS) * 100);

  const scoreColor = (score) =>
    score >= 85 ? t.scoreGreen : score >= 70 ? t.accent : t.scoreYellow;

  const skillStatusColor = (s) => {
    if (s.done === s.exercises) return t.scoreGreen;
    if (s.done > 0) return t.accent;
    return t.textDim;
  };

  const card = {
    background: t.surface,
    border: `1px solid ${t.border}`,
    borderRadius: 12,
    transition: tr,
    boxShadow: t.shadow,
  };

  const label = {
    fontSize: 10,
    color: t.textDim,
    fontFamily: "var(--font-mono)",
    letterSpacing: "0.1em",
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: isMobile ? 14 : 18,
      }}
    >
      {installState.shouldShow && (
        <InstallCard t={t} isMobile={isMobile} installState={installState} />
      )}

      {/* ── Row 1: Stats ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(4,1fr)",
          gap: isMobile ? 10 : 14,
        }}
      >
        {[
          { label: "Current Level", value: "B1", sub: "Intermediate" },
          {
            label: "Week Progress",
            value: `${doneExercises}/${totalExercises}`,
            sub: "exercises done",
          },
          {
            label: "Course",
            value: `Wk ${CURRENT_WEEK}`,
            sub: overdueWeeks.length
              ? `${overdueWeeks.length} overdue week${overdueWeeks.length > 1 ? "s" : ""}`
              : "on schedule",
          },
          {
            label: "Streak",
            value: "15d",
            sub: `${completedWeeks} week${completedWeeks === 1 ? "" : "s"} fully completed`,
            accent: true,
          },
        ].map((s, i) => (
          <div
            key={i}
            style={{
              ...card,
              padding: isMobile ? "14px 16px" : "18px 20px",
              animation: "fadeUp 0.5s ease forwards",
              animationDelay: `${i * 0.06}s`,
              opacity: 0,
              background: s.accent
                ? `linear-gradient(135deg, ${t.accent}18, ${t.accent}06)`
                : t.surface,
              border: `1px solid ${s.accent ? t.accent + "40" : t.border}`,
            }}
          >
            <div style={{ ...label, marginBottom: 6 }}>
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

      {/* ── Row 2: This Week + Course Progress ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 280px",
          gap: isMobile ? 14 : 14,
        }}
      >
        {/* This Week Skills */}
        <div
          style={{
            ...card,
            padding: isMobile ? "18px 16px" : "22px 24px",
            animation: "fadeUp 0.5s ease forwards",
            animationDelay: "0.24s",
            opacity: 0,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 18,
            }}
          >
            <div style={label}>THIS WEEK</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  height: 4,
                  width: 80,
                  background: t.surface2,
                  borderRadius: 2,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${weekProgress}%`,
                    background: t.accent,
                    borderRadius: 2,
                    transition: "width 1s ease",
                  }}
                />
              </div>
              <span style={{ ...label, color: t.accent }}>{weekProgress}%</span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {currentWeekSkills.map((s, i) => (
              <button
                key={s.id}
                onClick={() => onNavigate(s.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "11px 12px",
                  background: "transparent",
                  border: "none",
                  borderRadius: 8,
                  cursor: "pointer",
                  textAlign: "left",
                  width: "100%",
                  transition: "background 0.15s ease",
                  animation: "fadeUp 0.4s ease forwards",
                  animationDelay: `${0.28 + i * 0.05}s`,
                  opacity: 0,
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = t.surface2)
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
              >
                {/* Icon */}
                <s.Icon
                  size={16}
                  style={{ flexShrink: 0, color: t.iconColor }}
                />

                {/* Label + type */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: t.text }}>
                    {s.label}
                  </div>
                  <div style={{ fontSize: 11, color: t.textDim, marginTop: 1 }}>
                    {s.type}
                  </div>
                </div>

                {/* Progress dots */}
                <div style={{ display: "flex", gap: 4, flexShrink: 0 }}>
                  {Array.from({ length: s.exercises }).map((_, j) => (
                    <div
                      key={j}
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        background: j < s.done ? skillStatusColor(s) : t.border,
                        transition: "background 0.3s ease",
                      }}
                    />
                  ))}
                </div>

                {/* Score or status */}
                <div
                  style={{ minWidth: 44, textAlign: "right", flexShrink: 0 }}
                >
                  {s.score !== null ? (
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        fontFamily: "var(--font-mono)",
                        color: scoreColor(s.score),
                      }}
                    >
                      {s.score}%
                    </span>
                  ) : s.done > 0 ? (
                    <span
                      style={{
                        fontSize: 10,
                        color: t.accent,
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      IN PROGRESS
                    </span>
                  ) : (
                    <span
                      style={{
                        fontSize: 10,
                        color: t.textDim,
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      PENDING
                    </span>
                  )}
                </div>

                {/* Arrow */}
                <span style={{ fontSize: 12, color: t.textDim, flexShrink: 0 }}>
                  →
                </span>
              </button>
            ))}
          </div>

          {overdueSkills.length > 0 && (
            <div
              style={{
                marginTop: 18,
                paddingTop: 16,
                borderTop: `1px solid ${t.border}`,
              }}
            >
              <div style={{ ...label, marginBottom: 12, color: t.accent }}>
                CARRIED OVER FROM PREVIOUS WEEKS
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {overdueSkills.map((skill, i) => (
                  <div
                    key={`${skill.week}-${skill.id}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "10px 12px",
                      borderRadius: 8,
                      background: t.surface2,
                      animation: "fadeUp 0.4s ease forwards",
                      animationDelay: `${0.52 + i * 0.05}s`,
                      opacity: 0,
                    }}
                  >
                    <skill.Icon
                      size={15}
                      style={{ flexShrink: 0, color: t.accent }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{ fontSize: 12, fontWeight: 500, color: t.text }}
                      >
                        {skill.label}
                      </div>
                      <div
                        style={{ fontSize: 11, color: t.textDim, marginTop: 1 }}
                      >
                        Week {skill.week} · {skill.remaining} pending
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: 10,
                        color: t.accent,
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      {skill.done}/{skill.exercises}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Course Progress */}
        <div
          style={{
            ...card,
            padding: isMobile ? "18px 16px" : "22px 24px",
            animation: "fadeUp 0.5s ease forwards",
            animationDelay: "0.28s",
            opacity: 0,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div style={label}>COURSE PROGRESS</div>

          {/* Ring */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <CircularProgress
              value={courseProgress}
              size={100}
              strokeWidth={7}
              color={t.accent}
              trackColor={t.border}
            >
              <span
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  color: t.text,
                  letterSpacing: "-0.02em",
                }}
              >
                {courseProgress}%
              </span>
              <span
                style={{
                  fontSize: 9,
                  color: t.textDim,
                  fontFamily: "var(--font-mono)",
                }}
              >
                DONE
              </span>
            </CircularProgress>
          </div>

          {/* Weeks grid */}
          <div>
            <div style={{ ...label, marginBottom: 10 }}>WEEK TIMELINE</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
              {Array.from({ length: TOTAL_WEEKS }).map((_, i) => {
                const wk = i + 1;
                const weekData = weeklyPlan.find((week) => week.week === wk);
                const isComplete =
                  weekData?.skills.length > 0 &&
                  weekData.skills.every(
                    (skill) => skill.done >= skill.exercises,
                  );
                const isCurrent = wk === CURRENT_WEEK;
                return (
                  <div
                    key={i}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 6,
                      background: isComplete
                        ? t.accent + "30"
                        : isCurrent
                          ? t.accent
                          : t.surface2,
                      border: `1px solid ${isComplete ? t.accent + "50" : isCurrent ? t.accent : t.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 9,
                      fontFamily: "var(--font-mono)",
                      color: isCurrent
                        ? "#fff"
                        : isComplete
                          ? t.accent
                          : t.textDim,
                      fontWeight: isCurrent ? 700 : 400,
                    }}
                  >
                    {wk}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stats */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              marginTop: "auto",
            }}
          >
            {[
              { l: "Completed weeks", v: `${completedWeeks} / ${TOTAL_WEEKS}` },
              { l: "Current week", v: `Week ${CURRENT_WEEK}` },
              { l: "Overdue weeks", v: String(overdueWeeks.length) },
            ].map((r, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontSize: 11, color: t.textDim }}>{r.l}</span>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    fontFamily: "var(--font-mono)",
                    color: t.text,
                  }}
                >
                  {r.v}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Row 3: Recent Activity ── */}
      <div
        style={{
          ...card,
          padding: isMobile ? "18px 16px" : "22px 24px",
          animation: "fadeUp 0.5s ease forwards",
          animationDelay: "0.36s",
          opacity: 0,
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
          <div style={label}>RECENT ACTIVITY</div>
          <span style={{ ...label, color: t.accent }}>Last 7 days</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {recentSessions.map((s, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: isMobile ? 8 : 0,
                padding: isMobile ? "10px 4px" : "10px 8px",
                borderBottom:
                  i < recentSessions.length - 1
                    ? `1px solid ${t.border}`
                    : "none",
                flexWrap: isMobile ? "wrap" : "nowrap",
              }}
            >
              <div style={{ flex: 1, minWidth: isMobile ? "100%" : 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: t.text }}>
                  {s.title}
                </div>
                <div style={{ fontSize: 11, color: t.textDim, marginTop: 1 }}>
                  {s.skill}
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: isMobile ? 16 : 28,
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    color: t.textDim,
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {s.time}
                </span>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    fontFamily: "var(--font-mono)",
                    color: scoreColor(s.score),
                    minWidth: 36,
                    textAlign: "right",
                  }}
                >
                  {s.score}%
                </span>
                <span
                  style={{
                    fontSize: 10,
                    color: t.textDim,
                    fontFamily: "var(--font-mono)",
                    minWidth: 58,
                    textAlign: "right",
                  }}
                >
                  {s.date}
                </span>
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
    accent: "#2EC4B6",
    iconColor: "#B8B0A8",
    bg: "#0F0F0F",
    surface: "#1A1A1A",
    surface2: "#242424",
    text: "#F5F0EB",
    textDim: "#8A8580",
    border: "#2A2A2A",
    scoreGreen: "#4ADE80",
    scoreYellow: "#F59E0B",
    profileGrad: "linear-gradient(135deg, #1B4F72, #2EC4B6)",
    shadow: "none",
    overlay: "rgba(0,0,0,0.6)",
  },
  light: {
    accent: "#1B4F72",
    iconColor: "#6E6761",
    bg: "#F5F2EE",
    surface: "#FFFFFF",
    surface2: "#F0ECE7",
    text: "#1A1714",
    textDim: "#8C8580",
    border: "#E5E0DA",
    scoreGreen: "#16A34A",
    scoreYellow: "#D97706",
    profileGrad: "linear-gradient(135deg, #1B4F72, #2EC4B6)",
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
  const [authed, setAuthed] = useState(() => isAuthenticated());
  const [active, setActive] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const width = useWindowWidth();
  const installState = usePwaInstall();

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
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute("content", isDark ? "#0F0F0F" : "#F5F2EE");
    }
  }, [isDark]);

  if (!authed) {
    return (
      <LoginScreen t={t} isMobile={isMobile} onLogin={() => setAuthed(true)} />
    );
  }

  const mainPad = isMobile
    ? "20px 16px"
    : width < 1024
      ? "28px 24px"
      : "32px 36px";

  const ExerciseComponent =
    active !== "dashboard" ? exerciseComponents[active] : null;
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
        <img
          src="/expertise-logo.png"
          alt="Expertise"
          style={{
            width: 150,
            objectFit: "contain",
            flexShrink: 0,
          }}
        />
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
      <nav style={{ padding: "12px 8px", flex: 1, overflowY: "auto" }}>
        {/* Dashboard */}
        {menuItems
          .filter((m) => !m.group)
          .map((item) => (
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
                justifyContent:
                  sidebarOpen || isMobile ? "flex-start" : "center",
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
              <item.Icon
                size={16}
                style={{
                  flexShrink: 0,
                  color: active === item.id ? t.accent : t.textDim,
                }}
              />
              {(sidebarOpen || isMobile) && <span>{item.label}</span>}
            </button>
          ))}

        {/* Skills section label */}
        {(sidebarOpen || isMobile) && (
          <div
            style={{
              fontSize: 9,
              color: t.textDim,
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.12em",
              padding: "14px 14px 6px",
              opacity: 0.6,
            }}
          >
            SKILLS
          </div>
        )}
        {!(sidebarOpen || isMobile) && (
          <div
            style={{ height: 1, background: t.border, margin: "10px 8px" }}
          />
        )}

        {/* Skill items */}
        {menuItems
          .filter((m) => m.group === "skills")
          .map((item) => (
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
                justifyContent:
                  sidebarOpen || isMobile ? "flex-start" : "center",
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
              <item.Icon
                size={16}
                style={{
                  flexShrink: 0,
                  color: active === item.id ? t.accent : t.textDim,
                }}
              />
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
            <div style={{ flex: 1 }}>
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
            <button
              onClick={() => {
                logout();
                setAuthed(false);
                setActive("dashboard");
              }}
              title="Sign out"
              style={{
                background: "none",
                border: "none",
                color: t.textDim,
                cursor: "pointer",
                padding: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 6,
                transition: "color 0.2s ease",
              }}
            >
              <LogOut size={14} />
            </button>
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
      <main style={{ flex: 1, overflow: "auto", transition: tr }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: mainPad }}>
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
                      <p
                        style={{ fontSize: 13, color: t.textDim, marginTop: 3 }}
                      >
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
            <DashboardPanel
              t={t}
              isMobile={isMobile}
              onNavigate={setActive}
              installState={installState}
            />
          ) : (
            <div
              key={active}
              style={{ animation: "fadeUp 0.4s ease forwards" }}
            >
              <ExerciseComponent />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
