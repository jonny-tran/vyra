import { Check, X } from "lucide-react";
import { pricing } from "../data/pricing";
import { formatPrice } from "../lib/format";
import styles from "./SeatMap.module.css";

export function SeatLegend() {
  return (
    <ul
      aria-label="Seat legend"
      className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-3 border-t border-white/10 pt-5 text-xs text-zinc-300 sm:text-sm"
    >
      {(["standard", "premium"] as const).map((category) => (
        <li key={category} className="flex items-center gap-2">
          <span
            className={styles.chair}
            data-kind={category}
            aria-hidden="true"
          />
          <span className="sr-only">Available</span>
          <span className="capitalize">{category}</span>
          {formatPrice(pricing.prices[category])}
        </li>
      ))}
      <li className="flex items-center gap-2">
        <span className={styles.chair} data-kind="selected">
          <Check size={13} strokeWidth={3} aria-hidden="true" />
        </span>
        Selected
      </li>
      <li className="flex items-center gap-2">
        <span className={styles.chair} data-kind="occupied">
          <X size={12} aria-hidden="true" />
        </span>
        Occupied
      </li>
    </ul>
  );
}
