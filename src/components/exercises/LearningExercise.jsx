import { useState } from "react";
import styles from "./Exercise.module.css";

const passage = {
  title: "The Art of Slow Travel",
  body: `In an era of instant gratification, a growing number of travelers are choosing to move through the world more deliberately. Slow travel is not merely about taking fewer flights or spending more time in a single place—it is a philosophy. It asks us to trade the anxiety of itineraries for the pleasure of observation.

When you stay in a neighbourhood for two weeks instead of two days, you begin to notice things. The baker who opens at six, the particular slant of afternoon light on a particular street, the way locals greet one another. You stop being a tourist and start being, briefly, a resident.

Psychologists have found that novelty itself—not quantity—produces lasting memories. A single afternoon spent getting genuinely lost in an unfamiliar city may leave a more vivid impression than a rushed tour of ten landmarks.`,
};

const questions = [
  {
    id: "q1",
    text: "According to the passage, what does slow travel ask us to trade?",
    options: [
      "Flight tickets for train tickets",
      "The anxiety of itineraries for the pleasure of observation",
      "Quantity of destinations for quality of food",
      "Hotels for homestays",
    ],
    correct: 1,
  },
  {
    id: "q2",
    text: "What happens when a traveler stays in a neighbourhood for two weeks?",
    options: [
      "They grow bored and want to move on",
      "They meet many other tourists",
      "They begin to notice everyday details and feel like a resident",
      "They become experts in local history",
    ],
    correct: 2,
  },
  {
    id: "q3",
    text: "What do psychologists suggest produces lasting memories?",
    options: [
      "Quantity of landmarks visited",
      "Novelty itself, not quantity",
      "Taking many photographs",
      "Reading guidebooks in advance",
    ],
    correct: 1,
  },
];

export default function LearningExercise() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const score = submitted
    ? questions.filter((q, i) => answers[q.id] === q.correct).length
    : null;

  function handleSelect(qid, idx) {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qid]: idx }));
  }

  function handleSubmit() {
    if (Object.keys(answers).length < questions.length) return;
    setSubmitted(true);
  }

  function handleRetry() {
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <div className={styles.exercise}>
      <div className={styles.passage}>
        <p className={styles.passageLabel}>Reading Passage</p>
        <h2 className={styles.passageTitle}>{passage.title}</h2>
        <div className={styles.passageBody}>
          {passage.body
            .trim()
            .split("\n\n")
            .map((para, i) => (
              <p key={i}>{para}</p>
            ))}
        </div>
      </div>

      <div className={styles.questions}>
        <p className={styles.questionsLabel}>Comprehension Questions</p>
        {questions.map((q, qi) => (
          <div key={q.id} className={styles.question}>
            <p className={styles.questionText}>
              <span className={styles.questionNum}>{qi + 1}.</span> {q.text}
            </p>
            <div className={styles.options}>
              {q.options.map((opt, oi) => {
                const selected = answers[q.id] === oi;
                const isCorrect = submitted && oi === q.correct;
                const isWrong = submitted && selected && oi !== q.correct;
                return (
                  <button
                    key={oi}
                    className={`${styles.option} ${selected ? styles.selected : ""} ${isCorrect ? styles.correct : ""} ${isWrong ? styles.wrong : ""}`}
                    onClick={() => handleSelect(q.id, oi)}
                  >
                    <span className={styles.optionLetter}>
                      {String.fromCharCode(65 + oi)}
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {!submitted ? (
          <button
            className={styles.submitBtn}
            onClick={handleSubmit}
            disabled={Object.keys(answers).length < questions.length}
          >
            Check Answers
          </button>
        ) : (
          <div className={styles.result}>
            <p className={styles.score}>
              {score} / {questions.length} correct
            </p>
            <p className={styles.scoreSub}>
              {score === questions.length
                ? "Excellent work."
                : score >= questions.length / 2
                  ? "Good effort. Review the passage again."
                  : "Keep reading — it gets easier."}
            </p>
            <button className={styles.retryBtn} onClick={handleRetry}>
              Try again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
