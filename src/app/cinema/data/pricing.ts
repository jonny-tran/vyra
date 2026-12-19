// Whole đồng. Prices and the premium block are local prototype settings.
export const pricing = {
  currency: "VND",
  prices: { standard: 90_000, premium: 120_000 },
  premium: { rows: ["E", "F", "G", "H"], firstSeat: 5, lastSeat: 12 },
};

export type PriceCategory = keyof typeof pricing.prices;
