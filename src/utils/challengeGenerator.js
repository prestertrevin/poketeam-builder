import { getWeekSeed, seededRandom } from "./weeklySeedGenerator";

// pick 6 unique pokemon ids from the given gen's range
export function generateWeeklyTeam(genRange) {
  const seed = getWeekSeed();
  const random = seededRandom(seed);

  const [min, max] = genRange;
  const ids = [];

  while (ids.length < 6) {
    const id = Math.floor(random() * (max - min + 1)) + min;
    if (!ids.includes(id)) ids.push(id);
  }

  return ids;
}

export function generateRandomTeam(genRange) {
    const [min, nax] = genRange;
    const ids = [];
    
    while (ids.length < 6) {
        const id = Math.floor(random() * (max - min + 1)) + min;
        if (!ids.includes(id)) ids.push(id);
    }
}

// gen ranges by national dex id
export const GEN_RANGES = {
  "gen1": [1,   151],
  "gen2": [152, 251],
  "gen3": [252, 386],
  "gen4": [387, 493],
  "gen5": [494, 649],
  "gen6": [650, 721],
  "gen7": [722, 809],
  "gen8": [810, 905],
  "gen9": [906, 1025],
};