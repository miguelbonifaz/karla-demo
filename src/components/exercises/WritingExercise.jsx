import { useState } from "react";
import styles from "./Exercise.module.css";
import SegmentedProgress from "./SegmentedProgress";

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
    starters: [
      "I wake up at",
      "For breakfast, I eat",
      "After school or work, I",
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
    starters: [
      "My favorite food is",
      "I like it because",
      "I usually eat it",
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
  const [submitted, setSubmitted] = useState(false);
  const [done, setDone] = useState(false);
  const [answers, setAnswers] = useState(() =>
    (prompts[0].questions ?? []).map(() => ""),
  );

  const total = prompts.length;
  const prompt = prompts[currentIndex];
  const answeredCount = answers.filter((answer) => answer.trim() !== "").length;
  const allAnswered = answeredCount === (prompt.questions?.length ?? 0);
  const responsePreview = answers
    .map((answer, index) => {
      const cleanAnswer = answer.trim();
      if (!cleanAnswer) return null;
      return `${prompt.questions[index]} ${cleanAnswer}`;
    })
    .filter(Boolean);

  function updateAnswer(index, value) {
    setAnswers((current) =>
      current.map((answer, answerIndex) =>
        answerIndex === index ? value : answer,
      ),
    );
  }

  function handleSubmit() {
    if (!allAnswered) return;
    setSubmitted(true);
  }

  function handleNext() {
    if (currentIndex < total - 1) {
      setCurrentIndex((i) => i + 1);
      setSubmitted(false);
      setAnswers((prompts[currentIndex + 1].questions ?? []).map(() => ""));
    } else {
      setDone(true);
    }
  }

  function handleRestart() {
    setCurrentIndex(0);
    setSubmitted(false);
    setDone(false);
    setAnswers((prompts[0].questions ?? []).map(() => ""));
  }

  if (done) {
    return (
      <div className={styles.exercise}>
        <SegmentedProgress current={total} total={total} label={`${total} / ${total}`} />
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
      <SegmentedProgress current={submitted ? currentIndex + 1 : currentIndex} total={total} />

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
            <div className={styles.writingQuestionsHeader}>
              <p className={styles.writingQLabel}>Guiding questions</p>
              <span className={styles.writingQProgress}>
                {answeredCount}/{prompt.questions.length} answered
              </span>
            </div>
            <ol className={styles.writingQList}>
              {prompt.questions.map((q, i) => (
                <li key={i} className={styles.writingQuestionItem}>
                  <div className={styles.writingQuestionText}>{q}</div>
                  <input
                    className={styles.writingAnswerInput}
                    type="text"
                    value={answers[i] ?? ""}
                    onChange={(e) => updateAnswer(i, e.target.value)}
                    placeholder={prompt.starters?.[i] ? `${prompt.starters[i]} ...` : "Write a short note"}
                  />
                </li>
              ))}
            </ol>
            <div className={styles.writingQuestionHint}>
              Answer each question with a short sentence.
            </div>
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
          <p className={styles.writingTarget}>
            Answer all {prompt.questions.length} questions before submitting.
          </p>
          <button
            className={styles.submitBtn}
            onClick={handleSubmit}
            disabled={!allAnswered}
          >
            Submit Writing
          </button>
        </div>
      ) : (
        <div className={styles.writingResult}>
          <div className={styles.submittedText}>
            <p className={styles.submittedLabel}>Your answers</p>
            <div className={styles.submittedList}>
              {responsePreview.map((item, index) => (
                <p key={index} className={styles.submittedBody}>{item}</p>
              ))}
            </div>
          </div>
          <div className={styles.writingFeedback}>
            <p className={styles.feedbackTitle}>Well done.</p>
            <p className={styles.feedbackSub}>
              You answered <strong>{answeredCount}</strong> guided questions.
              Keep your answers clear and complete.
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
