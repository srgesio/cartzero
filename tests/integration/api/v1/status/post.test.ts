import { test, expect, beforeAll, describe } from "vitest";
import { waitForAllServices } from "../../../../utils";

beforeAll(async () => {
  await waitForAllServices();
});

const baseUrl = process.env.CARTZERO_ADMIN_URL || "http://localhost:3001";

describe("POST /api/v1/status", () => {
  describe("Anonymous user", () => {
    test("Retrieving current status", async () => {
      const response = await fetch(`${baseUrl}/api/v1/status`, {
        method: "POST",
      });

      expect(response.status).toBe(405);

      const responseBody = await response.json();

      expect(responseBody).toEqual({
        name: "MethodNotAllowed",
        message: "Método não permitido para esse recurso.",
        action: "Verifique se método HTTP é válido para esse recurso.",
        statusCode: 405,
      });
    });
  });
});
