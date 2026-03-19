import LearningExercise from "./exercises/LearningExercise";
import WritingExercise from "./exercises/WritingExercise";
import SpeakingExercise from "./exercises/SpeakingExercise";
import VocabularyExercise from "./exercises/VocabularyExercise";
import styles from "./ExerciseView.module.css";

const meta = {
  learning: {
    number: "01",
    title: "Learning",
    subtitle: "Reading & Comprehension",
  },
  writing: {
    number: "02",
    title: "Writing",
    subtitle: "Composition & Expression",
  },
  speaking: {
    number: "03",
    title: "Speaking",
    subtitle: "Pronunciation & Phonetics",
  },
  vocabulary: {
    number: "04",
    title: "Vocabulary",
    subtitle: "Words & Meanings",
  },
};

const component = {
  learning: LearningExercise,
  writing: WritingExercise,
  speaking: SpeakingExercise,
  vocabulary: VocabularyExercise,
};

export default function ExerciseView({ section, onBack }) {
  const m = meta[section];
  const Exercise = component[section];

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerTop}>
          <button className={styles.back} onClick={onBack}>
            ← Back
          </button>
          <span className={styles.logo}>Expertise</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.titleRow}>
          <span className={styles.number}>{m.number}</span>
          <div>
            <h1 className={styles.title}>{m.title}</h1>
            <p className={styles.subtitle}>{m.subtitle}</p>
          </div>
        </div>
      </header>

      <main className={styles.content}>
        <Exercise />
      </main>
    </div>
  );
}
