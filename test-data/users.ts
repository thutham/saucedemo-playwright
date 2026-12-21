// Shared test data for all tests. Change it here and every test follows.

function requireEnv(name: string): string {
  // 1. Read the variable, e.g. process.env["SAUCE_PASSWORD"]
  const value = process.env[name];

  // 2. Missing or empty → stop right away with a clear message
  if (!value) {
    throw new Error(
      `Missing environment variable ${name}. Copy .env.example to .env and fill it in.`,
    );
  }

  // 3. Found → give it back
  return value;
}

export const PASSWORD = requireEnv("SAUCE_PASSWORD");

export const USERS = {
  standard: "standard_user",
  lockedOut: "locked_out_user",
  problem: "problem_user",
} as const;
