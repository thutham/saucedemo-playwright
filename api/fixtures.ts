import { test as base, expect } from "@playwright/test";
import { BookingApi } from "./BookingApi";
import { BOOKING } from "../test-data/bookings";
import { RB_USERNAME, RB_PASSWORD } from "../test-data/booker";

type ApiFixtures = {
  bookingApi: BookingApi;
  token: string;
  bookingId: number;
};

export const test = base.extend<ApiFixtures>({
  bookingApi: async ({ request }, use) => {
    await use(new BookingApi(request));
  },
  token: async ({ bookingApi }, use) => {
    await use(await bookingApi.getToken(RB_USERNAME, RB_PASSWORD));
  },
  bookingId: async ({ bookingApi, token }, use) => {
    // 1. Setup: create a booking, check status 200, read bookingid from the body
    const response = await bookingApi.create(BOOKING);
    expect(response.status()).toBe(200); // fail early if setup breaks
    const body = await response.json();
    const bookingId = body.bookingid;
    // 2. await use(id);
    await use(bookingId);
    // 3. Teardown: delete the booking with the token
    await bookingApi.remove(bookingId, token);
  },
});

export { expect };
