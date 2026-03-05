import { useState } from "react";
import styles from "./Exercise.module.css";

const exercises = [
  // 1 — Situational (fill-in-the-blank with options)
  {
    id: "g1",
    type: "situational",
    title: "Daily Routines",
    instruction: "Complete the sentences by choosing the correct word for each blank.",
    questions: [
      "She ___ (go / goes / going) to work every day at 8 a.m.",
      "They ___ (don't / doesn't / isn't) eat meat.",
      "I ___ (am / is / are) learning English right now.",
      "He ___ (have / has / had) a meeting every Monday.",
    ],
    answers: ["goes", "don't", "am", "has"],
  },
  // 2 — Correction
  {
    id: "g2",
    type: "correction",
    title: "Spot the Errors",
    instruction: "Each sentence has one grammatical error. Click the wrong word and type the correct one.",
    sentences: [
      "She don't like coffee in the morning.",
      "I have went to the supermarket yesterday.",
      "They was happy when they heard the news.",
      "He play football every Saturday with his friends.",
    ],
    answers: [
      "She doesn't like coffee in the morning.",
      "I went to the supermarket yesterday.",
      "They were happy when they heard the news.",
      "He plays football every Saturday with his friends.",
    ],
  },
  // 3 — Reorder
  {
    id: "g3",
    type: "reorder",
    title: "Build the Sentence",
    instruction: "Tap the words in the correct order to form a proper sentence.",
    scrambled: [
      ["morning", "every", "coffee", "drinks", "She"],
      ["the", "did", "last", "you", "What", "weekend", "do"],
      ["usually", "bus", "take", "I", "to", "work", "the"],
    ],
    answers: [
      "She drinks coffee every morning",
      "What did you do last weekend",
      "I usually take the bus to work",
    ],
  },
];

/* ── Situational ─────────────────────────── */
function SituationalExercise({ exercise, onSubmit }) {
  const [selected, setSelected] = useState({});
  const allAnswered = Object.keys(selected).length === exercise.questions.length;

  function parseQuestion(q) {
    const regex = /___\s*\(([^)]+)\)/g;
    const parts = [];
    let last = 0;
    let match;
    while ((match = regex.exec(q)) !== null) {
      if (match.index > last) parts.push({ type: "text", value: q.slice(last, match.index) });
      const options = match[1].split("/").map((o) => o.trim());
      parts.push({ type: "blank", options });
      last = match.index + match[0].length;
    }
    if (last < q.length) parts.push({ type: "text", value: q.slice(last) });
    return parts;
  }

  return (
    <div className={styles.exercise}>
      <div className={styles.promptCard}>
        <div className={styles.promptMeta}>
          <span className={styles.level}>Grammar</span>
          <span className={styles.promptLabel}>Fill in the blank</span>
        </div>
        <p className={styles.playerTitle}>{exercise.title}</p>
        <p className={styles.playerDesc}>{exercise.instruction}</p>
      </div>

      <div className={styles.questions}>
        {exercise.questions.map((q, qi) => {
          const parts = parseQuestion(q);
          return (
            <div key={qi} className={styles.question}>
              <p className={styles.questionText}>
                <span className={styles.questionNum}>{qi + 1}.</span>{" "}
                {parts.map((part, pi) =>
                  part.type === "text" ? (
                    <span key={pi}>{part.value}</span>
                  ) : (
                    <span key={pi} className={styles.inlineOptions}>
                      {part.options.map((opt) => (
                        <button
                          key={opt}
                          className={`${styles.chipOption} ${selected[qi] === opt ? styles.chipSelected : ""}`}
                          onClick={() => setSelected((prev) => ({ ...prev, [qi]: opt }))}
                        >
                          {opt}
                        </button>
                      ))}
                    </span>
                  )
                )}
              </p>
            </div>
          );
        })}
      </div>

      <button className={styles.submitBtn} disabled={!allAnswered} onClick={() => onSubmit(selected)}>
        Check answers
      </button>
    </div>
  );
}

