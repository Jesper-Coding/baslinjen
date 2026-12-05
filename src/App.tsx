import { useEffect, useState } from "react";
import { tracks } from "./content/index";
import { setTheme, useProgress, visibleStreak } from "./progress";
import { Dashboard, LessonScreen, MoreScreen, ReviewScreen, TrackScreen, useMissedCount } from "./screens";

type Route =
  | { name: "home" }
  | { name: "track"; trackId: string }
  | { name: "lesson"; lessonId: string }
  | { name: "review" }
  | { name: "more" };

function parseHash(hash: string): Route {
  const parts = (hash.replace(/^#/, "") || "/").split("/").filter(Boolean);
  if (parts[0] === "spar" && parts[1]) return { name: "track", trackId: parts[1] };
  if (parts[0] === "lektion" && parts[1]) return { name: "lesson", lessonId: parts[1] };
  if (parts[0] === "repetera") return { name: "review" };
  if (parts[0] === "mer") return { name: "more" };
  return { name: "home" };
}

function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  useEffect(() => {
    const title =
      route.name === "review"
        ? "Repetera · Baslinjen"
        : route.name === "more"
          ? "Om Baslinjen"
          : route.name === "track"
            ? "Spår · Baslinjen"
            : route.name === "lesson"
              ? "Lektion · Baslinjen"
              : "Baslinjen";
    document.title = title;
    window.scrollTo(0, 0);
  }, [route]);
  return route;
}

export function App() {
  const route = useRoute();
  const progress = useProgress();
  const streak = visibleStreak(progress);
  const missed = useMissedCount();
  const [offline, setOffline] = useState(!navigator.onLine);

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
          <p className="streak" title="Dagar i svit, svensk tid">
            {streak} {streak === 1 ? "dag" : "dagar"}
          </p>
          <button
            className="btn ghost theme"
            type="button"
            onClick={() => setTheme(progress.theme === "dark" ? "light" : "dark")}
          >
            {progress.theme === "dark" ? "Ljust" : "Mörkt"}
          </button>
        </div>
      </header>
      {offline ? <p className="offline">Du är offline. Lektionerna som redan hämtats finns kvar i telefonen.</p> : null}
      <div className="shell">
        <nav className="rail" aria-label="Spår">
          <a href="#/" className={route.name === "home" ? "on" : ""}>
            Hem
          </a>
          {tracks.map((track) => (
            <a key={track.id} href={`#/spar/${track.id}`} className={route.name === "track" && route.trackId === track.id ? "on" : ""}>
              {track.title}
            </a>
          ))}
          <a href="#/repetera" className={route.name === "review" ? "on" : ""}>
            Repetera{missed > 0 ? ` (${missed})` : ""}
          </a>
          <a href="#/mer" className={route.name === "more" ? "on" : ""}>
            Om
          </a>
        </nav>
        <main className="main" id="innehall">
          {route.name === "home" ? <Dashboard /> : null}
          {route.name === "track" ? <TrackScreen trackId={route.trackId} /> : null}
          {route.name === "lesson" ? <LessonScreen lessonId={route.lessonId} /> : null}
          {route.name === "review" ? <ReviewScreen /> : null}
          {route.name === "more" ? <MoreScreen /> : null}
        </main>
      </div>
      <nav className="tabbar" aria-label="Meny">
        <a href="#/" className={route.name === "home" ? "on" : ""}>
          Hem
        </a>
        <a href="#/repetera" className={route.name === "review" ? "on" : ""}>
          Repetera{missed > 0 ? ` ${missed}` : ""}
        </a>
        <a href="#/mer" className={route.name === "more" ? "on" : ""}>
          Om
        </a>
      </nav>
    </div>
  );
}
