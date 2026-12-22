import dotenv from "dotenv";
dotenv.config();

// Function to check missing or required key
function checkRequiredKey(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing env for ${key}`);
  }
  return value;
}

export const env = {
  port: Number(process.env.PORT ?? 3001),
  db: {
    host: checkRequiredKey("DB_HOST"),
    port: Number(checkRequiredKey("DB_PORT")),
    user: checkRequiredKey("DB_USER"),
    password: checkRequiredKey("DB_PASSWORD"),
    name: checkRequiredKey("DB_NAME"),
  },
} as const;
