import { test, expect, beforeAll } from "vitest";
import { connection } from "@cartzero/database";

const { db } = connection;

const baseUrl = process.env.CARTZERO_ADMIN_URL || "http://localhost:3001";

async function cleanDatabase() {
  await db.execute(`
    drop schema public cascade;
    create schema public;
    drop schema if exists drizzle cascade;
    create schema drizzle;
    `);
}

beforeAll(async () => {
  await cleanDatabase();
});

test("Get to api/v1/migrations should return 200", async () => {
  const response = await fetch(`${baseUrl}/api/v1/migrations`);

  expect(response.status).toBe(200);

  const responseBody = await response.json();

  expect(Array.isArray(responseBody)).toBe(true);

  expect(responseBody.length).toBeGreaterThan(0);
  console.log("body==>", responseBody);
});
