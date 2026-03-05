import { useState } from "react";
import styles from "./Exercise.module.css";

const prompts = [
  {
    id: "p1",
    type: "guided",
    level: "A1 - Beginner",
    title: "My Daily Routine",
    intro:
      "Hi! Let's practice writing about your day. Write a few sentences about what you do every day. Don't worry about mistakes, just try!",
    prompt:
      "Write about your daily routine. For example: What time do you wake up? What do you eat? What do you do in the afternoon?",
    questions: [
      "What time do you wake up?",
      "What do you eat for breakfast?",
      "What do you do after school or work?",
    ],
    hints: [
      "Use simple words like 'I wake up at 7 o'clock.'",
      "Write about things you do every day.",
    ],
    wordTarget: { min: 20, max: 80 },
  },
  {
    id: "p2",
    type: "guided",
    level: "A1 - Beginner",
    title: "Write About Your Favorite Food",
    intro:
      "Let's write a short paragraph about your favorite food. Tell me what it is, why you like it, and when you eat it.",
    prompt: "Write 3-5 sentences about your favorite food.",
    questions: [
      "What is your favorite food?",
      "Why do you like it?",
      "When do you eat it?",
    ],
    hints: [
      "Start with: 'My favorite food is …'",
      "Use simple words like 'I like it because it is tasty.'",
    ],
    wordTarget: { min: 20, max: 80 },
  },
];

export default function WritingExercise() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [done, setDone] = useState(false);

  const total = prompts.length;
  const prompt = prompts[currentIndex];
  const progress = ((currentIndex + (submitted ? 1 : 0)) / total) * 100;

  const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const { min, max } = prompt.wordTarget;
  const inRange = words >= min && words <= max;

  function handleSubmit() {
    if (words < min) return;
    setSubmitted(true);
  }

  function handleNext() {
    if (currentIndex < total - 1) {
      setCurrentIndex((i) => i + 1);
      setText("");
      setSubmitted(false);
    } else {
      setDone(true);
    }
  }

  function handleRestart() {
    setCurrentIndex(0);
    setText("");
    setSubmitted(false);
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
          <p className={styles.doneSub}>
            You finished all {total} writing exercises. Keep practising to build
            fluency and confidence.
          </p>
          <button className={styles.submitBtn} onClick={handleRestart}>
            Start over
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.exercise}>
      {/* Progress row */}
      <div className={styles.vocabProgress}>
        <span className={styles.vocabCount}>
          Exercise {currentIndex + 1}/{total}
        </span>
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className={styles.vocabCount}>{Math.round(progress)}%</span>
      </div>

      {/* Prompt card */}
      <div className={styles.promptCard}>
        <div className={styles.promptMeta}>
          <span className={styles.level}>{prompt.level}</span>
          <span className={styles.promptLabel}>Writing Prompt</span>
        </div>

        <p className={styles.promptIntro}>{prompt.intro}</p>

        <div className={styles.promptBox}>
          <p className={styles.promptBoxText}>{prompt.prompt}</p>
        </div>

        {prompt.questions && (
          <div className={styles.writingQuestions}>
            <p className={styles.writingQLabel}>Questions:</p>
            <ol className={styles.writingQList}>
              {prompt.questions.map((q, i) => (
                <li key={i}>{q}</li>
              ))}
            </ol>
          </div>
        )}

        {prompt.hints && (
          <div className={styles.tips}>
            <p className={styles.tipsLabel}>Hints:</p>
            <ul>
              {prompt.hints.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Write area / result */}
      {!submitted ? (
        <div className={styles.writeArea}>
          <div className={styles.textareaWrap}>
            <textarea
              className={styles.textarea}
              placeholder="Begin writing here…"
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={6}
            />
            <div
              className={`${styles.wordCount} ${inRange ? styles.inRange : ""}`}
            >
              {words} words
              {inRange && <span className={styles.checkMark}> ✓</span>}
            </div>
          </div>
          <button
            className={styles.submitBtn}
            onClick={handleSubmit}
            disabled={words < min}
          >
            Submit Writing
          </button>
        </div>
      ) : (
        <div className={styles.writingResult}>
          <div className={styles.submittedText}>
            <p className={styles.submittedLabel}>Your response</p>
            <p className={styles.submittedBody}>{text}</p>
          </div>
          <div className={styles.writingFeedback}>
            <p className={styles.feedbackTitle}>Well done.</p>
            <p className={styles.feedbackSub}>
              You wrote <strong>{words} words</strong>.{" "}
              {inRange
                ? "You hit the target range."
                : words < min
                  ? `Try to expand your response by ${min - words} more words next time.`
                  : `Great depth — try to be more concise next time.`}
            </p>
            <div className={styles.writingActions}>
              <button className={styles.retryBtn} onClick={() => setSubmitted(false)}>
                Rewrite
              </button>
              <button className={styles.submitBtn} onClick={handleNext}>
                {currentIndex < total - 1 ? "Next exercise →" : "Finish"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
