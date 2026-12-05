import { useEffect, useState } from "react";
import {
  choiceById,
  codeById,
  exerciseIds,
  journalById,
  lessonById,
  lessons,
  lessonsFor,
  levels,
  questions,
  sources,
  sqlById,
  trackById,
  tracks,
} from "./content/index";
import type { Lesson, TrackId } from "./content/types";
import type { ProgressState } from "./progress";
import { ChoiceCard, CodeExerciseCard, FreeSql, JournalCard, Quiz, SqlExerciseCard } from "./labs";
import { lessonStats, useProgress, visibleStreak, resetProgress } from "./progress";
import { Blocks } from "./text";
import { formatSwedishDate } from "./lib/dates";

const trackIds: TrackId[] = ["sql", "programmering", "redovisning", "analys", "ai"];

function levelTitle(id: Lesson["level"]): string {
  return levels.find((level) => level.id === id)?.title ?? id;
}

function LevelMeters({ list, progress }: { list: Lesson[]; progress: ProgressState }) {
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

export function Dashboard() {
  const progress = useProgress();
  const next = lessons.find((lesson) => !lessonStats(lesson, progress).complete) ?? lessons[0];
  const streak = visibleStreak(progress);
  const done = lessons.filter((lesson) => lessonStats(lesson, progress).complete).length;

  return (
    <div className="stack">
      <section className="hero">
        <p className="kicker">Mot systemekonom</p>
        <h1>Välkommen.</h1>
        <p>
          Korta pass i SQL, programmering, redovisning, analys och AI. Allt sparas i den här enheten. Ingen inloggning.
        </p>
        <div className="hero-row">
          <p className="streak-large">
            <strong>{streak}</strong>
            <span>{streak === 1 ? "dag i svit" : "dagar i svit"}</span>
          </p>
          <p className="muted">
            {done} av {lessons.length} lektioner klara. Svitens dag räknas när du svarar på en fråga eller klarar en övning, i svensk tid.
          </p>
        </div>
        <a className="btn primary" href={`#/lektion/${next.id}`}>
          {done === 0 ? "Börja första lektionen" : `Fortsätt: ${next.title}`}
        </a>
      </section>
      <InstallHint />
      <div className="track-grid">
        {tracks.map((track) => {
          const list = lessonsFor(track.id);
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
              <p className="meta">
                {complete} av {list.length} lektioner
              </p>
              <LevelMeters list={list} progress={progress} />
            </a>
          );
        })}
      </div>
    </div>
  );
}

