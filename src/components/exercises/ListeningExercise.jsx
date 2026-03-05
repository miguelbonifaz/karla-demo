import { useState, useEffect, useRef } from "react";
import styles from "./Exercise.module.css";

const tracks = [
  {
    id: "t1",
    level: "B1 - Intermediate",
    title: "What Do You Do on Weekends?",
    topic: "Daily Life & Free Time",
    src: "/audio/weekends.mp3",
    duration: 222,
    description:
      "A listening and speaking practice about weekend routines. Listen carefully to the questions and answers.",
    transcript: null, // no transcript available
    questions: [
      {
        text: "What is the main topic of this audio?",
        options: [
          "Morning routines on weekdays",
          "Weekend activities and hobbies",
          "Planning a holiday trip",
          "Sports and fitness habits",
        ],
        answer: 1,
      },
      {
        text: "Which type of activity is mentioned as a common weekend activity?",
        options: [
          "Going to the office",
          "Studying for exams",
          "Spending time with family or friends",
          "Commuting to work",
        ],
        answer: 2,
      },
      {
        text: "What skill does this audio help you practise?",
        options: [
          "Writing formal emails",
          "Listening and speaking",
          "Reading comprehension",
          "Grammar rules",
        ],
        answer: 1,
      },
    ],
  },
  {
    id: "t2",
    level: "B1 - Intermediate",
    title: "Conquering Fears: Skydiving",
    topic: "Adventure & Personal Growth",
    src: "/audio/skydiving.mp3",
    duration: 148,
    description:
      "A short English story about overcoming the fear of skydiving. Follow the narrator's experience closely.",
    transcript: null,
    questions: [
      {
        text: "What is the central theme of this story?",
        options: [
          "Learning to swim",
          "Travelling to a new country",
          "Overcoming a personal fear",
          "Making new friends",
        ],
        answer: 2,
      },
      {
        text: "What activity does the story focus on?",
        options: ["Bungee jumping", "Skydiving", "Rock climbing", "Surfing"],
        answer: 1,
      },
      {
        text: "What emotion does the narrator most likely feel at the start?",
        options: ["Boredom", "Excitement only", "Fear or nervousness", "Anger"],
        answer: 2,
      },
      {
        text: "What is the likely message of this story?",
        options: [
          "Avoid dangerous activities",
          "Always travel with a group",
          "Facing your fears can be rewarding",
          "Physical fitness is essential",
        ],
        answer: 2,
      },
    ],
  },
];

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function AudioPlayer({ track, onReady }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(track.duration);
  const [hasListened, setHasListened] = useState(true);

  // Reset when track changes
  useEffect(() => {
    setPlaying(false);
    setElapsed(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [track.id]);

  function handlePlayPause() {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play();
      setPlaying(true);
    }
  }

  function handleTimeUpdate() {
    const audio = audioRef.current;
    if (!audio) return;
    setElapsed(audio.currentTime);
  }

  function handleLoadedMetadata() {
    const audio = audioRef.current;
    if (audio) setDuration(audio.duration);
  }

  function handleEnded() {
    setPlaying(false);
    setHasListened(true);
  }

  function handleSeek(e) {
    const audio = audioRef.current;
    if (!audio) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    audio.currentTime = ratio * duration;
    setElapsed(audio.currentTime);
  }

  function handleSkip(seconds) {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Math.max(0, Math.min(duration, audio.currentTime + seconds));
    setElapsed(audio.currentTime);
  }

  function handleRestart() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
    setPlaying(false);
    setElapsed(0);
  }

  const progress = duration > 0 ? (elapsed / duration) * 100 : 0;

  return (
    <div className={styles.playerCard}>
      <audio
        ref={audioRef}
        src={track.src}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
      />

      {/* Track info */}
      <div className={styles.promptMeta}>
        <span className={styles.level}>{track.level}</span>
        <span className={styles.promptLabel}>{track.topic}</span>
      </div>
      <p className={styles.playerTitle}>{track.title}</p>
      <p className={styles.playerDesc}>{track.description}</p>

      {/* Controls */}
      <div className={styles.playerControls}>
        <button className={styles.skipBtn} onClick={() => handleSkip(-30)} title="-30s">
          <span className={styles.skipIcon}>↺</span>
          <span className={styles.skipLabel}>30</span>
        </button>
        <button className={styles.skipBtn} onClick={() => handleSkip(-10)} title="-10s">
          <span className={styles.skipIcon}>↺</span>
          <span className={styles.skipLabel}>10</span>
        </button>

        <button
          className={styles.playBtn}
          onClick={handlePlayPause}
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing ? "⏸" : "▶"}
        </button>

        <button className={styles.skipBtn} onClick={() => handleSkip(10)} title="+10s">
          <span className={styles.skipIconFwd}>↻</span>
          <span className={styles.skipLabel}>10</span>
        </button>
        <button className={styles.skipBtn} onClick={() => handleSkip(30)} title="+30s">
          <span className={styles.skipIconFwd}>↻</span>
          <span className={styles.skipLabel}>30</span>
        </button>

        <div className={styles.playerTrack}>
          <div
            className={styles.seekBar}
            onClick={handleSeek}
          >
            <div
              className={styles.progressFill}
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className={styles.playerTimes}>
            <span>{formatTime(elapsed)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

      </div>

      {/* Waveform decorative */}
      <div className={styles.waveform}>
        {Array.from({ length: 40 }).map((_, i) => {
          const heights = [3,5,8,4,7,10,6,3,9,5,7,4,8,6,3,10,5,7,4,9,6,3,8,5,10,4,7,3,6,9,5,8,4,7,3,10,6,5,8,4];
          const h = heights[i % heights.length];
          const filled = (i / 40) * 100 <= progress;
          return (
            <div
              key={i}
              className={styles.waveBar}
              style={{
                height: `${h * 3}px`,
                background: filled ? "var(--accent)" : "var(--border)",
                transition: "background 0.2s",
              }}
            />
          );
        })}
      </div>

      <button
        className={styles.submitBtn}
        disabled={!hasListened}
        onClick={onReady}
        style={{ marginTop: 4 }}
      >
        {hasListened ? "Answer questions →" : "Listen to continue…"}
      </button>
    </div>
  );
}

