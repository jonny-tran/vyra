import { useRef } from "react";
import { Eye, Ticket, X } from "lucide-react";
import type { calculateBooking } from "../lib/booking";
import { formatPrice } from "../lib/format";

type BookingSummaryProps = {
  booking: ReturnType<typeof calculateBooking>;
  activeId?: string;
  onPreview: (id: string) => void;
  onRemove: (id: string) => void;
};

export function BookingSummary({
  booking,
  onRemove,
  activeId,
  onPreview,
}: BookingSummaryProps) {
  const { tickets, count, total } = booking;
  const heading = useRef<HTMLHeadingElement>(null);
  const removeButtons = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <section aria-labelledby="tickets">
      <div className="p-4 sm:p-5 lg:p-6">
        <h2
          id="tickets"
          ref={heading}
          tabIndex={-1}
          className="flex items-center gap-2.5 text-lg font-semibold tracking-tight"
        >
          <Ticket className="text-flame" size={20} aria-hidden="true" />
          Your seats
        </h2>
        {count === 0 ? (
          <p className="mt-3 text-sm leading-6 text-zinc-400">
            Choose a seat on the map to preview its view and price.
          </p>
        ) : (
          <ul className="mt-3 max-h-52 space-y-1.5 overflow-auto">
            {tickets.map((ticket, index) => {
              const active = ticket.seatId === activeId;
              const details = (
                <>
                  <strong className="min-w-10 rounded-lg bg-white/10 px-2 py-1 text-center">
                    {ticket.seatId}
                  </strong>
                  <span className="text-zinc-300 capitalize">
                    {ticket.priceCategory}
                  </span>
                  {count > 1 && (
                    <Eye
                      size={15}
                      aria-hidden="true"
                      className={
                        active
                          ? "text-flame max-[360px]:hidden"
                          : "text-zinc-400 max-[360px]:hidden"
                      }
                    />
                  )}
                  <span className="ml-auto whitespace-nowrap tabular-nums">
                    {formatPrice(ticket.price)}
                  </span>
                </>
              );
              const row = "flex min-h-12 flex-1 items-center gap-2 pl-2";
              return (
                <li
                  key={ticket.seatId}
                  data-active={active}
                  className="flex items-center rounded-xl border border-transparent bg-white/4 text-sm data-[active=true]:border-flame/40 data-[active=true]:bg-flame/10"
                >
                  {count > 1 ? (
                    <button
                      type="button"
                      className={
                        row +
                        " cursor-pointer rounded-xl hover:bg-white/5 focus-visible:-outline-offset-4"
                      }
                      aria-pressed={active}
                      aria-label={`View from seat ${ticket.seatId}, ${ticket.priceCategory}, ${formatPrice(ticket.price)}`}
                      onClick={() => onPreview(ticket.seatId)}
                    >
                      {details}
                    </button>
                  ) : (
                    <div className={row}>{details}</div>
                  )}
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
              );
            })}
          </ul>
        )}
      </div>
      <div className="mx-4 sm:mx-5 border-t border-dashed border-white/20 py-5 lg:mx-6 lg:py-6">
        <div
          role="status"
          aria-atomic="true"
          className="flex items-center justify-between gap-3"
        >
          <span className="text-sm text-zinc-300">
            Total · {count} {count === 1 ? "ticket" : "tickets"}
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