export function TrackScreen({ trackId }: { trackId: string }) {
  const track = trackById(trackId);
  const progress = useProgress();
  if (!track || !trackIds.includes(track.id)) {
    return (
      <div className="stack">
        <h1>Spåret finns inte</h1>
        <a href="#/">Till startsidan</a>
      </div>
    );
  }
  const list = lessonsFor(track.id);
  const done = list.filter((lesson) => lessonStats(lesson, progress).complete).length;
  return (
    <div className={`stack track-${track.id}`}>
      <p className="kicker">{track.kicker}</p>
      <h1>{track.title}</h1>
      <p className="lede">{track.blurb}</p>
      <p className="muted">
        {done} av {list.length} lektioner klara. Nivån är klar när varje lektion i den är klar.
      </p>
      <LevelMeters list={list} progress={progress} />
      {track.id === "sql" || track.id === "ai" ? (
        <p className="note">Alla föreningar, namn och belopp i exemplen är påhittade.</p>
      ) : null}
      {levels.map((level) => {
        const items = list.filter((lesson) => lesson.level === level.id);
        if (items.length === 0) return null;
        const levelDone = items.filter((lesson) => lessonStats(lesson, progress).complete).length;
        const start = list.findIndex((lesson) => lesson.id === items[0].id);
        return (
          <section key={level.id} className="level-section">
            <div className="level-head">
              <h2>{level.title}</h2>
              <p className="meta">
                {levelDone === items.length ? "Nivån är klar. " : ""}
                {levelDone} av {items.length}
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
                            {lesson.minutes} min{stats.complete ? " · klar" : ""}
                          </span>
                          {stats.exerciseTotal > 0 ? (
                            <span>
                              övning {stats.exercisesPassed}/{stats.exerciseTotal}
                            </span>
                          ) : null}
                          <span>
                            quiz {stats.questionsCorrect}/{stats.questionTotal}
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
  const lesson = lessonById(lessonId);
  const progress = useProgress();
  if (!lesson) {
    return (
      <div className="stack">
        <h1>Lektionen finns inte</h1>
        <a href="#/">Till startsidan</a>
      </div>
    );
  }
  const track = trackById(lesson.trackId);
  const stats = lessonStats(lesson, progress);
  const related = lessonsFor(lesson.trackId);
  const index = related.findIndex((item) => item.id === lesson.id);
  const next = related[index + 1];

  return (
    <article className="stack lesson">
      <p className="kicker">
        <a href={`#/spar/${lesson.trackId}`}>{track?.title}</a> · {lesson.minutes} minuter
      </p>
      <p>
        <span className={`badge badge-${lesson.level}`}>{levelTitle(lesson.level)}</span>
      </p>
      <h1>{lesson.title}</h1>
      <p className="lede">{lesson.lede}</p>
      <Blocks blocks={lesson.blocks} />
      {lesson.sqlExerciseIds?.map((id) => {
        const exercise = sqlById(id);
        return exercise ? <SqlExerciseCard key={id} exercise={exercise} /> : null;
      })}
      {lesson.codeExerciseIds?.map((id) => {
        const exercise = codeById(id);
        return exercise ? <CodeExerciseCard key={id} exercise={exercise} /> : null;
      })}
      {lesson.journalIds?.map((id) => {
        const exercise = journalById(id);
        return exercise ? <JournalCard key={id} exercise={exercise} /> : null;
      })}
      {lesson.choiceIds?.map((id) => {
        const exercise = choiceById(id);
        return exercise ? <ChoiceCard key={id} exercise={exercise} /> : null;
      })}
      <Quiz questionIds={lesson.questionIds} questions={questions} />
      {stats.complete ? (
        <section className="card done">
          <h2>Lektionen är klar</h2>
          <p>
            Quiz: {stats.questionsCorrect} av {stats.questionTotal} rätt.
            {stats.exerciseTotal > 0 ? ` Övningar: ${stats.exercisesPassed} av ${stats.exerciseTotal}.` : ""}
            {stats.questionsCorrect < stats.questionTotal ? " Felaktiga frågor ligger under Repetera." : ""}
          </p>
          {next ? (
            <a className="btn primary" href={`#/lektion/${next.id}`}>
              Nästa: {next.title}
            </a>
          ) : (
            <a className="btn primary" href="#/">
              Tillbaka till översikten
            </a>
          )}
        </section>
      ) : (
        <p className="muted">
          Lektionen markeras klar när alla frågor är besvarade
          {exerciseIds(lesson).length > 0 ? " och övningarna är rätt" : ""}.
        </p>
      )}
    </article>
  );
}

export function ReviewScreen() {
  const progress = useProgress();
  const [ids] = useState(() =>
    questions.filter((question) => progress.answers[question.id] && !progress.answers[question.id].correct).map((question) => question.id),
  );
  const stillWrong = ids.filter((id) => progress.answers[id] && !progress.answers[id].correct).length;
  return (
    <div className="stack">
      <p className="kicker">Repetera</p>
      <h1>Frågor att ta om</h1>
      {ids.length === 0 ? (
        <p className="note">Inga missade frågor. När du svarar fel hamnar frågan här tills du svarar rätt.</p>
      ) : (
        <>
          <p>
            {stillWrong === 0
              ? "Alla frågor i den här omgången är rätt. De lämnar listan nästa gång du öppnar Repetera."
              : `${stillWrong} av ${ids.length} är kvar. Förklaringen visas efter ditt svar.`}
          </p>
          <Quiz questionIds={ids} questions={questions} />
        </>
      )}
    </div>
  );
}

export function MoreScreen() {
  const progress = useProgress();
  const [armed, setArmed] = useState(false);
  const missed = questions.filter((question) => progress.answers[question.id] && !progress.answers[question.id].correct).length;
  return (
    <div className="stack">
      <p className="kicker">Om Baslinjen</p>
      <h1>En övningsbok på telefonen</h1>
      <p>
        Baslinjen är korta lektioner för den som går från förvaltning mot systemekonom och business analyst. Den har inget konto och ingen server. Progress, svit och utkast ligger i webbläsarens localStorage på just den här enheten.
      </p>
      <p>
        {missed > 0 ? `${missed} frågor finns under Repetera. ` : ""}
        {progress.streak.lastDate ? `Senast aktiv ${formatSwedishDate(progress.streak.lastDate)}.` : "Ingen avklarad övning ännu."}
      </p>
      <section className="card">
        <h2>Lägg till på hemskärmen</h2>
        <p>På iPhone: öppna sidan i Safari, tryck på dela-knappen och välj Lägg till på hemskärmen. Då öppnas Baslinjen utan webbläsarens menyer och fungerar offline efter första besöket.</p>
        <p>På datorn: installera via webbläsarens ikon i adressfältet, om den erbjuds.</p>
      </section>
      <section className="card">
        <h2>Källor</h2>
        <ul className="sources">
          {sources.map((source) => (
            <li key={source.title}>
              <strong>{source.title}</strong>
              <span>{source.detail}</span>
            </li>
          ))}
        </ul>
        <p className="muted">Fakta är kontrollerade i december 2026. Regler ändras. Vid ett skarpt bokslut gäller aktuell lag, föreningens kontoplan och den som är ansvarig för redovisningen. Texterna är en introduktion, inte juridisk eller redovisningsrådgivning.</p>
      </section>
      <section className="card">
        <h2>Nollställ</h2>
        <p>Tar bort lektioner, svit, quizsvar och kodutkast på den här enheten. Utseendet behålls.</p>
        {armed ? (
          <div className="row">
            <button className="btn danger" type="button" onClick={() => { resetProgress(); setArmed(false); }}>
              Ja, ta bort allt
            </button>
            <button className="btn ghost" type="button" onClick={() => setArmed(false)}>
              Avbryt
            </button>
          </div>
        ) : (
          <button className="btn" type="button" onClick={() => setArmed(true)}>
            Nollställ progress
          </button>
        )}
      </section>
    </div>
  );
}

function InstallHint() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      Boolean((navigator as Navigator & { standalone?: boolean }).standalone);
    const dismissed = localStorage.getItem("baslinjen-install-dismissed") === "1";
    setVisible(!standalone && !dismissed);
  }, []);
  if (!visible) return null;
  return (
    <aside className="note install">
      <p>På iPhone: dela-knappen i Safari, sedan Lägg till på hemskärmen. Första besöket behöver nät. Sedan finns lektionerna offline.</p>
      <button
        className="btn ghost"
        type="button"
        onClick={() => {
          localStorage.setItem("baslinjen-install-dismissed", "1");
          setVisible(false);
        }}
      >
        Dölj
      </button>
    </aside>
  );
}

export function useMissedCount(): number {
  const progress = useProgress();
  return questions.filter((question) => progress.answers[question.id] && !progress.answers[question.id].correct).length;
}
