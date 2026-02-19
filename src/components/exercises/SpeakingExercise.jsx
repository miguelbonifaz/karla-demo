import { useState } from "react";
import styles from "./Exercise.module.css";

const phonemes = [
  {
    sound: "/θ/",
    name: "Voiceless TH",
    description:
      "Tongue lightly between teeth. Air flows through. No vibration.",
    examples: [
      { word: "think", phonetic: "/θɪŋk/" },
      { word: "three", phonetic: "/θriː/" },
      { word: "through", phonetic: "/θruː/" },
      { word: "mouth", phonetic: "/maʊθ/" },
    ],
    tip: "Place the tip of your tongue against your upper teeth and blow air gently.",
  },
  {
    sound: "/ð/",
    name: "Voiced TH",
    description: "Same position, but now vibrate your vocal cords.",
    examples: [
      { word: "this", phonetic: "/ðɪs/" },
      { word: "there", phonetic: "/ðɛr/" },
      { word: "breathe", phonetic: "/briːð/" },
      { word: "mother", phonetic: "/ˈmʌðər/" },
    ],
    tip: "Touch your throat — you should feel vibration when making this sound.",
  },
  {
    sound: "/æ/",
    name: "Flat A",
    description: "Open mouth wide, tongue low and flat. Short, sharp sound.",
    examples: [
      { word: "cat", phonetic: "/kæt/" },
      { word: "bad", phonetic: "/bæd/" },
      { word: "map", phonetic: "/mæp/" },
      { word: "apple", phonetic: "/ˈæpəl/" },
    ],
    tip: 'Think of the sound you make when a doctor asks you to say "ahh" — but shorter.',
  },
];

export default function SpeakingExercise() {
  const [active, setActive] = useState(0);

  const ph = phonemes[active];

  return (
    <div className={styles.exercise}>
      <div className={styles.phonemeNav}>
        {phonemes.map((p, i) => (
          <button
            key={i}
            className={`${styles.phonemeTab} ${i === active ? styles.activeTab : ""}`}
            onClick={() => setActive(i)}
          >
            <span className={styles.ipaLarge}>{p.sound}</span>
            <span className={styles.phonemeName}>{p.name}</span>
          </button>
        ))}
      </div>

      <div className={styles.phonemeCard}>
        <div className={styles.phonemeHeader}>
          <span className={styles.ipaDisplay}>{ph.sound}</span>
          <div>
            <h2 className={styles.phonemeTitle}>{ph.name}</h2>
            <p className={styles.phonemeDesc}>{ph.description}</p>
          </div>
        </div>

        <div className={styles.tipBox}>
          <span className={styles.tipIcon}>◎</span>
          <p>{ph.tip}</p>
        </div>

        <div className={styles.wordsGrid}>
          {ph.examples.map((ex, i) => (
            <div key={i} className={styles.wordCard}>
              <p className={styles.wordText}>{ex.word}</p>
              <p className={styles.wordPhonetic}>{ex.phonetic}</p>
            </div>
          ))}
        </div>

        <p className={styles.speakPrompt}>
          Say each word aloud, slowly. Then try them in a sentence.
        </p>
      </div>
    </div>
  );
}
