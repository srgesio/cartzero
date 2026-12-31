import { test, expect, beforeAll, describe } from "vitest";
import { waitForAllServices, clearDatabase } from "../../../../utils";

const baseUrl = process.env.CARTZERO_ADMIN_URL || "http://localhost:3001";

beforeAll(async () => {
  await waitForAllServices();
  await clearDatabase();
});

describe("POST /api/v1/users", () => {
  describe("Anonymous user", () => {
    test("With unique and valid data", async () => {
      const response = await fetch(`${baseUrl}/api/v1/users`, {
        method: "POST",
      });

      expect(response.status).toBe(201);
    });
  });
});