function Questions({ track, onSubmit, onReplay }) {
  const [answers, setAnswers] = useState({});
  const allAnswered = Object.keys(answers).length === track.questions.length;

  function select(qIndex, optIndex) {
    setAnswers((prev) => ({ ...prev, [qIndex]: optIndex }));
  }

  return (
    <div className={styles.exercise}>
      <div className={styles.listenAgainRow}>
        <button className={styles.retryBtn} onClick={onReplay}>
          ← Listen again
        </button>
        <span className={styles.vocabCount}>
          {track.questions.length} questions
        </span>
      </div>

      <div className={styles.questions}>
        {track.questions.map((q, qi) => (
          <div key={qi} className={styles.question}>
            <p className={styles.questionText}>
              <span className={styles.questionNum}>{qi + 1}.</span>
              {q.text}
            </p>
            <div className={styles.options}>
              {q.options.map((opt, oi) => (
                <button
                  key={oi}
                  className={`${styles.option} ${answers[qi] === oi ? styles.selected : ""}`}
                  onClick={() => select(qi, oi)}
                >
                  <span className={styles.optionLetter}>
                    {String.fromCharCode(65 + oi)}
                  </span>
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button
        className={styles.submitBtn}
        disabled={!allAnswered}
        onClick={() => onSubmit(answers)}
      >
        Submit answers
      </button>
    </div>
  );
}

function Results({ track, answers, onNext, onReplay, isLast }) {
  const [showTranscript, setShowTranscript] = useState(false);
  const score = track.questions.reduce(
    (acc, q, i) => acc + (answers[i] === q.answer ? 1 : 0),
    0
  );
  const total = track.questions.length;
  const pct = Math.round((score / total) * 100);

  return (
    <div className={styles.exercise}>
      <div className={`${styles.result} ${styles.listenResult}`}>
        <p className={styles.score}>{score}/{total}</p>
        <p className={styles.scoreSub}>
          {pct}% correct —{" "}
          {pct === 100
            ? "Perfect score!"
            : pct >= 70
              ? "Good work. Review any mistakes below."
              : "Keep practising — listening gets easier with time."}
        </p>
        <div className={styles.writingActions}>
          <button className={styles.retryBtn} onClick={onReplay}>
            Listen again
          </button>
          <button className={styles.submitBtn} onClick={onNext}>
            {isLast ? "Finish" : "Next track →"}
          </button>
        </div>
      </div>

      <div className={styles.questions}>
        {track.questions.map((q, qi) => {
          const correct = answers[qi] === q.answer;
          return (
            <div key={qi} className={styles.question}>
              <p className={styles.questionText}>
                <span className={styles.questionNum}>{qi + 1}.</span>
                {q.text}
              </p>
              <div className={styles.options}>
                {q.options.map((opt, oi) => {
                  let cls = styles.option;
                  if (oi === q.answer) cls += ` ${styles.correct}`;
                  else if (oi === answers[qi] && !correct) cls += ` ${styles.wrong}`;
                  return (
                    <div key={oi} className={cls}>
                      <span className={styles.optionLetter}>
                        {String.fromCharCode(65 + oi)}
                      </span>
                      {opt}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {track.transcript && (
        <div className={styles.transcriptToggle}>
          <button
            className={styles.retryBtn}
            onClick={() => setShowTranscript((v) => !v)}
          >
            {showTranscript ? "Hide transcript" : "Show transcript"}
          </button>
          {showTranscript && (
            <div className={styles.transcriptBox}>
              <p className={styles.submittedLabel}>Transcript</p>
              <p className={styles.submittedBody}>{track.transcript}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function ListeningExercise() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [phase, setPhase] = useState("listen");
  const [answers, setAnswers] = useState(null);
  const [done, setDone] = useState(false);

  const total = tracks.length;
  const track = tracks[currentIndex];
  const progress = ((currentIndex + (phase === "results" ? 1 : 0)) / total) * 100;

  function handleReady() {
    setPhase("questions");
  }

  function handleSubmit(ans) {
    setAnswers(ans);
    setPhase("results");
  }

  function handleReplay() {
    setPhase("listen");
    setAnswers(null);
  }

  function handleNext() {
    if (currentIndex < total - 1) {
      setCurrentIndex((i) => i + 1);
      setPhase("listen");
      setAnswers(null);
    } else {
      setDone(true);
    }
  }

  function handleRestart() {
    setCurrentIndex(0);
    setPhase("listen");
    setAnswers(null);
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
          <p className={styles.doneLabel}>Tracks complete</p>
          <p className={styles.doneSub}>
            You finished all {total} listening exercises. Regular practice sharpens your ear over time.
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
      <div className={styles.vocabProgress}>
        <span className={styles.vocabCount}>
          Track {currentIndex + 1}/{total}
        </span>
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className={styles.vocabCount}>{Math.round(progress)}%</span>
      </div>

      {phase === "listen" && (
        <AudioPlayer key={track.id} track={track} onReady={handleReady} />
      )}
      {phase === "questions" && (
        <Questions track={track} onSubmit={handleSubmit} onReplay={handleReplay} />
      )}
      {phase === "results" && (
        <Results
          track={track}
          answers={answers}
          onNext={handleNext}
          onReplay={handleReplay}
          isLast={currentIndex === total - 1}
        />
      )}
    </div>
  );
}
