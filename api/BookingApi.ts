import type { APIRequestContext, APIResponse } from "@playwright/test";
import type { Booking } from "../test-data/bookings";

export class BookingApi {
  constructor(private readonly request: APIRequestContext) {}

  async auth(username: string, password: string): Promise<APIResponse> {
    return await this.request.post("/auth", {
      data: { username, password },
    });
  }
  async getToken(username: string, password: string): Promise<string> {
    const response = await this.auth(username, password);
    const body = await response.json();
    return body.token;
  }
  async create(booking: Booking): Promise<APIResponse> {
    return await this.request.post("/booking", { data: booking });
  }
  async get(id: number): Promise<APIResponse> {
    return await this.request.get(`/booking/${id}`);
  }
  async update(
    id: number,
    booking: Booking,
    token?: string,
  ): Promise<APIResponse> {
    return await this.request.put(`/booking/${id}`, {
      data: booking,
      headers: token ? { Cookie: `token=${token}` } : {},
    });
  }
  async remove(id: number, token?: string): Promise<APIResponse> {
    return await this.request.delete(`/booking/${id}`, {
      headers: token ? { Cookie: `token=${token}` }:{}
    });
  }
}
