import assert from "node:assert/strict";

const base = process.argv[2] || "http://localhost:3014";
const read = async (path) => {
  const res = await fetch(new URL(path, base));
  assert.equal(res.status, 200, path);
  return res.text();
};
const { 0: html, 1: home, 2: other } = await Promise.all([
  read("/case-study/morrovia"),
  read("/"),
  read("/case-study/rio"),
]);
const article = html.match(/<article\b[^>]*>[\s\S]*?<\/article>/)?.[0]?.replaceAll("%2F", "/") || "";
const ordered = [
  'id="artifact"', "homepage-2026-11.webp", 'id="android-demo"', "Plan a trip through Japan.", "android/walkthrough.mp4", "case-detail-abstract", 'id="vision"',
  "case-detail-vision-inner", 'id="android-overview"', "android/overview-v2.webp", "android/map-v2.webp", "Give travellers a starting point",
  "android/itinerary.webp", "android/activity-picker.webp", "android/activity-added.webp",
  "Make it clear which connections need checking", "android/transport-v2.webp",
  "transport-2026-11.webp", "map-2026-11.webp",
];
let cursor = -1;
for (const token of ordered) {
  const index = article.indexOf(token, cursor + 1);
  assert.ok(index > cursor, `Missing or out of order: ${token}`);
  cursor = index;
}
assert.doesNotMatch(article, /itinerary-2026-11\.webp/);
assert.match(article, /class="morro-android-route-key"/);
const hero = article.match(/<figure\b[^>]*id="artifact"[^>]*>[\s\S]*?<\/figure>/)?.[0] || "";
assert.match(hero, /homepage-2026-11\.webp/);
assert.doesNotMatch(hero, /morro-android|\/morrovia\/android/);
assert.match(article, /and suddenly you’re checking nights/);
assert.match(article, /false confidence that every connection would work/);
const video = article.match(/<video\b[^>]*>/)?.[0]?.replaceAll("%2F", "/") || "";
assert.equal([...article.matchAll(/<video\b/g)].length, 1);
assert.match(article, /save an activity to your itinerary without booking it/);
assert.match(video, /preload="none"/);
assert.match(video, /controls=""/);
assert.match(video, /walkthrough-poster\.webp/);
assert.doesNotMatch(video, /autoplay/i);
assert.match(home, /morrovia(?:%2F|\/)homepage-2026-11\.webp/);
assert.doesNotMatch(home, /morrovia(?:%2F|\/)android/);
assert.doesNotMatch(other, /morro-android-story/);
const response = await fetch(new URL("/morrovia/android/walkthrough.mp4", base), { headers: { Range: "bytes=0-255" } });
assert.equal(response.status, 206);
assert.match(response.headers.get("content-type") || "", /^video\/mp4/);
assert.equal((await response.arrayBuffer()).byteLength, 256);
console.log("Morrovia media order, playback contract, preserved web assets and homepage verified.");
