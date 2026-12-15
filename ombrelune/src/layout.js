// Plan du royaume d'Ombrelune : lieux, routes, régions
export const HALF = 260, RES = 261, STEP = 2;
export const VILLAGE_Y = 4;
export const CASTLE = { x: 0, z: -188, rPlat: 38, rChasm: 66, y: 14 };
export const CAUSEWAY = { x: 0, z0: -104, z1: -151, y: 14, w: 9 };
export const LIGHTHOUSE = { x: 170, z: -40 };
export const HAMLET = { x: -72, z: -98 };
export const ARENA = { x: -90, z: -124 };
export const COLOSSUS = { x: -100, z: -146 };
export const GROVE = { x: 32, z: 168 };
export const CAULDRON = { x: 29, z: 163 };
export const RUINS = { x: -112, z: 172 };
export const STONECIRCLE = { x: -128, z: 10 };
export const BRIDGE = { x: 6, z0: 53, z1: 103, y: 6, w: 8 };
export const GORGE = { w0: -215, e0: 140 };
export const START = { x: 0, z: 38, yaw: 0 };

export function riverZ(x) { return 74 + 7 * Math.sin(x / 40) + 3 * Math.sin(x / 17 + 1.3); }
export function riverWaterY(x) {
  const c = Math.min(Math.max(x, GORGE.w0), GORGE.e0);
  return -2 - (c - GORGE.w0) * 0.008;
}
export function coastX(z) { return 198 + 8 * Math.sin(z / 38) + 4 * Math.sin(z / 11 + 2); }

// Routes : type cobble (pavés), blue (chaussée bleue), dirt (chemin de terre)
// points [x, z, hauteur optionnelle]
export const ROADS = [
  { id: 'main', type: 'cobble', w: 10.6, pts: [[0, 46], [0, -50]] },
  { id: 'cross', type: 'cobble', w: 7, pts: [[-54, -4], [54, -4]] },
  { id: 'southgate', type: 'cobble', w: 6.5, pts: [[0, 44, 4], [2.5, 49, 5], [6, 53.5, 6]] },
  { id: 'north', type: 'cobble', w: 6.5, pts: [[0, -72, 4], [0, -86], [0, -104.5, 14]] },
  { id: 'east', type: 'cobble', w: 5, pts: [[52, -4], [70, -7], [92, -9], [112, -14], [128, -20], [139, -27], [149, -22], [157, -17], [164, -23], [166, -31]] },
  { id: 'forest', type: 'dirt', w: 4.2, pts: [[6, 102.5, 6], [8, 110], [13, 124], [19, 139], [25, 152], [28, 160]] },
  { id: 'ruins', type: 'dirt', w: 3.6, pts: [[13, 124], [-8, 136], [-36, 148], [-64, 158], [-88, 166], [-104, 171]] },
  { id: 'trail', type: 'dirt', w: 3.2, pts: [[13, 55], [21, 59, 2.6], [29, 64, 0.2], [37, 68.4, -1.9], [50, 71.2, -2.9], [62, 70.5]] },
  { id: 'hamlet', type: 'dirt', w: 4, pts: [[-11, -67], [-24, -74], [-42, -82], [-58, -90], [-70, -98], [-82, -109], [-90, -121]] },
  { id: 'west', type: 'dirt', w: 4, pts: [[-54, -4], [-75, -2], [-100, 4], [-121, 9]] },
  { id: 'beach', type: 'dirt', w: 3.2, pts: [[128, -20], [146, -4], [160, 12], [174, 24]] },
];

// Places pavées supplémentaires
export const PLAZAS = [
  { type: 'disc', x: 0, z: -62, r: 14 },
  { type: 'rect', x: 17.5, z: -15.6, hx: 12.5, hz: 8.4 },
  { type: 'rect', x: 0, z: -155, hx: 10, hz: 5, y: 14 },
];

// Régions nommées (bannière + ambiance musicale)
export const REGIONS = [
  { id: 'castle', name: 'Citadelle d’Astrelune', mood: 'mystic', test: (x, z) => z < -100 && Math.abs(x) < 70 },
  { id: 'hamlet', name: 'Hameau-de-Pierre', mood: 'dark', test: (x, z) => Math.hypot(x + 80, z + 112) < 48 },
  { id: 'village', name: 'Brumeval', mood: 'calm', test: (x, z) => x > -62 && x < 62 && z > -80 && z < 50 },
  { id: 'lighthouse', name: 'Pointe-aux-Lunes', mood: 'sea', test: (x, z) => x > 135 && z < 52 },
  { id: 'gorge', name: 'Gorge des Lueurs', mood: 'mystic', test: (x, z) => Math.abs(z - riverZ(x)) < 26 && x > -230 && x < 150 },
  { id: 'grove', name: 'Clairière de Zéphyrin', mood: 'grove', test: (x, z) => Math.hypot(x - 32, z - 168) < 30 },
  { id: 'ruins', name: 'Ruines de Vieille-Garde', mood: 'dark', test: (x, z) => Math.hypot(x + 112, z - 172) < 34 },
  { id: 'forest', name: 'Bois-Lumière', mood: 'grove', test: (x, z) => z > 95 },
  { id: 'circle', name: 'Cercle des Veilleurs', mood: 'mystic', test: (x, z) => Math.hypot(x + 128, z - 10) < 22 },
  { id: 'west', name: 'Landes de l’Ouest', mood: 'calm', test: (x, z) => x < -62 },
  { id: 'hills', name: 'Collines de Brume', mood: 'calm', test: () => true },
];
