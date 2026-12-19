import assert from "node:assert/strict";
import test from "node:test";
import { Euler, Vector3 } from "three";
import { seatView, viewFov } from "../src/app/cinema/lib/camera.ts";
import { screen } from "../src/app/cinema/cinema.config.ts";
import { nextSeatIndex } from "../src/app/cinema/lib/navigation.ts";
import { seats } from "../src/app/cinema/cinema.config.ts";
import movies from "../src/app/cinema/data/now-showing.json" with { type: "json" };
import { isMovie, trailerId } from "../src/app/cinema/data/catalog.ts";
import { mockScreening } from "../src/app/cinema/data/movies.ts";
import { calculateBooking } from "../src/app/cinema/lib/booking.ts";
import { findSeat, getScreeningSeats } from "../src/app/cinema/lib/seats.ts";
import {
  initialSelection,
  selectionReducer,
  type SelectionState,
} from "../src/app/cinema/lib/selection.ts";

const screening = mockScreening(movies[0].id);
const toggle = (state: SelectionState, seatId: string) =>
  selectionReducer(state, { type: "toggle", seatId });
const summary = (state: SelectionState) =>
  calculateBooking(getScreeningSeats(screening, state.selectedSeatIds));

test("the movie catalogue contains ten distinct films with trusted media URLs", () => {
  assert.equal(movies.length, 10);
  assert.equal(new Set(movies.map((movie) => movie.id)).size, 10);
  assert.equal(
    new Set(movies.map((movie) => trailerId(movie.trailer_url))).size,
    10,
  );
  for (const movie of movies) assert.ok(isMovie(movie));
  for (const trailer_url of [
    "javascript:alert(1)",
    "https://example.com/watch?v=abcdefghijk",
    movies[0].trailer_url + "&autoplay=1",
  ]) {
    assert.ok(!isMovie({ ...movies[0], trailer_url }));
  }
  assert.ok(!isMovie({ ...movies[0], poster_url: "data:image/svg+xml,xxx" }));
});

test("the screening references a movie and valid, unique occupied seats", () => {
  assert.equal(initialSelection(screening).screening.movieId, movies[0].id);
  assert.ok(movies.some((movie) => movie.id === screening.movieId));
  assert.ok(screening.occupiedSeatIds.length > 0);
  assert.equal(
    new Set(screening.occupiedSeatIds).size,
    screening.occupiedSeatIds.length,
  );
  for (const id of screening.occupiedSeatIds) assert.ok(findSeat(id));
});

test("map order and world anchors match all 160 rendered seats", () => {
  const map = getScreeningSeats(screening, []);
  assert.equal(map.length, 160);
  assert.equal(new Set(map.map((seat) => seat.id)).size, 160);
  map.forEach(({ id, row, number, x, y, z }, index) => {
    assert.deepEqual({ id, row, number, x, y, z }, seats[index]);
    assert.equal(row, "ABCDEFGHIJ"[Math.floor(index / 16)]);
    assert.equal(number, (index % 16) + 1);
    assert.equal(id, row + number);
    assert.ok(number <= 8 ? x < 0 : x > 0);
  });
  assert.equal(findSeat("A8")?.x, -1.37);
  assert.equal(findSeat("A9")?.x, 1.37);
  assert.equal(findSeat("J16")?.z, 7);
});

test("occupied and unknown seats cannot be toggled or previewed", () => {
  const state = toggle(initialSelection(screening), "E6");
  for (const seatId of [...screening.occupiedSeatIds, "X99"]) {
    assert.equal(toggle(state, seatId), state);
    assert.equal(selectionReducer(state, { type: "preview", seatId }), state);
  }
  assert.equal(
    selectionReducer(state, { type: "preview", seatId: "E7" }),
    state,
  );
  const other = initialSelection(mockScreening(movies[1].id));
  assert.notEqual(other.screening.movieId, state.screening.movieId);
  assert.deepEqual(other.selectedSeatIds, []);
  assert.equal(other.previewSeatId, null);
});

test("preview follows selection order, manual changes, and deselection", () => {
  const first = toggle(initialSelection(screening), "E6");
  const second = toggle(first, "A1");
  const third = toggle(second, "E7");
  assert.deepEqual(first.selectedSeatIds, ["E6"]);
  assert.equal(third.previewSeatId, "E7");
  const manual = selectionReducer(third, { type: "preview", seatId: "E6" });
  assert.equal(manual.previewSeatId, "E6");
  const fallback = toggle(manual, "E6");
  assert.equal(fallback.previewSeatId, "E7");
  const last = toggle(fallback, "A1");
  assert.equal(last.previewSeatId, "E7");
  assert.deepEqual(toggle(last, "E7"), initialSelection(screening));
});

