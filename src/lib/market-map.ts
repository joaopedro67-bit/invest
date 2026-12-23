// Equal Earth projection (Šavrič, Patterson and Jenny), scaled to the
// 1000 × 490 map. Coordinates are longitude, latitude in degrees.
export function projectMarketPoint([longitude, latitude]: readonly [
  number,
  number,
]) {
  const radians = Math.PI / 180;
  const theta = Math.asin((Math.sqrt(3) / 2) * Math.sin(latitude * radians));
  const t2 = theta * theta,
    t6 = t2 * t2 * t2;
  const a1 = 1.340264,
    a2 = -0.081106,
    a3 = 0.000893,
    a4 = 0.003796;
  const x =
    (2 * Math.sqrt(3) * longitude * radians * Math.cos(theta)) /
    (3 * (a1 + 3 * a2 * t2 + 7 * a3 * t6 + 9 * a4 * t6 * t2));
  const y = theta * (a1 + a2 * t2 + t6 * (a3 + a4 * t2));
  return [500 + x * 180, 245 - y * 180] as const;
}
export const marketMapViews = {
  world: [0, 0, 1000, 490],
  northAmerica: [214, 39, 240, 117.6],
  southAmerica: [260, 266, 230, 112.7],
  europe: [438, 40, 150, 73.5],
  asia: [742, 85, 200, 98],
  oceania: [763, 300, 210, 102.9],
} as const;
