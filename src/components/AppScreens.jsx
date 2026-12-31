import { useState } from 'react';

/** Closed tile face: real app screens standing side by side. */
export function AppScreensFace({ screens }) {
  return (
    <div className="screens-face" aria-hidden="true">
      {screens.map((screen) => (
        <img key={screen.id} src={screen.poster} alt="" />
      ))}
    </div>
  );
}

/** A phone showing one real screen at a time, with a list of screens to pick from. */
export function AppScreens({ screens, caption }) {
  const [activeId, setActiveId] = useState(screens[0].id);
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const active = screens.find((screen) => screen.id === activeId);
  const alt = `${active.label} screen. ${active.note}`;

  return (
    <div className="app-screens">
      <div className="app-screens-main">
        <div className="phone">
          {active.video ? (
            <video
              key={active.id}
              src={active.video}
              poster={active.poster}
              aria-label={alt}
              muted
              loop
              playsInline
              autoPlay={!reduced}
              controls={reduced}
            />
          ) : (
            <img key={active.id} src={active.poster} alt={alt} />
          )}
        </div>

        <div className="screen-list" role="group" aria-label="App screens">
          {screens.map((screen) => (
            <button
              key={screen.id}
              type="button"
              className="screen-pick"
              aria-pressed={screen.id === activeId}
              onClick={() => setActiveId(screen.id)}
            >
              <span className="screen-pick-label">{screen.label}</span>
              <span className="screen-pick-note">{screen.note}</span>
            </button>
          ))}
        </div>
      </div>
      <p className="screen-note" aria-hidden="true">{active.note}</p>
      <p className="site-frame-caption">{caption}</p>
    </div>
  );
}
