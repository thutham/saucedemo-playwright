import { expect, type APIRequestContext } from "@playwright/test";
import { BOOKING } from "../test-data/bookings";
import { RB_USERNAME, RB_PASSWORD } from "../test-data/booker";

// Create a new booking and return its id
export async function createBooking(request: APIRequestContext): Promise<number> {
  const response = await request.post("/booking", { data: BOOKING });
  expect(response.status()).toBe(200); // fail early if setup breaks
  const body = await response.json();
  return body.bookingid;
}

// Log in as admin and return the token
export async function getToken(request: APIRequestContext): Promise<string> {
  // TODO: POST /auth with RB_USERNAME / RB_PASSWORD, return body.token
   const response = await request.post("/auth", {
    data: { username: RB_USERNAME, password: RB_PASSWORD },
  });

  expect(response.status()).toBe(200);
  const body = await response.json();
  return body.token;
}