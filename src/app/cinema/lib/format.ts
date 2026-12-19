import { pricing } from "../data/pricing";

const currency = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: pricing.currency,
});

export function formatPrice(amount: number) {
  return currency.format(amount);
}