/* ── Correction ──────────────────────────── */
function CorrectionExercise({ exercise, onSubmit }) {
  const [edits, setEdits] = useState({});
  const [editing, setEditing] = useState(null);

  function getWords(s) { return s.split(/\s+/).filter(Boolean); }
  function key(si, wi) { return `${si}-${wi}`; }

  function handleWordClick(si, wi) {
    setEditing({ si, wi });
  }

  function handleChange(val) {
    if (!editing) return;
    setEdits((prev) => ({ ...prev, [key(editing.si, editing.wi)]: val }));
  }

  function handleBlur() { setEditing(null); }

  const allEdited = exercise.sentences.every((_, si) =>
    getWords(exercise.sentences[si]).some((_, wi) => edits[key(si, wi)] !== undefined)
  );

  function buildAnswers() {
    return exercise.sentences.map((s, si) =>
      getWords(s).map((w, wi) => edits[key(si, wi)] ?? w).join(" ")
    );
  }

  return (
    <div className={styles.exercise}>
      <div className={styles.promptCard}>
        <div className={styles.promptMeta}>
          <span className={styles.level}>Grammar</span>
          <span className={styles.promptLabel}>Error correction</span>
        </div>
        <p className={styles.playerTitle}>{exercise.title}</p>
        <p className={styles.playerDesc}>{exercise.instruction}</p>
      </div>

      <div className={styles.questions}>
        {exercise.sentences.map((sentence, si) => {
          const words = getWords(sentence);
          return (
            <div key={si} className={`${styles.option} ${styles.correctionRow}`}>
              <span className={styles.questionNum}>{si + 1}.</span>
              <span className={styles.correctionWords}>
                {words.map((word, wi) => {
                  const k = key(si, wi);
                  const isEditing = editing?.si === si && editing?.wi === wi;
                  const edited = edits[k];

                  if (isEditing) {
                    return (
                      <input
                        key={wi}
                        autoFocus
                        type="text"
                        defaultValue={edited ?? word}
                        onChange={(e) => handleChange(e.target.value)}
                        onBlur={handleBlur}
                        onKeyDown={(e) => e.key === "Enter" && handleBlur()}
                        className={styles.correctionInput}
                      />
                    );
                  }
                  if (edited !== undefined) {
                    return (
                      <span key={wi} className={styles.correctionEdited} onClick={() => handleWordClick(si, wi)}>
                        <span className={styles.correctionStrike}>{word}</span>
                        <span className={styles.correctionNew}>{edited}</span>
                      </span>
                    );
                  }
                  return (
                    <span key={wi} className={styles.correctionWord} onClick={() => handleWordClick(si, wi)}>
                      {word}
                    </span>
                  );
                })}
              </span>
            </div>
          );
        })}
      </div>

      <button className={styles.submitBtn} disabled={!allEdited} onClick={() => onSubmit(buildAnswers())}>
        Check answers
      </button>
    </div>
  );
}

