import { test, expect, beforeAll, describe } from "vitest";
import { validate as uuidValidate } from "uuid";
import {
  waitForAllServices,
  clearDatabase,
  runPendingMigrations,
} from "../../../../utils";

import { users, password } from "@cartzero/server";

const baseUrl = process.env.CARTZERO_ADMIN_URL || "http://localhost:3001";

beforeAll(async () => {
  await waitForAllServices();
  await clearDatabase();
  await runPendingMigrations();
});

describe("POST /api/v1/users", () => {
  describe("Anonymous user", () => {
    test("With unique and valid data", async () => {
      const response = await fetch(`${baseUrl}/api/v1/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: "gesiomoura",
          email: "teste@gmail.com",
          password: "12345",
        }),
      });
      expect(response.status).toBe(201);

      const responseBody = await response.json();

      expect(responseBody).toEqual({
        id: responseBody.id,
        username: "gesiomoura",
        email: "teste@gmail.com",
        password: responseBody.password,
        createdAt: responseBody.createdAt,
        updatedAt: responseBody.updatedAt,
      });

      expect(uuidValidate(responseBody.id)).toBeTruthy();
      expect(Date.parse(responseBody.createdAt)).not.toBeNaN();
      expect(Date.parse(responseBody.updatedAt)).not.toBeNaN();

      const foundUser = await users.findUserByUsername(responseBody.username);

      const isPasswordMatch = await password.compare(
        "12345",
        foundUser.password,
      );
      expect(isPasswordMatch).toBeTruthy();

      const isPasswordMismatch = await password.compare(
        "123456",
        foundUser.password,
      );
      expect(isPasswordMismatch).toBeFalsy();
    });

    test("With duplicated 'email'", async () => {
      const firstResponse = await fetch(`${baseUrl}/api/v1/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: "firstduplicatedemail",
          email: "duplicatedemail@gmail.com",
          password: "12345",
        }),
      });
      expect(firstResponse.status).toBe(201);

      const firstResponseBody = await firstResponse.json();

      expect(firstResponseBody).toEqual({
        id: firstResponseBody.id,
        username: "firstduplicatedemail",
        email: "duplicatedemail@gmail.com",
        password: firstResponseBody.password,
        createdAt: firstResponseBody.createdAt,
        updatedAt: firstResponseBody.updatedAt,
      });

      const secondResponse = await fetch(`${baseUrl}/api/v1/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: "secondduplicatedemail",
          email: "Duplicatedemail@gmail.com",
          password: "12345",
        }),
      });
      expect(secondResponse.status).toBe(400);

      const secondResponseBody = await secondResponse.json();

      expect(secondResponseBody).toEqual({
        message: "Email informado já está sendo utilizado",
        action: "Utilize outro Email para realizar esta operação.",
        name: "ValidationError",
        statusCode: 400,
      });
    });

    test("With duplicated 'username'", async () => {
      const firstResponse = await fetch(`${baseUrl}/api/v1/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: "duplicatedusername",
          email: "firstduplicatedusername@gmail.com",
          password: "12345",
        }),
      });
      expect(firstResponse.status).toBe(201);

      const firstResponseBody = await firstResponse.json();

      expect(firstResponseBody).toEqual({
        id: firstResponseBody.id,
        username: "duplicatedusername",
        email: "firstduplicatedusername@gmail.com",
        password: firstResponseBody.password,
        createdAt: firstResponseBody.createdAt,
        updatedAt: firstResponseBody.updatedAt,
      });

      const secondResponse = await fetch(`${baseUrl}/api/v1/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: "Duplicatedusername",
          email: "secondduplicatedusername@gmail.com",
          password: "12345",
        }),
      });
      expect(secondResponse.status).toBe(400);

      const secondResponseBody = await secondResponse.json();

      expect(secondResponseBody).toEqual({
        message: "Username informado já está sendo utilizado",
        action: "Utilize outro Username para realizar esta operação.",
        name: "ValidationError",
        statusCode: 400,
      });
    });
  });
});
