// Shared test data for all tests. Change it here and every test follows.
import { requireEnv } from "./env";

export const PASSWORD = requireEnv("SAUCE_PASSWORD");

export const USERS = {
  standard: "standard_user",
  lockedOut: "locked_out_user",
  problem: "problem_user",
} as const;