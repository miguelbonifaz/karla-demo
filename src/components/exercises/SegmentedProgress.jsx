import styles from "./Exercise.module.css";

export default function SegmentedProgress({ current, total, label }) {
  return (
    <div className={styles.segmentedProgress}>
      <div className={styles.segments}>
        {Array.from({ length: total }).map((_, i) => {
          let cls = styles.segment;
          if (i < current) cls += ` ${styles.segmentDone}`;
          else if (i === current) cls += ` ${styles.segmentActive}`;
          return <div key={i} className={cls} />;
        })}
      </div>
      <span className={styles.segmentLabel}>
        {label ?? `${current + 1} / ${total}`}
      </span>
    </div>
  );
}
