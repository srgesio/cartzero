import { test, expect, beforeAll, describe } from "vitest";
import { waitForAllServices } from "../../../../utils";

beforeAll(async () => {
  await waitForAllServices();
});

const baseUrl = process.env.CARTZERO_ADMIN_URL || "http://localhost:3001";

describe("GET /api/v1/status", () => {
  describe("Anonymous user", () => {
    test("Retrieving current status", async () => {
      const response = await fetch(`${baseUrl}/api/v1/status`);

      expect(response.status).toBe(200);

      const responseBody = await response.json();

      const { updatedAt, dependencies } = responseBody;

      expect(updatedAt).toBeDefined();
      const parsedDate = new Date(updatedAt);
      expect(parsedDate.toISOString()).toEqual(updatedAt);

      expect(dependencies).toBeDefined();

      const { database } = dependencies;
      expect(database).toBeDefined();

      const { version, maxConnections, openedConnections } = database;

      expect(version).toBeDefined();
      expect(version).toEqual("19rc2");
      expect(version).toBeTypeOf("string");

      expect(maxConnections).toBeDefined();
      expect(maxConnections).toBeTypeOf("number");
      expect(maxConnections).toEqual(100);

      expect(openedConnections).toBeDefined();
      expect(openedConnections).toBeTypeOf("number");
      expect(openedConnections).toBeLessThanOrEqual(2);
    });
  });
});
