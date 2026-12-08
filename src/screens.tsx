import { useEffect, useState } from "react";
import { useCatalog } from "./catalog";
import { questions } from "./content/index";
import type { Lesson } from "./content/types";
import { useLang } from "./i18n";
import { formatLongDate } from "./lib/dates";
import { ChoiceCard, CodeExerciseCard, FreeSql, JournalCard, Quiz, SqlExerciseCard } from "./labs";
import type { ProgressState } from "./progress";
import { lessonStats, resetProgress, useProgress, visibleStreak } from "./progress";
import { Blocks } from "./text";
import { say, ui } from "./ui";

function LevelMeters({ list, progress }: { list: Lesson[]; progress: ProgressState }) {
  const { levels } = useCatalog();
  return (
    <ul className="level-meters">
      {levels.map((level) => {
        const items = list.filter((lesson) => lesson.level === level.id);
        const done = items.filter((lesson) => lessonStats(lesson, progress).complete).length;
        const pct = items.length === 0 ? 0 : Math.round((done / items.length) * 100);
        return (
          <li key={level.id}>
            <span>{level.title}</span>
            <span className="bar" aria-hidden="true">
              <span style={{ width: `${pct}%` }} />
            </span>
            <span className="meta">
              {done}/{items.length}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function LessonVideo({ video }: { video?: { sv?: string; en?: string } }) {
  const lang = useLang();
  const raw = video?.[lang];
  if (!raw) return null;
  const src = /^https?:\/\//.test(raw) ? raw : `${import.meta.env.BASE_URL}${raw.replace(/^\//, "")}`;
  return (
    <figure className="lesson-video">
      <video controls playsInline preload="metadata" src={src}>
        {say(lang, ui.videoUnsupported)}
      </video>
    </figure>
  );
}

export function Dashboard() {
  const lang = useLang();
  const catalog = useCatalog();
  const progress = useProgress();
  const next = catalog.lessons.find((lesson) => !lessonStats(lesson, progress).complete) ?? catalog.lessons[0];
  const streak = visibleStreak(progress);
  const done = catalog.lessons.filter((lesson) => lessonStats(lesson, progress).complete).length;
  const t = (copy: { sv: string; en: string }, vars?: Record<string, string | number>) => say(lang, copy, vars);

  return (
    <div className="stack">
      <section className="hero">
        <p className="kicker">{t(ui.kickerGoal)}</p>
        <h1>{t(ui.welcome)}</h1>
        <p>{t(ui.hero)}</p>
        <div className="hero-row">
          <p className="streak-large">
            <strong>{streak}</strong>
            <span>{streak === 1 ? t(ui.dayStreak) : t(ui.daysStreak)}</span>
          </p>
          <p className="muted">{t(ui.lessonsDoneLong, { done, total: catalog.lessons.length })}</p>
        </div>
        <a className="btn primary" href={`#/lektion/${next.id}`}>
          {done === 0 ? t(ui.startFirst) : t(ui.continueLesson, { title: next.title })}
        </a>
      </section>
      <InstallHint />
      <a className="card sim-case" href="#/simulering">
        <p className="kicker">{t(ui.simKicker)}</p>
        <h2>{t(ui.sim)}</h2>
        <p>{t(ui.simDashboard)}</p>
      </a>
      <div className="track-grid">
        {catalog.tracks.map((track) => {
          const list = catalog.lessonsFor(track.id);
          const complete = list.filter((lesson) => lessonStats(lesson, progress).complete).length;
          const pct = Math.round((complete / list.length) * 100);
          return (
            <a key={track.id} className={`track-card track-${track.id}`} href={`#/spar/${track.id}`}>
              <p className="kicker">{track.kicker}</p>
              <h2>{track.title}</h2>
              <p>{track.blurb}</p>
              <div className="bar" aria-hidden="true">
                <span style={{ width: `${pct}%` }} />
              </div>
              <p className="meta">{t(ui.lessonsOf, { done: complete, total: list.length })}</p>
              <LevelMeters list={list} progress={progress} />
            </a>
          );
        })}
      </div>
    </div>
  );
}

export function TrackScreen({ trackId }: { trackId: string }) {
  const lang = useLang();
  const catalog = useCatalog();
  const progress = useProgress();
  const track = catalog.track(trackId);
  const t = (copy: { sv: string; en: string }, vars?: Record<string, string | number>) => say(lang, copy, vars);
  if (!track) {
    return (
      <div className="stack">
        <h1>{t(ui.missingTrack)}</h1>
        <a href="#/">{t(ui.backHome)}</a>
      </div>
    );
  }
  const list = catalog.lessonsFor(track.id);
  const done = list.filter((lesson) => lessonStats(lesson, progress).complete).length;
  return (
    <div className={`stack track-${track.id}`}>
      <p className="kicker">{track.kicker}</p>
      <h1>{track.title}</h1>
      <p className="lede">{track.blurb}</p>
      <p className="muted">{t(ui.levelRule, { done, total: list.length })}</p>
      <LevelMeters list={list} progress={progress} />
      {track.id === "sql" || track.id === "ai" || track.id === "redovisning" || track.id === "reskontra" || track.id === "redovisning-usa" ? (
        <p className="note">{t(ui.fictional)}</p>
      ) : null}
      {catalog.levels.map((level) => {
        const items = list.filter((lesson) => lesson.level === level.id);
        if (items.length === 0) return null;
        const levelDone = items.filter((lesson) => lessonStats(lesson, progress).complete).length;
        const start = list.findIndex((lesson) => lesson.id === items[0].id);
        return (
          <section key={level.id} className="level-section">
            <div className="level-head">
              <h2>{level.title}</h2>
              <p className="meta">
                {levelDone === items.length ? t(ui.levelDonePrefix) : ""}
                {t(ui.countOf, { done: levelDone, total: items.length })}
              </p>
            </div>
            <p className="muted">{level.text}</p>
            <ol className="lesson-list" start={start + 1}>
              {items.map((lesson, index) => {
                const stats = lessonStats(lesson, progress);
                return (
                  <li key={lesson.id}>
                    <a href={`#/lektion/${lesson.id}`}>
                      <span className="num">{start + index + 1}</span>
                      <span>
                        <strong>{lesson.title}</strong>
                        <span className="lesson-meta">
                          <span className={`badge badge-${lesson.level}`}>{level.title}</span>
                          <span>
                            {lesson.minutes} {t(ui.minuteShort)}
                            {stats.complete ? ` · ${t(ui.doneMark)}` : ""}
                          </span>
                          {stats.exerciseTotal > 0 ? (
                            <span>
                              {t(ui.exerciseWord)} {stats.exercisesPassed}/{stats.exerciseTotal}
                            </span>
                          ) : null}
                          <span>
                            {t(ui.quizWord)} {stats.questionsCorrect}/{stats.questionTotal}
                          </span>
                        </span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
      {track.id === "sql" ? <FreeSql /> : null}
    </div>
  );
}

export function LessonScreen({ lessonId }: { lessonId: string }) {
  const lang = useLang();
  const catalog = useCatalog();
  const progress = useProgress();
  const lesson = catalog.lesson(lessonId);
  const t = (copy: { sv: string; en: string }, vars?: Record<string, string | number>) => say(lang, copy, vars);
  if (!lesson) {
    return (
      <div className="stack">
        <h1>{t(ui.missingLesson)}</h1>
        <a href="#/">{t(ui.backHome)}</a>
      </div>
    );
  }
  const track = catalog.track(lesson.trackId);
  const stats = lessonStats(lesson, progress);
  const related = catalog.lessonsFor(lesson.trackId);
  const index = related.findIndex((item) => item.id === lesson.id);
  const next = related[index + 1];
  const levelTitle = catalog.levels.find((level) => level.id === lesson.level)?.title ?? lesson.level;

  return (
    <article className="stack lesson">
      <p className="kicker">
        <a href={`#/spar/${lesson.trackId}`}>{track?.title}</a> · {t(ui.minutes, { n: lesson.minutes })}
      </p>
      <p>
        <span className={`badge badge-${lesson.level}`}>{levelTitle}</span>
      </p>
      <h1>{lesson.title}</h1>
      <p className="lede">{lesson.lede}</p>
      <LessonVideo video={lesson.video} />
      <Blocks blocks={lesson.blocks} />
      {lesson.sqlExerciseIds?.map((id) => {
        const exercise = catalog.sql(id);
        return exercise ? <SqlExerciseCard key={id} exercise={exercise} /> : null;
      })}
      {lesson.codeExerciseIds?.map((id) => {
        const exercise = catalog.code(id);
        return exercise ? <CodeExerciseCard key={id} exercise={exercise} /> : null;
      })}
      {lesson.journalIds?.map((id) => {
        const exercise = catalog.journal(id);
        return exercise ? <JournalCard key={id} exercise={exercise} /> : null;
      })}
      {lesson.choiceIds?.map((id) => {
        const exercise = catalog.choice(id);
        return exercise ? <ChoiceCard key={id} exercise={exercise} /> : null;
      })}
      <Quiz questionIds={lesson.questionIds} questions={catalog.questions} />
      {stats.complete ? (
        <section className="card done">
          <h2>{t(ui.lessonDoneTitle)}</h2>
          <p>
            {t(ui.quizScore, { correct: stats.questionsCorrect, total: stats.questionTotal })}
            {stats.exerciseTotal > 0 ? t(ui.exerciseScore, { passed: stats.exercisesPassed, total: stats.exerciseTotal }) : ""}
            {stats.questionsCorrect < stats.questionTotal ? t(ui.wrongUnderReview) : ""}
          </p>
          {next ? (
            <a className="btn primary" href={`#/lektion/${next.id}`}>
              {t(ui.nextLesson, { title: next.title })}
            </a>
          ) : (
            <a className="btn primary" href="#/">
              {t(ui.backOverview)}
            </a>
          )}
        </section>
      ) : (
        <p className="muted">
          {t(ui.lessonPending)}
          {(lesson.sqlExerciseIds?.length ?? 0) +
            (lesson.codeExerciseIds?.length ?? 0) +
            (lesson.journalIds?.length ?? 0) +
            (lesson.choiceIds?.length ?? 0) >
          0
            ? t(ui.lessonPendingExercises)
            : ""}
          {t(ui.lessonPendingEnd)}
        </p>
      )}
    </article>
  );
}

export function ReviewScreen() {
  const lang = useLang();
  const catalog = useCatalog();
  const progress = useProgress();
  const [ids] = useState(() =>
    questions.filter((question) => progress.answers[question.id] && !progress.answers[question.id].correct).map((question) => question.id),
  );
  const stillWrong = ids.filter((id) => progress.answers[id] && !progress.answers[id].correct).length;
  const t = (copy: { sv: string; en: string }, vars?: Record<string, string | number>) => say(lang, copy, vars);
  return (
    <div className="stack">
      <p className="kicker">{t(ui.reviewKicker)}</p>
      <h1>{t(ui.reviewTitle)}</h1>
      {ids.length === 0 ? (
        <p className="note">{t(ui.reviewEmpty)}</p>
      ) : (
        <>
          <p>{stillWrong === 0 ? t(ui.reviewClear) : t(ui.reviewLeft, { left: stillWrong, total: ids.length })}</p>
          <Quiz questionIds={ids} questions={catalog.questions} />
        </>
      )}
    </div>
  );
}

export function MoreScreen() {
  const lang = useLang();
  const catalog = useCatalog();
  const progress = useProgress();
  const [armed, setArmed] = useState(false);
  const missed = questions.filter((question) => progress.answers[question.id] && !progress.answers[question.id].correct).length;
  const t = (copy: { sv: string; en: string }, vars?: Record<string, string | number>) => say(lang, copy, vars);
  return (
    <div className="stack">
      <p className="kicker">{t(ui.aboutKicker)}</p>
      <h1>{t(ui.aboutTitle)}</h1>
      <p>{t(ui.aboutBody)}</p>
      <p>{t(ui.aboutLanguage)}</p>
      <p>
        {missed > 0 ? t(ui.missedLine, { n: missed }) : ""}
        {progress.streak.lastDate ? t(ui.lastActive, { date: formatLongDate(progress.streak.lastDate, lang) }) : t(ui.noneYet)}
      </p>
      <section className="card">
        <h2>{t(ui.addHome)}</h2>
        <p>{t(ui.addHomeIphone)}</p>
        <p>{t(ui.addHomeDesktop)}</p>
      </section>
      <section className="card">
        <h2>{t(ui.sources)}</h2>
        <ul className="sources">
          {catalog.sources.map((source) => (
            <li key={source.title}>
              <strong>{source.title}</strong>
              <span>{source.detail}</span>
            </li>
          ))}
        </ul>
        <p className="muted">{t(ui.sourcesNote)}</p>
      </section>
      <section className="card">
        <h2>{t(ui.resetTitle)}</h2>
        <p>{t(ui.resetBody)}</p>
        {armed ? (
          <div className="row">
            <button
              className="btn danger"
              type="button"
              onClick={() => {
                resetProgress();
                setArmed(false);
              }}
            >
              {t(ui.resetYes)}
            </button>
            <button className="btn ghost" type="button" onClick={() => setArmed(false)}>
              {t(ui.cancel)}
            </button>
          </div>
        ) : (
          <button className="btn" type="button" onClick={() => setArmed(true)}>
            {t(ui.resetButton)}
          </button>
        )}
      </section>
    </div>
  );
}

function InstallHint() {
  const lang = useLang();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches || Boolean((navigator as Navigator & { standalone?: boolean }).standalone);
    const dismissed = localStorage.getItem("baslinjen-install-dismissed") === "1";
    setVisible(!standalone && !dismissed);
  }, []);
  if (!visible) return null;
  return (
    <aside className="note install">
      <p>{say(lang, ui.installHint)}</p>
      <button
        className="btn ghost"
        type="button"
        onClick={() => {
          localStorage.setItem("baslinjen-install-dismissed", "1");
          setVisible(false);
        }}
      >
        {say(lang, ui.hide)}
      </button>
    </aside>
  );
}

export function useMissedCount(): number {
  const progress = useProgress();
  return questions.filter((question) => progress.answers[question.id] && !progress.answers[question.id].correct).length;
}
