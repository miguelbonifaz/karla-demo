import { useState } from "react";
import styles from "./Exercise.module.css";

const cards = [
  {
    word: "Ephemeral",
    phonetic: "/ɪˈfɛmərəl/",
    type: "adjective",
    definition: "Lasting for a very short time; transitory.",
    example: "The morning frost was ephemeral, gone before the city woke.",
    synonyms: ["fleeting", "transient", "momentary"],
  },
  {
    word: "Eloquent",
    phonetic: "/ˈɛləkwənt/",
    type: "adjective",
    definition: "Fluent or persuasive in speaking or writing.",
    example: "Her eloquent speech moved the audience to tears.",
    synonyms: ["articulate", "expressive", "fluent"],
  },
  {
    word: "Tenacious",
    phonetic: "/tɪˈneɪʃəs/",
    type: "adjective",
    definition: "Holding firmly to a purpose; persistent and determined.",
    example: "Despite setbacks, his tenacious spirit never wavered.",
    synonyms: ["persistent", "resolute", "dogged"],
  },
  {
    word: "Nuance",
    phonetic: "/ˈnjuːɑːns/",
    type: "noun",
    definition: "A subtle difference in meaning, expression, or sound.",
    example: "The translator had to capture every nuance of the original poem.",
    synonyms: ["subtlety", "distinction", "shade"],
  },
  {
    word: "Pragmatic",
    phonetic: "/præɡˈmætɪk/",
    type: "adjective",
    definition: "Dealing with things sensibly and realistically.",
    example: "We need a pragmatic approach, not idealism.",
    synonyms: ["practical", "realistic", "sensible"],
  },
];

export default function VocabularyExercise() {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(new Set());
  const [done, setDone] = useState(false);

  const card = cards[index];

  function flip() {
    setFlipped((f) => !f);
  }

  function advance(isKnown) {
    if (isKnown) setKnown((prev) => new Set([...prev, index]));
    setFlipped(false);
    if (index + 1 >= cards.length) {
      setDone(true);
    } else {
      setTimeout(() => setIndex((i) => i + 1), 150);
    }
  }

  function restart() {
    setIndex(0);
    setFlipped(false);
    setKnown(new Set());
    setDone(false);
  }

  if (done) {
    return (
      <div className={styles.exercise}>
        <div className={styles.vocabDone}>
          <p className={styles.doneNumber}>
            {known.size}/{cards.length}
          </p>
          <p className={styles.doneLabel}>words confident</p>
          <p className={styles.doneSub}>
            {known.size === cards.length
              ? "Perfect round. Your vocabulary is growing."
              : `Review the ${cards.length - known.size} remaining words soon.`}
          </p>
          <button className={styles.retryBtn} onClick={restart}>
            Review again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.exercise}>
      <div className={styles.vocabProgress}>
        <span className={styles.vocabCount}>
          {index + 1} / {cards.length}
        </span>
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${(index / cards.length) * 100}%` }}
          />
        </div>
      </div>

      <div className={styles.flipScene} onClick={flip}>
        <div className={`${styles.flipCard} ${flipped ? styles.flipped : ""}`}>
          {/* Front */}
          <div className={styles.flipFront}>
            <span className={styles.flipHint}>tap to reveal</span>
            <h2 className={styles.flashWord}>{card.word}</h2>
            <p className={styles.flashPhonetic}>{card.phonetic}</p>
            <span className={styles.flashType}>{card.type}</span>
          </div>
          {/* Back */}
          <div className={styles.flipBack}>
            <p className={styles.flashDef}>{card.definition}</p>
            <p className={styles.flashExample}>"{card.example}"</p>
            <div className={styles.synonyms}>
              {card.synonyms.map((s, i) => (
                <span key={i} className={styles.synonym}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {flipped && (
        <div className={styles.vocabActions}>
          <button
            className={`${styles.vocabBtn} ${styles.unsure}`}
            onClick={() => advance(false)}
          >
            Still learning
          </button>
          <button
            className={`${styles.vocabBtn} ${styles.confident}`}
            onClick={() => advance(true)}
          >
            I know this
          </button>
        </div>
      )}
    </div>
  );
}
