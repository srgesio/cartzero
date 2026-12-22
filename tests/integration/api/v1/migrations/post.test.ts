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

describe("POST /api/v1/migrations", () => {
  describe("Anonymous user", () => {
    describe("Running pending migrations", () => {
      test("For the first time", async () => {
        const beforeMigrateResponse = await fetch(
          `${baseUrl}/api/v1/migrations`,
          {
            method: "POST",
          },
        );

        expect(beforeMigrateResponse.status).toBe(201);

        const beforeMigrateResponseBody = await beforeMigrateResponse.json();

        expect(beforeMigrateResponseBody.applied).toBeDefined();

        expect(Array.isArray(beforeMigrateResponseBody.applied)).toBe(true);
        expect(beforeMigrateResponseBody.applied.length).toBeGreaterThan(0);
      });

      test("For the second time", async () => {
        const afterMigrateResponse = await fetch(
          `${baseUrl}/api/v1/migrations`,
          {
            method: "POST",
          },
        );

        expect(afterMigrateResponse.status).toBe(200);

        const afterMigrateResponseBody = await afterMigrateResponse.json();

        expect(afterMigrateResponseBody.applied).toBeDefined();

        expect(Array.isArray(afterMigrateResponseBody.applied)).toBe(true);
        expect(afterMigrateResponseBody.applied.length).toBe(0);
      });
    });
  });
});
