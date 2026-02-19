import { useState } from "react";
import styles from "./Exercise.module.css";

const prompts = [
  {
    id: "p1",
    level: "Intermediate",
    text: "Describe a place you have visited that left a strong impression on you. What made it memorable? Use specific details and sensory language.",
    tips: [
      "Use past tense consistently",
      "Include at least one metaphor",
      "Aim for 120–180 words",
    ],
  },
  {
    id: "p2",
    level: "Upper-Intermediate",
    text: "Some people believe that technology has made modern life more stressful rather than easier. Do you agree? Support your view with examples.",
    tips: [
      "State your position clearly in the opening",
      "Use linking words: however, moreover, on the other hand",
      "End with a strong conclusion",
    ],
  },
];

const prompt = prompts[0];

export default function WritingExercise() {
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const target = { min: 120, max: 180 };
  const inRange = words >= target.min && words <= target.max;

  function handleSubmit() {
    if (words < 20) return;
    setSubmitted(true);
  }

  function handleReset() {
    setText("");
    setSubmitted(false);
  }

  return (
    <div className={styles.exercise}>
      <div className={styles.promptCard}>
        <div className={styles.promptMeta}>
          <span className={styles.level}>{prompt.level}</span>
          <span className={styles.promptLabel}>Writing Prompt</span>
        </div>
        <p className={styles.promptText}>{prompt.text}</p>
        <div className={styles.tips}>
          <p className={styles.tipsLabel}>Guidance</p>
          <ul>
            {prompt.tips.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </div>
      </div>

      {!submitted ? (
        <div className={styles.writeArea}>
          <div className={styles.textareaWrap}>
            <textarea
              className={styles.textarea}
              placeholder="Begin writing here…"
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={10}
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
            disabled={words < 20}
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
                : words < target.min
                  ? `Try to expand your response by ${target.min - words} more words next time.`
                  : `Great depth — try to be more concise next time.`}
            </p>
            <button className={styles.retryBtn} onClick={handleReset}>
              Write again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
