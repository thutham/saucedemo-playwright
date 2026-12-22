export interface Booking {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: { checkin: string; checkout: string };
  additionalneeds?: string; // optional: API accepts a booking without it
}

export const BOOKING = {
  firstname: "Kate",
  lastname: "Nguyen",
  totalprice: 150,
  depositpaid: true,
  bookingdates: { checkin: "2027-01-10", checkout: "2027-01-12" },
  additionalneeds: "Breakfast",
};