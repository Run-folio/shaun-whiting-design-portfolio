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
  "android/overview.webp", "android/map.webp", "Start with intent",
  "android/itinerary.webp", "android/activity-picker.webp", "android/activity-added.webp",
  "android/walkthrough.mp4", "Make the journey between places", "android/transport.webp",
  "transport-2026-11.webp", "map-2026-11.webp",
];
let cursor = -1;
for (const token of ordered) {
  const index = article.indexOf(token, cursor + 1);
  assert.ok(index > cursor, `Missing or out of order: ${token}`);
  cursor = index;
}
assert.doesNotMatch(article, /itinerary-2026-11\.webp/);
const video = article.match(/<video\b[^>]*>/)?.[0]?.replaceAll("%2F", "/") || "";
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