/* ── Reorder ─────────────────────────────── */
function ReorderExercise({ exercise, onSubmit }) {
  const [orders, setOrders] = useState(exercise.scrambled.map(() => []));

  function toggle(si, wi) {
    setOrders((prev) => {
      const order = prev[si];
      const next = order.includes(wi) ? order.filter((i) => i !== wi) : [...order, wi];
      return prev.map((o, i) => (i === si ? next : o));
    });
  }

  function clear(si) {
    setOrders((prev) => prev.map((o, i) => (i === si ? [] : o)));
  }

  const allComplete = exercise.scrambled.every((words, si) => orders[si].length === words.length);

  function buildAnswers() {
    return exercise.scrambled.map((words, si) => orders[si].map((i) => words[i]).join(" "));
  }

  return (
    <div className={styles.exercise}>
      <div className={styles.promptCard}>
        <div className={styles.promptMeta}>
          <span className={styles.level}>Grammar</span>
          <span className={styles.promptLabel}>Reorder</span>
        </div>
        <p className={styles.playerTitle}>{exercise.title}</p>
        <p className={styles.playerDesc}>{exercise.instruction}</p>
      </div>

      <div className={styles.questions}>
        {exercise.scrambled.map((words, si) => {
          const order = orders[si];
          const built = order.map((i) => words[i]).join(" ");
          return (
            <div key={si} className={styles.reorderBlock}>
              <div className={styles.reorderMeta}>
                <span className={styles.questionNum}>{si + 1}.</span>
                {order.length > 0 && (
                  <button className={styles.clearBtn} onClick={() => clear(si)}>Clear</button>
                )}
              </div>
              <div className={styles.reorderAnswer}>
                {built || <span className={styles.reorderPlaceholder}>Tap words below…</span>}
              </div>
              <div className={styles.reorderChips}>
                {words.map((word, wi) => (
                  <button
                    key={wi}
                    className={`${styles.chip} ${order.includes(wi) ? styles.chipUsed : ""}`}
                    onClick={() => toggle(si, wi)}
                  >
                    {word}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <button className={styles.submitBtn} disabled={!allComplete} onClick={() => onSubmit(buildAnswers())}>
        Check answers
      </button>
    </div>
  );
}

/* ── Results ─────────────────────────────── */
function Results({ exercise, userAnswers, onRetry, onNext, isLast }) {
  let score = 0;
  let total = 0;

  if (exercise.type === "situational") {
    total = exercise.answers.length;
    exercise.answers.forEach((ans, i) => {
      if (userAnswers[i]?.toLowerCase() === ans.toLowerCase()) score++;
    });
  } else if (exercise.type === "correction" || exercise.type === "reorder") {
    total = exercise.answers.length;
    userAnswers.forEach((ans, i) => {
      if (ans.trim().toLowerCase() === exercise.answers[i].trim().toLowerCase()) score++;
    });
  }

  const pct = Math.round((score / total) * 100);

  return (
    <div className={styles.exercise}>
      <div className={styles.result}>
        <p className={styles.score}>{score}/{total}</p>
        <p className={styles.scoreSub}>
          {pct === 100 ? "Perfect! Excellent grammar." : pct >= 60 ? "Good effort. Keep practising." : "Review and try again."}
        </p>
        <div className={styles.writingActions}>
          <button className={styles.retryBtn} onClick={onRetry}>Try again</button>
          <button className={styles.submitBtn} onClick={onNext}>
            {isLast ? "Finish" : "Next exercise →"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Main ────────────────────────────────── */
export default function GrammarExercise() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState(null);
  const [done, setDone] = useState(false);

  const total = exercises.length;
  const exercise = exercises[currentIndex];
  const progress = ((currentIndex + (userAnswers ? 1 : 0)) / total) * 100;

  function handleSubmit(answers) {
    setUserAnswers(answers);
  }

  function handleRetry() {
    setUserAnswers(null);
  }

  function handleNext() {
    if (currentIndex < total - 1) {
      setCurrentIndex((i) => i + 1);
      setUserAnswers(null);
    } else {
      setDone(true);
    }
  }

  function handleRestart() {
    setCurrentIndex(0);
    setUserAnswers(null);
    setDone(false);
  }

  if (done) {
    return (
      <div className={styles.exercise}>
        <div className={styles.vocabProgress}>
          <span className={styles.vocabCount}>{total}/{total}</span>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: "100%" }} />
          </div>
          <span className={styles.vocabCount}>100%</span>
        </div>
        <div className={styles.vocabDone}>
          <p className={styles.doneNumber}>{total}</p>
          <p className={styles.doneLabel}>Exercises complete</p>
          <p className={styles.doneSub}>You finished all {total} grammar exercises. Keep practising every day.</p>
          <button className={styles.submitBtn} onClick={handleRestart}>Start over</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.exercise}>
      <div className={styles.vocabProgress}>
        <span className={styles.vocabCount}>Exercise {currentIndex + 1}/{total}</span>
        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: `${progress}%` }} />
        </div>
        <span className={styles.vocabCount}>{Math.round(progress)}%</span>
      </div>

      {userAnswers ? (
        <Results
          exercise={exercise}
          userAnswers={userAnswers}
          onRetry={handleRetry}
          onNext={handleNext}
          isLast={currentIndex === total - 1}
        />
      ) : exercise.type === "situational" ? (
        <SituationalExercise key={exercise.id} exercise={exercise} onSubmit={handleSubmit} />
      ) : exercise.type === "correction" ? (
        <CorrectionExercise key={exercise.id} exercise={exercise} onSubmit={handleSubmit} />
      ) : (
        <ReorderExercise key={exercise.id} exercise={exercise} onSubmit={handleSubmit} />
      )}
    </div>
  );
}
