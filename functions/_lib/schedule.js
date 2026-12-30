// Scheduled publishing gate for D1.
//
// D1 has no cron trigger here, so a post is made live by the query itself:
// it must be published AND its published_at date (WIB, UTC+7) must be today
// or in the past. A row with a future published_at is simply invisible to the
// public site — blog index, article page, related posts, sitemap, RSS — until
// the calendar catches up, without anyone touching the database again.
//
// Keep this in sync with the build-side gate in src/content/articles/index.js
// (todayWIB). Both use UTC+7 so an article dated 2027-01-02 appears at
// 00:00 WIB on that date, not at 07:00 WIB.
//
// published_at is stored as ISO-8601 UTC ("2027-01-02T08:00:00.000Z"), so we
// compare date() values rather than raw strings: "2027-01-02T08:00:00.000Z"
// sorts *after* "2027-01-02 00:00:00" lexicographically and would leak.
//
// published_at IS NULL is treated as live for backwards compatibility with any
// post published before scheduling existed.
export const LIVE_SQL = "status = 'published' AND (published_at IS NULL OR date(published_at) <= date('now', '+7 hours'))";

// For a single-slug lookup: WHERE slug = ? AND <LIVE_SQL>
export const LIVE_SQL_ALIASED = "posts.status = 'published' AND (posts.published_at IS NULL OR date(posts.published_at) <= date('now', '+7 hours'))";
