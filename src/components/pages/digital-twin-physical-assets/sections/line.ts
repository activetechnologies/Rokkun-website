/* digital-twin-physical-assets · Why a twin: the sample line of machine 3 over one month, for Asks.tsx and Bento.tsx. */
export const DAYS = 28, TURN = 14, STOP = 23;
export const at = (day: number) => (day - 1) / (DAYS - 1);

/* the sample line, four readings a day: height 0 is the limit, 100 the ground */
const shake = (i: number) => Math.sin(i * 2.7) * 2.4 + Math.sin(i * 1.13 + 1) * 1.8;
const level = (day: number) => 74 - 62 * Math.max(0, (day - 4) / (STOP - 4)) ** 1.7;
const path = (from: number, to: number, height: (day: number) => number) =>
  Array.from({ length: (to - from) * 4 + 1 }, (_, i) => {
    const day = from + i / 4;
    return `${i ? 'L' : 'M'}${(at(day) * 1000).toFixed(1)} ${(height(day) + shake(day * 4)).toFixed(1)}`;
  }).join('');
export const before = path(1, TURN, level);
export const without = `${path(TURN, STOP, level)}L${(at(STOP) * 1000 + 3).toFixed(1)} 96L1000 96`;
export const after = path(TURN, DAYS, (day) => 74 - (74 - level(TURN)) * Math.max(0, 1 - (day - TURN) * 1.6));
