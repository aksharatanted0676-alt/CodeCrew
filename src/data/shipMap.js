export const SHIP_ROOMS = [
  { id: 'cafeteria', name: 'CAFETERIA', x: 370, y: 50, w: 180, h: 140, color: '#f9c22e', levels: [0, 1, 2, 3, 4] },
  { id: 'weapons', name: 'WEAPONS', x: 620, y: 40, w: 140, h: 100, color: '#c51111', levels: [5, 6, 7, 8, 9] },
  { id: 'o2', name: 'O2', x: 580, y: 160, w: 100, h: 80, color: '#38fedc', levels: [10, 11, 12, 13, 14] },
  { id: 'nav', name: 'NAVIGATION', x: 740, y: 220, w: 100, h: 140, color: '#00b4d8', levels: [15, 16, 17, 18, 19] },
  { id: 'shields', name: 'SHIELDS', x: 640, y: 380, w: 140, h: 120, color: '#c51111', levels: [20, 21, 22, 23, 24] },
  { id: 'comms', name: 'COMMS', x: 540, y: 480, w: 120, h: 70, color: '#38fedc', levels: [25, 26, 27, 28, 29] },
  { id: 'storage', name: 'STORAGE', x: 360, y: 390, w: 160, h: 100, color: '#c51111', levels: [30, 31, 32, 33, 34] },
  { id: 'admin', name: 'ADMIN', x: 560, y: 270, w: 120, h: 80, color: '#00b4d8', levels: [35, 36, 37, 38, 39] },
  { id: 'electrical', name: 'ELECTRICAL', x: 130, y: 340, w: 130, h: 80, color: '#f9c22e', levels: [40, 41, 42, 43, 44] },
  { id: 'reactor', name: 'REACTOR', x: 20, y: 200, w: 140, h: 120, color: '#c51111', levels: [45, 46, 47, 48, 49] },
];

export const CORRIDORS = [
  ['cafeteria', 'weapons'], ['weapons', 'nav'], ['cafeteria', 'o2'],
  ['cafeteria', 'shields'], ['nav', 'shields'], ['shields', 'comms'],
  ['comms', 'storage'], ['storage', 'admin'], ['admin', 'shields'],
  ['storage', 'electrical'], ['electrical', 'reactor'], ['o2', 'reactor'],
];

export const SHIP_BASE_W = 860;
export const SHIP_BASE_H = 580;
