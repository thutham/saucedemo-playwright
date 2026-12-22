import { test, expect } from "./fixtures";
import { BOOKING } from "../test-data/bookings";
import { RB_USERNAME, RB_PASSWORD } from "../test-data/booker";

test("should return a token for valid credentials", async ({ bookingApi }) => {
  const response = await bookingApi.auth(RB_USERNAME, RB_PASSWORD);

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(typeof body.token).toBe("string");
  expect(body.token.length).toBeGreaterThan(0);
});

test(
  "should return 401 for a wrong password",
  {
    annotation: {
      type: "issue",
      description: "BUG-004: POST /auth with wrong password returns 200",
    },
  },
  async ({ bookingApi }) => {
    test.fail(); // Known bug BUG-004. Remove this line when the bug is fixed.
    const response = await bookingApi.auth(RB_USERNAME, "wrong_password");

    expect(response.status()).toBe(401);
    const body = await response.json();
    expect(body.token).toBeUndefined();
  },
);

test("should create a booking", async ({ bookingApi, token }) => {
  const response = await bookingApi.create(BOOKING);

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.bookingid).toBeGreaterThan(0);
  expect(body.booking).toEqual(BOOKING);

  // This test creates its own booking, so it cleans up itself
  await bookingApi.remove(body.bookingid, token);
});

test("should get a booking", async ({ bookingApi, bookingId }) => {
  const response = await bookingApi.get(bookingId);

  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual(BOOKING);
});

test("should return 404 for a non-existent booking", async ({ bookingApi }) => {
  const response = await bookingApi.get(999999999);
  expect(response.status()).toBe(404);
});

test("should update a booking with a token", async ({ bookingApi, bookingId, token }) => {
  const updated = { ...BOOKING, firstname: "Thu" };
  const response = await bookingApi.update(bookingId, updated, token);

  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual(updated);
});

test("should return 403 when updating without a token", async ({ bookingApi, bookingId }) => {
  const updated = { ...BOOKING, firstname: "Test" };
  const response = await bookingApi.update(bookingId, updated); // no token

  expect(response.status()).toBe(403);
});

test("should delete a booking with a token", async ({ bookingApi, bookingId, token }) => {
  const response = await bookingApi.remove(bookingId, token);
  expect(response.status()).toBe(201);

  const getResponse = await bookingApi.get(bookingId);
  expect(getResponse.status()).toBe(404);
});