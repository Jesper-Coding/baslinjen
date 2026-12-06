import { useEffect, useState } from "react";
import { useCatalog } from "./catalog";
import { setLang, useLang } from "./i18n";
import { setTheme, useProgress, visibleStreak } from "./progress";
import { Dashboard, LessonScreen, MoreScreen, ReviewScreen, TrackScreen, useMissedCount } from "./screens";
import { SimScreen } from "./sim/SimScreen";
import { say, ui } from "./ui";

type Route =
  | { name: "home" }
  | { name: "track"; trackId: string }
  | { name: "lesson"; lessonId: string }
  | { name: "review" }
  | { name: "more" }
  | { name: "sim"; caseId?: string; view?: string; arg?: string };

function parseHash(hash: string): Route {
  const parts = (hash.replace(/^#/, "") || "/").split("/").filter(Boolean);
  if (parts[0] === "spar" && parts[1]) return { name: "track", trackId: parts[1] };
  if (parts[0] === "lektion" && parts[1]) return { name: "lesson", lessonId: parts[1] };
  if (parts[0] === "repetera") return { name: "review" };
  if (parts[0] === "mer") return { name: "more" };
  if (parts[0] === "simulering") return { name: "sim", caseId: parts[1], view: parts[2], arg: parts[3] };
  return { name: "home" };
}

function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

export function App() {
  const route = useRoute();
  const lang = useLang();
  const catalog = useCatalog();
  const progress = useProgress();
  const streak = visibleStreak(progress);
  const missed = useMissedCount();
  const [offline, setOffline] = useState(!navigator.onLine);
  const t = (copy: { sv: string; en: string }, vars?: Record<string, string | number>) => say(lang, copy, vars);

  useEffect(() => {
    const title =
      route.name === "review"
        ? t(ui.titleReview)
        : route.name === "more"
          ? t(ui.titleAbout)
          : route.name === "track"
            ? t(ui.titleTrack)
            : route.name === "lesson"
              ? t(ui.titleLesson)
              : route.name === "sim"
                ? t(ui.titleSim)
                : t(ui.titleHome);
    document.title = title;
    document.documentElement.lang = lang;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t(ui.metaDescription));
  }, [route, lang]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route]);

  useEffect(() => {
    const on = () => setOffline(false);
    const off = () => setOffline(true);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);

  return (
    <div className="app">
      <header className="header">
        <a className="brand" href="#/">
          <span className="mark" aria-hidden="true">
            B
          </span>
          <span>Baslinjen</span>
        </a>
        <div className="header-actions">
          <p className="streak" title={t(ui.streakTitle)}>
            {streak} {streak === 1 ? t(ui.day) : t(ui.days)}
          </p>
          <div className="lang-switch" role="group" aria-label={t(ui.language)}>
            <button type="button" className={lang === "sv" ? "on" : ""} aria-pressed={lang === "sv"} onClick={() => setLang("sv")}>
              SV
            </button>
            <button type="button" className={lang === "en" ? "on" : ""} aria-pressed={lang === "en"} onClick={() => setLang("en")}>
              EN
            </button>
          </div>
          <button className="btn ghost theme" type="button" onClick={() => setTheme(progress.theme === "dark" ? "light" : "dark")}>
            {progress.theme === "dark" ? t(ui.light) : t(ui.dark)}
          </button>
        </div>
      </header>
      {offline ? <p className="offline">{t(ui.offline)}</p> : null}
      <div className="shell">
        <nav className="rail" aria-label={t(ui.tracksNav)}>
          <a href="#/" className={route.name === "home" ? "on" : ""}>
            {t(ui.home)}
          </a>
          {catalog.tracks.map((track) => (
            <a key={track.id} href={`#/spar/${track.id}`} className={route.name === "track" && route.trackId === track.id ? "on" : ""}>
              {track.title}
            </a>
          ))}
          <a href="#/simulering" className={route.name === "sim" ? "on" : ""}>
            {t(ui.sim)}
          </a>
          <a href="#/repetera" className={route.name === "review" ? "on" : ""}>
            {t(ui.review)}
            {missed > 0 ? ` (${missed})` : ""}
          </a>
          <a href="#/mer" className={route.name === "more" ? "on" : ""}>
            {t(ui.about)}
          </a>
        </nav>
        <main className="main" id="innehall">
          {route.name === "home" ? <Dashboard /> : null}
          {route.name === "track" ? <TrackScreen trackId={route.trackId} /> : null}
          {route.name === "lesson" ? <LessonScreen lessonId={route.lessonId} /> : null}
          {route.name === "review" ? <ReviewScreen /> : null}
          {route.name === "more" ? <MoreScreen /> : null}
          {route.name === "sim" ? <SimScreen caseId={route.caseId} view={route.view} arg={route.arg} /> : null}
        </main>
      </div>
      <nav className="tabbar" aria-label={t(ui.menu)}>
        <a href="#/" className={route.name === "home" ? "on" : ""}>
          {t(ui.home)}
        </a>
        <a href="#/simulering" className={route.name === "sim" ? "on" : ""}>
          {t(ui.sim)}
        </a>
        <a href="#/repetera" className={route.name === "review" ? "on" : ""}>
          {t(ui.review)}
          {missed > 0 ? ` ${missed}` : ""}
        </a>
        <a href="#/mer" className={route.name === "more" ? "on" : ""}>
          {t(ui.about)}
        </a>
      </nav>
    </div>
  );
}
