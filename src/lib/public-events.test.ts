import assert from "node:assert/strict";
import test from "node:test";
import type { EventRow } from "./db";
import { buildPublicEventLists } from "./public-events";

function event(status: string, date: string): EventRow {
  return {
    id: 1, slug: "status-regression", title: "Status regression gathering",
    date, time: null, location: "San Francisco", attendees: 0, status,
    organizer: "SFPLAYGROUND", luma_url: null, cover_image: null,
    description: "", images: [], event_order: null,
    created_at: new Date(), updated_at: new Date(),
  };
}

test("an empty upcoming list stays empty instead of restoring old seed events", () => {
  assert.deepEqual(buildPublicEventLists([]).upcoming, []);
  const lists = buildPublicEventLists([event("past", "October 8, 2026")]);
  assert.deepEqual(lists.upcoming, []);
  assert.ok(lists.previous.some((item) => item.slug === "status-regression"));
});

test("past, expired and undated events cannot appear as upcoming", () => {
  const now = new Date("2026-11-30T20:00:00Z");
  for (const [status, date] of [
    ["past", "October 8, 2099"],
    ["upcoming", "January 1, 2000"],
    ["upcoming", "Date to be announced"],
  ]) {
    assert.equal(buildPublicEventLists([event(status, date)], now).upcoming.length, 0);
  }
  assert.equal(buildPublicEventLists([event("upcoming", "December 5, 2026")], now).upcoming.length, 1);
});
