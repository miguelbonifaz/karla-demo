import styles from "./Dashboard.module.css";

const sections = [
  {
    id: "learning",
    number: "01",
    title: "Learning",
    subtitle: "Reading & Comprehension",
    description:
      "Read a passage and answer questions to test your understanding.",
  },
  {
    id: "writing",
    number: "02",
    title: "Writing",
    subtitle: "Composition & Expression",
    description:
      "Respond to a prompt and develop your written voice in English.",
  },
  {
    id: "speaking",
    number: "03",
    title: "Speaking",
    subtitle: "Pronunciation & Phonetics",
    description: "Master sounds, stress patterns, and natural spoken rhythm.",
  },
  {
    id: "vocabulary",
    number: "04",
    title: "Vocabulary",
    subtitle: "Words & Meanings",
    description: "Expand your lexicon through interactive flashcard practice.",
  },
];

export default function Dashboard({ onSelect }) {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <span className={styles.logo}>Lingua</span>
          <p className={styles.tagline}>Your English learning companion</p>
        </div>
        <div className={styles.divider} />
        <div className={styles.intro}>
          <h1 className={styles.heading}>
            Choose your
            <br />
            <em>practice area.</em>
          </h1>
          <p className={styles.sub}>Select a skill to begin today's session.</p>
        </div>
      </header>

      <main className={styles.grid}>
        {sections.map((s, i) => (
          <button
            key={s.id}
            className={styles.card}
            style={{ animationDelay: `${i * 80}ms` }}
            onClick={() => onSelect(s.id)}
          >
            <span className={styles.cardNumber}>{s.number}</span>
            <div className={styles.cardBody}>
              <h2 className={styles.cardTitle}>{s.title}</h2>
              <p className={styles.cardSubtitle}>{s.subtitle}</p>
              <p className={styles.cardDesc}>{s.description}</p>
            </div>
            <span className={styles.arrow}>→</span>
          </button>
        ))}
      </main>
    </div>
  );
}
