// Real material behind the project tiles: app recordings, pull requests, and posts.

// Recorded from the Animus app running its built-in demo league.
export const animusScreens = [
  {
    id: 'today',
    label: 'Today',
    note: 'One ritual card a day, with points for showing up, streaks, and performance.',
    poster: 'media/animus/today-card.webp',
    video: 'media/animus/today-card.mp4',
  },
  {
    id: 'feed',
    label: 'Photo proof',
    note: 'Finished rituals land in the league feed with a time-stamped photo.',
    poster: 'media/animus/feed.webp',
  },
  {
    id: 'vote',
    label: 'Challenge vote',
    note: 'Doubt someone’s proof? The league votes on whether it counts.',
    poster: 'media/animus/vote.webp',
  },
  {
    id: 'league',
    label: 'Standings',
    note: 'Friends race for points across a two-week season.',
    poster: 'media/animus/league-standings.webp',
    video: 'media/animus/league-standings.mp4',
  },
  {
    id: 'deck',
    label: 'Deck',
    note: 'The season’s 14 cards. Finished ones fill with their pillar’s color.',
    poster: 'media/animus/deck-season.webp',
    video: 'media/animus/deck-season.mp4',
  },
  {
    id: 'cabinet',
    label: 'Cabinet',
    note: 'Season wins, trophies, and points over time.',
    poster: 'media/animus/cabinet-glory.webp',
    video: 'media/animus/cabinet-glory.mp4',
  },
  {
    id: 'podium',
    label: 'Podium',
    note: 'The reveal at the end of a season.',
    poster: 'media/animus/finale-podium.webp',
    video: 'media/animus/finale-podium.mp4',
  },
];

// The stills on the closed Animus tile.
export const animusFace = ['today', 'feed', 'league', 'deck'];

// Copied from GitHub on 2026-12-30: titles, dates, and line counts are the real ones.
// Both repos are private, so there is nothing to link to.
export const mergedCount = { total: 41, asOf: 'Dec 30, 2026' };

export const pullRequests = [
  { repo: 'Bookshelf', number: 32, title: 'Author pages, past books with no finish date, your own page count, chapter estimates', merged: 'Dec 30', added: 572, removed: 53 },
  { repo: 'Animus', number: 12, title: 'Make proof and the Guest Day review optional, and explain why each Guest Day works', merged: 'Oct 30', added: 221, removed: 58 },
  { repo: 'Animus', number: 11, title: 'Add solo adventures, and make the Daily Puzzle a side game', merged: 'Oct 29', added: 2917, removed: 381 },
  { repo: 'Bookshelf', number: 22, title: "Log: scan a book's barcode (or type its ISBN) to shelve it", merged: 'Oct 28', added: 350, removed: 10 },
  { repo: 'Animus', number: 6, title: 'Fix crash when the invite screen and lobby are open together', merged: 'Oct 12', added: 6, removed: 3 },
  { repo: 'Animus', number: 3, title: 'Custom rituals: members propose, the league votes them onto the Draft', merged: 'Oct 12', added: 1117, removed: 84 },
];

export const posts = [
  { src: 'media/agents/post-1.webp', alt: 'Post cover: with friends and support, 95% finished the program; alone, 76%' },
  { src: 'media/agents/post-2.webp', alt: 'Post slide quoting the abstract of the study, with the key result highlighted' },
  { src: 'media/agents/post-3.webp', alt: 'Post slide: Bring your people, with Animus app screens' },
  { src: 'media/agents/post-4.webp', alt: 'Post cover: points and levels with family, 1,661 extra daily steps versus 636 without' },
];
