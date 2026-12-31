import { test, expect, beforeAll, describe } from "vitest";
import { validate as uuidValidate } from "uuid";
import {
  waitForAllServices,
  clearDatabase,
  runPendingMigrations,
} from "../../../../../utils";

const baseUrl = process.env.CARTZERO_ADMIN_URL || "http://localhost:3001";

beforeAll(async () => {
  await waitForAllServices();
  await clearDatabase();
  await runPendingMigrations();
});

describe("GET /api/v1/users/[username]", () => {
  describe("Anonymous user", () => {
    test("With exact case username match", async () => {
      const responseCreation = await fetch(`${baseUrl}/api/v1/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: "casematchexact",
          email: "casematchexact@gmail.com",
          password: "12345",
        }),
      });

      expect(responseCreation.status).toBe(201);

      const newUser = await responseCreation.json();

      const response = await fetch(
        `${baseUrl}/api/v1/users/${newUser.username}`,
      );

      expect(response.status).toBe(200);

      const responseBody = await response.json();

      expect(responseBody).toEqual({
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        password: newUser.password,
        createdAt: newUser.createdAt,
        updatedAt: newUser.updatedAt,
      });

      expect(uuidValidate(responseBody.id)).toBeTruthy();
      expect(Date.parse(responseBody.createdAt)).not.toBeNaN();
      expect(Date.parse(responseBody.updatedAt)).not.toBeNaN();
    });
    test("With case username mismatch", async () => {
      const responseCreation = await fetch(`${baseUrl}/api/v1/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: "CaseMismatch",
          email: "casemismatch@gmail.com",
          password: "12345",
        }),
      });

      expect(responseCreation.status).toBe(201);

      const newUser = await responseCreation.json();

      const response = await fetch(
        `${baseUrl}/api/v1/users/${newUser.username.toLowerCase()}`,
      );

      expect(response.status).toBe(200);

      const responseBody = await response.json();

      expect(responseBody).toEqual({
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        password: newUser.password,
        createdAt: newUser.createdAt,
        updatedAt: newUser.updatedAt,
      });

      expect(uuidValidate(responseBody.id)).toBeTruthy();
      expect(Date.parse(responseBody.createdAt)).not.toBeNaN();
      expect(Date.parse(responseBody.updatedAt)).not.toBeNaN();
    });
    test("With nonexistent username", async () => {
      const newUser = {
        username: "nonexistentuser",
      };
      const response = await fetch(
        `${baseUrl}/api/v1/users/${newUser.username.toLowerCase()}`,
      );

      expect(response.status).toBe(404);

      const responseBody = await response.json();

      expect(responseBody).toEqual({
        message: "O username informado não foi encontrado no sistema.",
        action: "Verifique se o username está digitado corretamente.",
        name: "NotFoundError",
        statusCode: 404,
      });
    });
  });
});
