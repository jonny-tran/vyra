// The aisle is a visual gap between columns, never a focus target.
export function nextSeatIndex(
  index: number,
  key: string,
  columns: number,
  count: number,
) {
  const start = index - (index % columns);
  const end = start + columns - 1;
  switch (key) {
    case "ArrowLeft":
      return Math.max(start, index - 1);
    case "ArrowRight":
      return Math.min(end, index + 1);
    case "ArrowUp":
      return index >= columns ? index - columns : index;
    case "ArrowDown":
      return index + columns < count ? index + columns : index;
    case "Home":
      return start;
    case "End":
      return end;
    default:
      return null;
  }
}
