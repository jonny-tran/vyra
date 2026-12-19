// One world unit is one meter. The screen faces +Z and the aisle follows X = 0.
export const room = { width: 20, height: 10, depth: 26 };
export const screen = { width: 14, height: 14 * (1300 / 2400), y: 5, z: -12 };
export const seating = {
  rows: 10,
  columns: 16,
  aisle: 1.8,
  pitch: 0.94,
  rowDepth: 1.4,
  rise: 0.23,
  frontZ: -5.6,
};

export const tiers = Array.from({ length: seating.rows }, (_, row) => ({
  row,
  y: (row + 1) * seating.rise,
  z: seating.frontZ + row * seating.rowDepth,
}));

// Keep the layout independent of the placeholder meshes for future GLB and POV use.
export const seats = tiers.flatMap(({ row, y, z }) =>
  Array.from({ length: seating.columns }, (_, column) => {
    const offset = column + 0.5 - seating.columns / 2;
    const rowLabel = String.fromCharCode(65 + row);
    const number = column + 1;
    return {
      id: rowLabel + number,
      row: rowLabel,
      number,
      x: offset * seating.pitch + (Math.sign(offset) * seating.aisle) / 2,
      y,
      z,
    };
  }),
);

export const overview = {
  position: [0, 5.9, 10.5] as [number, number, number],
  target: [0, 4.3, -5] as [number, number, number],
};