test("only seats 5–12 of E–H are premium", () => {
  const premium = getScreeningSeats(screening, []).filter(
    (seat) => seat.priceCategory === "premium",
  );
  assert.equal(premium.length, 32);
  for (const seat of premium) assert.match(seat.id, /^[E-H]([5-9]|1[0-2])$/);
});

test("mixed tickets, removal and an empty selection use whole VND", () => {
  const selected = toggle(toggle(initialSelection(screening), "A1"), "E6");
  assert.deepEqual(summary(selected), {
    tickets: [
      { seatId: "A1", priceCategory: "standard", price: 90000 },
      { seatId: "E6", priceCategory: "premium", price: 120000 },
    ],
    currency: "VND",
    count: 2,
    total: 210000,
  });
  const remaining = toggle(selected, "A1");
  assert.equal(summary(remaining).total, 120000);
  assert.equal(summary(toggle(remaining, "E6")).total, 0);
});

test("status is screening-specific and occupied seats take precedence over stale selections", () => {
  const map = getScreeningSeats({ ...screening, occupiedSeatIds: ["E6"] }, [
    "E6",
    "E6",
    "E7",
    "E7",
    "X99",
  ]);
  assert.equal(map.find(({ id }) => id === "E6")?.status, "occupied");
  assert.equal(map.find(({ id }) => id === "E7")?.status, "selected");
  assert.equal(map.find(({ id }) => id === "A1")?.status, "available");
  assert.equal(calculateBooking(map).total, 120000);
});
test("keyboard navigation crosses the aisle and preserves the seat number vertically", () => {
  const move = (id: string, key: string) => {
    const index = nextSeatIndex(
      seats.findIndex((seat) => seat.id === id),
      key,
      16,
      seats.length,
    );
    return index === null ? null : seats[index].id;
  };
  assert.equal(move("E8", "ArrowRight"), "E9");
  assert.equal(move("E9", "ArrowLeft"), "E8");
  assert.equal(move("E9", "ArrowDown"), "F9");
  assert.equal(move("E8", "ArrowUp"), "D8");
  assert.equal(move("J10", "Home"), "J1");
  assert.equal(move("A5", "End"), "A16");
  assert.equal(move("A1", "ArrowUp"), "A1");
  assert.equal(move("A16", "ArrowRight"), "A16");
  assert.equal(move("J1", "ArrowLeft"), "J1");
  assert.equal(move("J16", "ArrowDown"), "J16");
  assert.equal(move("E8", "Tab"), null);
  assert.equal(move("E8", "Enter"), null);
});
test("all seat viewpoints use their own tier and aim at the screen center", () => {
  const positions = new Set<string>();
  for (const seat of seats) {
    const { position, yaw, pitch } = seatView(seat);
    positions.add(position.join(","));
    assert.deepEqual(position, [seat.x, seat.y + 1.18, seat.z - 0.09]);
    const direction = new Vector3(0, 0, -1).applyEuler(
      new Euler(pitch, yaw, 0, "YXZ"),
    );
    const distance = (screen.z - position[2]) / direction.z;
    assert.ok(distance > 0);
    const hit = new Vector3(...position).addScaledVector(direction, distance);
    assert.ok(
      hit.distanceTo(new Vector3(0, screen.y, screen.z)) < 1e-8,
      seat.id,
    );
  }
  assert.equal(positions.size, 160);
});

test("opposite corners have different sight lines and use the same lens", () => {
  const left = seatView(seats[0]);
  const right = seatView(seats[15]);
  const rear = seatView(seats[159]);
  assert.equal(left.position[0], -7.95);
  assert.equal(left.position[1], 1.41);
  assert.ok(left.yaw < 0 && right.yaw > 0);
  assert.equal(left.yaw, -right.yaw);
  assert.ok(rear.position[1] > right.position[1] && rear.pitch < right.pitch);
  assert.equal(viewFov(true, 16 / 9), 68);
  assert.ok(viewFov(true, 9 / 16) > 68);
  assert.equal(viewFov(false, 16 / 9), 43);
});
