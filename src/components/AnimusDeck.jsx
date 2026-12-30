import { useEffect, useState } from 'react';

// Animus deals a season of 14 ritual cards across four pillars. Played cards fill with
// their pillar's color, like liquid rising, which is the app's own motion style.
const PILLARS = ['mind', 'body', 'light', 'tribe'];
const DECK = [0, 1, 2, 3, 1, 0, 2, 3, 0, 1, 3, 2, 1, 0].map((p, i) => ({ id: i, pillar: PILLARS[p] }));

/**
 * Compact (card face): the deck fills card by card while the tile is hovered.
 * Full (expanded aside): the deck plays itself through once, and any card can be
 * tapped to play or unplay it.
 */
export function AnimusDeck({ compact = false }) {
  const [played, setPlayed] = useState(() => new Set());

  useEffect(() => {
    if (compact) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setPlayed(new Set(DECK.slice(0, 9).map((c) => c.id)));
      return undefined;
    }
    // Play the first nine days of the season, one card at a time.
    const timers = DECK.slice(0, 9).map((card, i) =>
      setTimeout(() => setPlayed((prev) => new Set(prev).add(card.id)), 500 + i * 380),
    );
    return () => timers.forEach(clearTimeout);
  }, [compact]);

  const toggle = (id) =>
    setPlayed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className={`animus${compact ? ' animus-compact' : ''}`}>
      <div className="animus-deck">
        {DECK.map((card, i) => {
          const isPlayed = played.has(card.id);
          const props = compact
            ? { 'aria-hidden': 'true' }
            : {
                role: 'button',
                tabIndex: 0,
                'aria-pressed': isPlayed,
                'aria-label': `Day ${i + 1}, ${card.pillar} card`,
                onClick: () => toggle(card.id),
                onKeyDown: (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggle(card.id);
                  }
                },
              };
          return (
            <div
              key={card.id}
              className={`animus-card animus-${card.pillar}${isPlayed ? ' is-played' : ''}`}
              style={{ '--i': i }}
              {...props}
            >
              <span className="animus-fill" />
              <span className="animus-day">{i + 1}</span>
            </div>
          );
        })}
      </div>
      {!compact && (
        <div className="animus-legend">
          {PILLARS.map((p) => (
            <span key={p} className={`animus-key animus-${p}`}>
              {p}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
