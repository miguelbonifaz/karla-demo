import { useState, useRef, useCallback, useEffect } from "react";
import styles from "./Exercise.module.css";

const sentences = [
  {
    id: 0,
    phoneme: "/θ/",
    name: "Voiceless TH",
    text: "I think three thousand thoughts throughout the day.",
    tip: "Tongue lightly between teeth. Air flows through. No vibration.",
  },
  {
    id: 1,
    phoneme: "/ð/",
    name: "Voiced TH",
    text: "This is the mother of all breathing exercises.",
    tip: "Same position as /θ/, but vibrate your vocal cords.",
  },
  {
    id: 2,
    phoneme: "/æ/",
    name: "Flat A",
    text: "The black cat sat on a flat map and had an apple.",
    tip: "Open mouth wide, tongue low and flat. Short, sharp sound.",
  },
];

function mockSubmit(sentence, onResult) {
  const words = sentence.toLowerCase().replace(/[^\w\s]/g, "").split(/\s+/);
  // Simulate ~80% similarity with some words missed
  const missedCount = Math.floor(Math.random() * 3);
  const similarity = Math.max(60, 100 - missedCount * 10 - Math.floor(Math.random() * 10));
  const passed = similarity >= 70;

  const missedIndices = new Set();
  while (missedIndices.size < missedCount) {
    missedIndices.add(Math.floor(Math.random() * words.length));
  }

  const transcribedWords = words.map((w, i) => (missedIndices.has(i) ? "[unclear]" : w));
  const transcribed = transcribedWords.join(" ");

  setTimeout(() => {
    onResult({ similarity, passed, transcribed });
  }, 1500);
}

