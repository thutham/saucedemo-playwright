import { test, expect } from "@playwright/test";
import { BOOKING } from "../test-data/bookings";
import { RB_USERNAME, RB_PASSWORD } from "../test-data/booker";
import { createBooking, getToken } from "./helper";

test("should return a token for valid credentials", async ({ request }) => {
  const response = await request.post("/auth", {
    data: { username: RB_USERNAME, password: RB_PASSWORD },
  });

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
  async ({ request }) => {
    test.fail(); // Known bug BUG-004. Remove this line when the bug is fixed.
    const response = await request.post("/auth", {
      data: { username: RB_USERNAME, password: "wrong_password" },
    });

    expect(response.status()).toBe(401);
    const body = await response.json();
    expect(body.token).toBeUndefined();
  },
);
test("should create a booking", async ({ request }) => {
  const response = await request.post("/booking", { data: BOOKING });

  expect(response.status()).toBe(200); // check status code
  const body = await response.json(); // read JSON body (needs await!)
  expect(body.bookingid).toBeGreaterThan(0);
  expect(body.booking).toEqual(BOOKING);
});
test("should get a booking", async ({ request }) => {
  const bookingId = await createBooking(request);
  const getResponse = await request.get(`/booking/${bookingId}`);

  expect(getResponse.status()).toBe(200);
  const getBookingBody = await getResponse.json();
  expect(getBookingBody).toEqual(BOOKING);
});
test("should return 404 for a non-existent booking", async ({ request }) => {
  const getResponse = await request.get(`/booking/999999999`);
  expect(getResponse.status()).toBe(404);
});
test("should update a booking with a token", async ({ request }) => {
  const bookingId = await createBooking(request);
  const token = await getToken(request);
  const updated = { ...BOOKING, firstname: "Thu" };

  const response = await request.put(`/booking/${bookingId}`, {
    data: updated,
    headers: { Cookie: `token=${token}` },
  });

  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual(updated);
});
test("should return 403 when updating without a token", async ({ request }) => {
  const bookingId = await createBooking(request);
  const updated = { ...BOOKING, firstname: "Test" };

  const response = await request.put(`/booking/${bookingId}`, {
    data: updated,
  });

  expect(response.status()).toBe(403);
});
test("should delete a booking with a token", async ({ request }) => {
  const bookingId = await createBooking(request);
  const token = await getToken(request);
  const response = await request.delete(`/booking/${bookingId}`, {
    headers: { Cookie: `token=${token}` },
  });

  expect(response.status()).toBe(201);

  const getResponse = await request.get(`/booking/${bookingId}`);
  expect(getResponse.status()).toBe(404);
});
