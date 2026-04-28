// returns a deterministic seed based on the current week
export function getWeekSeed() {
  const now = new Date();

  // convert to PST (UTC-8)
  const pst = new Date(now.toLocaleString("en-US", { timeZone: "America/Los_Angeles" }));

  // find the most recent Sunday at midnight
  const day = pst.getDay(); // 0 = Sunday
  const sunday = new Date(pst);
  sunday.setDate(pst.getDate() - day);
  sunday.setHours(0, 0, 0, 0);

  // use the sunday timestamp as a reproducible seed
  return sunday.getTime();
}

// simple seeded random — same seed always gives same sequence
export function seededRandom(seed) {
  let s = seed;
  return function () {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}