export default function SpeakingExercise() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [state, setState] = useState("idle"); // idle | recording | submitting | result
  const [elapsed, setElapsed] = useState(0);
  const [result, setResult] = useState(null);
  const [passed, setPassed] = useState(new Set());

  const timerRef = useRef(null);
  const sentence = sentences[currentIdx];

  useEffect(() => {
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  const startRecording = useCallback(() => {
    setResult(null);
    setElapsed(0);
    setState("recording");
    timerRef.current = setInterval(() => setElapsed((p) => p + 1), 1000);
  }, []);

  const stopRecording = useCallback(() => {
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
    setState("submitting");
    mockSubmit(sentence.text, (res) => {
      setResult(res);
      setState("result");
      if (res.passed) setPassed((p) => new Set(p).add(currentIdx));
    });
  }, [sentence, currentIdx]);

  const tryAgain = () => { setResult(null); setState("idle"); };

  const nextSentence = () => {
    if (currentIdx < sentences.length - 1) {
      setCurrentIdx((p) => p + 1);
      setResult(null);
      setState("idle");
    }
  };

  const renderComparison = (expected, transcribed) => {
    const normalize = (t) => t.toLowerCase().replace(/[^\w\s]/g, "").split(/\s+/).filter(Boolean);
    const expWords = normalize(expected);
    const actWords = normalize(transcribed);
    const origWords = expected.split(/\s+/);
    const matchedIdx = new Set();

    const matches = expWords.map((w) => {
      for (let i = 0; i < actWords.length; i++) {
        if (!matchedIdx.has(i) && actWords[i] === w) { matchedIdx.add(i); return true; }
      }
      return false;
    });

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div>
          <div style={css.compLabel}>Expected</div>
          <p style={{ fontSize: "0.95rem", lineHeight: 1.7, margin: 0 }}>
            {origWords.map((w, i) => (
              <span key={i} style={{ color: matches[i] ? "var(--success-clr)" : "var(--error-clr)", fontWeight: matches[i] ? 400 : 600 }}>
                {w}{" "}
              </span>
            ))}
          </p>
        </div>
        <div>
          <div style={css.compLabel}>You said</div>
          <p style={{ fontSize: "0.9rem", lineHeight: 1.6, color: "var(--muted)", margin: 0 }}>{transcribed}</p>
        </div>
      </div>
    );
  };

  return (
    <div className={styles.exercise}>

      {/* ── Progress ── */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {sentences.map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              height: 3,
              width: 40,
              borderRadius: 2,
              background: passed.has(i)
                ? "var(--success-clr)"
                : i === currentIdx
                  ? "var(--accent)"
                  : "var(--border)",
              transition: "background 0.3s ease",
            }} />
          </div>
        ))}
        <span style={{ fontSize: "0.68rem", color: "var(--faint)", fontFamily: "var(--font-mono)", letterSpacing: "0.08em" }}>
          {currentIdx + 1} / {sentences.length}
        </span>
      </div>

      {/* ── Sentence card ── */}
      <div style={css.sentenceCard}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 20, marginBottom: 16 }}>
          <span style={css.ipaDisplay}>{sentence.phoneme}</span>
          <div>
            <div style={{ fontSize: "0.68rem", fontFamily: "var(--font-mono)", letterSpacing: "0.12em", color: "var(--accent)", marginBottom: 4 }}>
              {sentence.name.toUpperCase()}
            </div>
            <p style={{ fontSize: "1.15rem", fontFamily: "var(--font-display)", fontWeight: 400, color: "var(--ink)", lineHeight: 1.55, margin: 0 }}>
              {sentence.text}
            </p>
          </div>
        </div>
        <div style={css.tipBox}>
          <span style={{ color: "var(--accent)", flexShrink: 0, fontSize: "0.8rem" }}>◎</span>
          <span style={{ fontSize: "0.82rem", color: "var(--muted)", lineHeight: 1.5 }}>{sentence.tip}</span>
        </div>
      </div>

      {/* ── Recorder ── */}
      {state === "idle" && (
        <div style={css.stateBox}>
          <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ position: "absolute", width: 88, height: 88, borderRadius: "50%", border: "2px solid var(--accent-l)", opacity: 0.5 }} />
            <button onClick={startRecording} style={css.micBtn}>
              <svg width="28" height="28" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
              </svg>
            </button>
          </div>
          <p style={{ fontSize: "0.78rem", color: "var(--faint)", margin: 0 }}>Tap to start recording</p>
        </div>
      )}

      {state === "recording" && (
        <div style={{ ...css.stateBox, background: "var(--error-bg)", border: "1px solid var(--error-clr)", borderOpacity: 0.3 }}>
          <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ ...css.pingRing, animationDelay: "0s", background: "var(--error-clr)" }} />
            <span style={{ ...css.pingRing, width: 96, height: 96, animationDelay: "0.2s", background: "var(--error-clr)" }} />
            <button onClick={stopRecording} style={{ ...css.micBtn, background: "var(--error-clr)" }}>
              <svg width="26" height="26" fill="currentColor" viewBox="0 0 24 24">
                <rect x="6" y="6" width="12" height="12" rx="2.5" />
              </svg>
            </button>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "1.8rem", fontWeight: 600, color: "var(--error-clr)", margin: 0, letterSpacing: "0.04em" }}>
              {formatTime(elapsed)}
            </p>
            <p style={{ fontSize: "0.75rem", color: "var(--error-clr)", opacity: 0.7, margin: "4px 0 0" }}>Recording — tap to stop</p>
          </div>
          <style>{`@keyframes speakPing { 0% { transform: scale(1); opacity: 0.4; } 100% { transform: scale(1.6); opacity: 0; } }`}</style>
        </div>
      )}

      {state === "submitting" && (
        <div style={css.stateBox}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 40 }}>
            {[0.4, 0.7, 1, 0.6, 0.9, 0.5, 0.8, 0.45, 0.75, 1, 0.6].map((h, i) => (
              <div key={i} style={{
                width: 5,
                borderRadius: 3,
                background: "var(--accent)",
                height: `${h * 100}%`,
                animation: "waveBar 0.9s ease-in-out infinite alternate",
                animationDelay: `${i * 0.08}s`,
              }} />
            ))}
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "0.85rem", fontWeight: 500, color: "var(--ink)", margin: 0 }}>Analyzing pronunciation…</p>
            <p style={{ fontSize: "0.75rem", color: "var(--faint)", margin: "4px 0 0" }}>This may take a few seconds</p>
          </div>
          <style>{`@keyframes waveBar { from { transform: scaleY(0.3); } to { transform: scaleY(1); } }`}</style>
        </div>
      )}

      {state === "result" && result && (
        <div style={{
          ...css.resultBox,
          background: result.passed ? "var(--success-bg)" : "var(--error-bg)",
          borderColor: result.passed ? "var(--success-clr)" : "var(--error-clr)",
          borderOpacity: 0.3,
        }}>
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                background: result.passed ? "var(--success-clr)" : "var(--error-clr)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: 0.15,
                position: "absolute",
              }} />
              <div style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                border: `1.5px solid ${result.passed ? "var(--success-clr)" : "var(--error-clr)"}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}>
                {result.passed ? (
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="var(--success-clr)">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                ) : (
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="var(--error-clr)">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </div>
              <div>
                <p style={{ fontSize: "0.85rem", fontWeight: 600, color: result.passed ? "var(--success-clr)" : "var(--error-clr)", margin: 0 }}>
                  {result.passed ? "Great pronunciation!" : "Keep practicing"}
                </p>
                <p style={{ fontSize: "0.75rem", color: "var(--muted)", margin: 0 }}>
                  {result.passed ? "You nailed it." : "Try reading more slowly."}
                </p>
              </div>
            </div>
            <div style={{ textAlign: "center", padding: "6px 14px", border: `1px solid ${result.passed ? "var(--success-clr)" : "var(--error-clr)"}`, borderRadius: 8, opacity: 0.7 }}>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "1.4rem", fontWeight: 700, color: result.passed ? "var(--success-clr)" : "var(--error-clr)", margin: 0, lineHeight: 1 }}>
                {result.similarity}%
              </p>
              <p style={{ fontSize: "0.62rem", color: result.passed ? "var(--success-clr)" : "var(--error-clr)", fontFamily: "var(--font-mono)", letterSpacing: "0.08em", margin: "3px 0 0", opacity: 0.7 }}>MATCH</p>
            </div>
          </div>

          {/* Comparison */}
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, padding: "16px 20px", marginBottom: 16 }}>
            {renderComparison(sentence.text, result.transcribed)}
          </div>

          {/* Actions */}
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
            {!result.passed && (
              <button onClick={tryAgain} className={styles.retryBtn} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
                </svg>
                Try Again
              </button>
            )}
            {result.passed && currentIdx < sentences.length - 1 && (
              <button onClick={nextSentence} className={styles.submitBtn} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                Next Sentence
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>
            )}
            {result.passed && currentIdx === sentences.length - 1 && (
              <div style={{ fontSize: "0.82rem", color: "var(--success-clr)", fontFamily: "var(--font-mono)", letterSpacing: "0.06em", alignSelf: "center" }}>
                ALL DONE ✓
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

const css = {
  sentenceCard: {
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: 8,
    padding: "24px 28px",
  },
  ipaDisplay: {
    fontFamily: "var(--font-display)",
    fontSize: "3.5rem",
    fontWeight: 300,
    color: "var(--accent)",
    lineHeight: 1,
    flexShrink: 0,
  },
  tipBox: {
    display: "flex",
    alignItems: "flex-start",
    gap: 10,
    padding: "12px 16px",
    background: "var(--warm-bg)",
    borderRadius: 8,
  },
  stateBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 20,
    padding: "40px 24px",
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: 8,
  },
  micBtn: {
    width: 72,
    height: 72,
    borderRadius: "50%",
    background: "var(--accent)",
    border: "none",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "opacity 0.2s, transform 0.15s",
    position: "relative",
    zIndex: 1,
  },
  pingRing: {
    position: "absolute",
    width: 72,
    height: 72,
    borderRadius: "50%",
    opacity: 0,
    animation: "speakPing 1.2s ease-out infinite",
  },
  resultBox: {
    border: "1px solid",
    borderRadius: 8,
    padding: "22px 24px",
  },
  compLabel: {
    fontSize: "0.65rem",
    fontWeight: 500,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: "var(--faint)",
    fontFamily: "var(--font-mono)",
    marginBottom: 6,
  },
};
