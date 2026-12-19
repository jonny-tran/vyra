import { useRef } from "react";
import { Ticket, X } from "lucide-react";
import type { calculateBooking } from "../lib/booking";
import { formatPrice } from "../lib/format";

type BookingSummaryProps = {
  booking: ReturnType<typeof calculateBooking>;
  onRemove: (id: string) => void;
};

export function BookingSummary({ booking, onRemove }: BookingSummaryProps) {
  const { tickets, count, total } = booking;
  const heading = useRef<HTMLHeadingElement>(null);
  const removeButtons = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <section
      aria-labelledby="tickets"
      className="self-start rounded-2xl border border-white/10 bg-[#131419] lg:col-start-2 lg:rounded-t-none"
    >
      <div className="p-5 lg:p-6">
        <h2
          id="tickets"
          ref={heading}
          tabIndex={-1}
          className="scroll-mt-6 flex items-center gap-2 text-lg font-medium"
        >
          <Ticket className="text-flame" size={20} aria-hidden="true" />
          Your seats
          <span className="ml-auto rounded-full bg-white/10 px-2.5 py-1 text-xs">
            {count}
          </span>
        </h2>
        {count === 0 ? (
          <p className="mt-4 text-sm leading-6 text-zinc-400">
            Select seats on the map to see ticket prices here.
          </p>
        ) : (
          <ul className="mt-3 max-h-52 overflow-auto">
            {tickets.map((ticket, index) => (
              <li
                key={ticket.seatId}
                className="flex items-center gap-2 text-sm sm:gap-3"
              >
                <strong className="min-w-10 rounded-md bg-flame/15 px-2 py-1 text-center text-orange-200">
                  {ticket.seatId}
                </strong>
                <span className="text-zinc-300 capitalize">
                  {ticket.priceCategory}
                </span>
                <span className="ml-auto whitespace-nowrap tabular-nums">
                  {formatPrice(ticket.price)}
                </span>
                <button
                  type="button"
                  className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-md text-zinc-400 hover:text-flame focus-visible:-outline-offset-4"
                  aria-label={`Remove seat ${ticket.seatId}`}
                  ref={(node) => {
                    removeButtons.current[index] = node;
                  }}
                  onClick={() => {
                    // Move focus before removing the current button from the DOM.
                    const targets = removeButtons.current;
                    (
                      targets[index + 1] ??
                      targets[index - 1] ??
                      heading.current
                    )?.focus({ preventScroll: true });
                    onRemove(ticket.seatId);
                  }}
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="mx-5 border-t border-dashed border-white/20 py-5 lg:mx-6 lg:py-6">
        <div
          role="status"
          aria-atomic="true"
          className="flex items-center justify-between gap-3"
        >
          <span className="text-sm text-zinc-300">
            {count} {count === 1 ? "ticket" : "tickets"} · Total
          </span>
          <strong className="text-2xl font-semibold tracking-tight text-flame tabular-nums">
            {formatPrice(total)}
          </strong>
        </div>
        <p className="mt-2 text-xs text-zinc-400">
          Simulated prices only. No seats are reserved.
        </p>
      </div>
    </section>
  );
}
