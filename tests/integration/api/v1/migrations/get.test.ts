import { test, expect, beforeAll, describe } from "vitest";
import { connection } from "@cartzero/database";
import { waitForAllServices } from "../../../../utils";

const { db } = connection;

const baseUrl = process.env.CARTZERO_ADMIN_URL || "http://localhost:3001";

beforeAll(async () => {
  await waitForAllServices();
  await db.execute(`
    drop schema public cascade;
    create schema public;
    drop schema if exists drizzle cascade;
    create schema drizzle;
    `);
});
describe("GET /api/v1/migrations", () => {
  describe("Anonymous user", () => {
    test("Retrieving pending migrations", async () => {
      const response = await fetch(`${baseUrl}/api/v1/migrations`);

      expect(response.status).toBe(200);

      const responseBody = await response.json();

      expect(Array.isArray(responseBody)).toBe(true);

      expect(responseBody.length).toBeGreaterThan(0);
    });
  });
});
