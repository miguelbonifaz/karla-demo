import { useState } from "react";
import styles from "./Exercise.module.css";

const cards = [
  // — Home —
  {
    word: "Refrigerator",
    phonetic: "/rɪˈfrɪdʒəreɪtər/",
    type: "noun",
    definition: "A kitchen appliance used to keep food and drinks cold.",
    example: "I put the leftovers in the refrigerator so they wouldn't spoil.",
    synonyms: ["fridge", "cooler"],
  },
  {
    word: "Microwave",
    phonetic: "/ˈmaɪkrəweɪv/",
    type: "noun",
    definition: "An oven that heats food quickly using electromagnetic waves.",
    example: "She heated her soup in the microwave for two minutes.",
    synonyms: ["microwave oven"],
  },
  {
    word: "Cupboard",
    phonetic: "/ˈkʌbərd/",
    type: "noun",
    definition: "A piece of furniture with shelves used for storing things.",
    example: "The plates are in the cupboard above the sink.",
    synonyms: ["cabinet", "closet", "pantry"],
  },
  {
    word: "Drawer",
    phonetic: "/drɔːr/",
    type: "noun",
    definition: "A sliding storage compartment built into a piece of furniture.",
    example: "I keep my socks in the bottom drawer of the dresser.",
    synonyms: ["compartment", "bin"],
  },
  {
    word: "Pillow",
    phonetic: "/ˈpɪləʊ/",
    type: "noun",
    definition: "A soft cushion used to support your head while sleeping.",
    example: "He fluffed his pillow before going to sleep.",
    synonyms: ["cushion", "bolster"],
  },
  {
    word: "Blanket",
    phonetic: "/ˈblæŋkɪt/",
    type: "noun",
    definition: "A large piece of soft fabric used to keep warm in bed.",
    example: "She pulled the blanket up to her chin on the cold night.",
    synonyms: ["cover", "quilt", "duvet"],
  },
  // — Outside —
  {
    word: "Tree",
    phonetic: "/triː/",
    type: "noun",
    definition: "A tall plant with a wooden trunk, branches, and leaves.",
    example: "The children climbed the big oak tree in the park.",
    synonyms: ["oak", "pine", "elm"],
  },
  {
    word: "Sidewalk",
    phonetic: "/ˈsaɪdwɔːk/",
    type: "noun",
    definition: "A paved path along the side of a road for pedestrians.",
    example: "Be careful — the sidewalk is icy this morning.",
    synonyms: ["pavement", "footpath", "walkway"],
  },
  {
    word: "Traffic light",
    phonetic: "/ˈtræfɪk laɪt/",
    type: "noun",
    definition: "A set of coloured lights that controls road traffic.",
    example: "Wait at the traffic light until it turns green.",
    synonyms: ["stoplight", "signal"],
  },
  // — Shopping & errands —
  {
    word: "Box",
    phonetic: "/bɒks/",
    type: "noun",
    definition: "A container with flat sides, usually made of cardboard or wood.",
    example: "He packed his books into a large cardboard box.",
    synonyms: ["container", "carton", "crate"],
  },
  {
    word: "Receipt",
    phonetic: "/rɪˈsiːt/",
    type: "noun",
    definition: "A written record confirming that goods or money have been received.",
    example: "Keep your receipt in case you want to return the item.",
    synonyms: ["proof of purchase", "invoice", "slip"],
  },
  {
    word: "Checkout",
    phonetic: "/ˈtʃekaʊt/",
    type: "noun",
    definition: "The place in a shop where you pay for your items.",
    example: "There was a long queue at the checkout.",
    synonyms: ["till", "cash register", "counter"],
  },
  // — People & social —
  {
    word: "Neighbour",
    phonetic: "/ˈneɪbər/",
    type: "noun",
    definition: "A person who lives near or next to you.",
    example: "My neighbour lent me some sugar when I ran out.",
    synonyms: ["resident", "local"],
  },
  {
    word: "Appointment",
    phonetic: "/əˈpɔɪntmənt/",
    type: "noun",
    definition: "A planned meeting or arrangement at a set time.",
    example: "I have a dentist appointment at three o'clock.",
    synonyms: ["meeting", "booking", "schedule"],
  },
  {
    word: "Commute",
    phonetic: "/kəˈmjuːt/",
    type: "verb / noun",
    definition: "To travel regularly between home and work.",
    example: "She commutes to the office by train every weekday.",
    synonyms: ["travel", "journey", "trip"],
  },
  // — Food & meals —
  {
    word: "Leftovers",
    phonetic: "/ˈlɛftˌəʊvərz/",
    type: "noun",
    definition: "Food that remains uneaten after a meal and is saved for later.",
    example: "We had leftovers from dinner for lunch the next day.",
    synonyms: ["remainders", "scraps", "extras"],
  },
  {
    word: "Grocery",
    phonetic: "/ˈɡrəʊsəri/",
    type: "noun",
    definition: "Food and everyday household items bought at a store.",
    example: "I need to pick up some groceries on the way home.",
    synonyms: ["provisions", "supplies", "food"],
  },
  {
    word: "Kettle",
    phonetic: "/ˈkɛtəl/",
    type: "noun",
    definition: "A container used to boil water, usually for making tea or coffee.",
    example: "She put the kettle on as soon as she got home.",
    synonyms: ["pot", "boiler"],
  },
  // — Health & body —
  {
    word: "Headache",
    phonetic: "/ˈhɛdeɪk/",
    type: "noun",
    definition: "A continuous pain felt in the head.",
    example: "I took a painkiller because I had a bad headache.",
    synonyms: ["migraine", "pain", "ache"],
  },
  {
    word: "Prescription",
    phonetic: "/prɪˈskrɪpʃən/",
    type: "noun",
    definition: "A written instruction from a doctor for medicine.",
    example: "The doctor gave me a prescription for antibiotics.",
    synonyms: ["medication order", "script"],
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
