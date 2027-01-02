import { test, expect, beforeAll, describe } from "vitest";
import { validate as uuidValidate } from "uuid";
import {
  waitForAllServices,
  clearDatabase,
  runPendingMigrations,
} from "../../../../../utils";
import { users, password } from "@cartzero/server";

const baseUrl = process.env.CARTZERO_ADMIN_URL || "http://localhost:3001";

beforeAll(async () => {
  await waitForAllServices();
  await clearDatabase();
  await runPendingMigrations();
});

describe("PATCH /api/v1/users/[username]", () => {
  describe("Anonymous user", () => {
    test("With nonexistent username", async () => {
      const newUser = {
        username: "nonexistentuser",
      };
      const response = await fetch(
        `${baseUrl}/api/v1/users/${newUser.username.toLowerCase()}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: "gesiomoura",
            email: "teste@gmail.com",
            password: "12345",
          }),
        },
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
    test("Trying to set existent 'username'", async () => {
      const firstCreationResponse = await fetch(`${baseUrl}/api/v1/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: "user1",
          email: "user1@gmail.com",
          password: "12345",
        }),
      });
      expect(firstCreationResponse.status).toBe(201);

      const firstCreationResponseBody = await firstCreationResponse.json();

      const secondCreationResponse = await fetch(`${baseUrl}/api/v1/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: "user2",
          email: "user2@gmail.com",
          password: "12345",
        }),
      });
      expect(secondCreationResponse.status).toBe(201);

      const secondCreationResponseBody = await secondCreationResponse.json();

      const response = await fetch(
        `${baseUrl}/api/v1/users/${secondCreationResponseBody.username}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: firstCreationResponseBody.username,
          }),
        },
      );

      expect(response.status).toBe(400);

      const responseBody = await response.json();

      expect(responseBody).toEqual({
        message: "Username informado já está sendo utilizado",
        action: "Utilize outro Username para realizar esta operação.",
        name: "ValidationError",
        statusCode: 400,
      });
    });
    test("Trying to set existent 'email'", async () => {
      const firstCreationResponse = await fetch(`${baseUrl}/api/v1/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: "first",
          email: "firstcreated@gmail.com",
          password: "12345",
        }),
      });
      expect(firstCreationResponse.status).toBe(201);

      const firstCreationResponseBody = await firstCreationResponse.json();

      const secondCreationResponse = await fetch(`${baseUrl}/api/v1/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: "second",
          email: "secondcreated@gmail.com",
          password: "12345",
        }),
      });
      expect(secondCreationResponse.status).toBe(201);

      const secondCreationResponseBody = await secondCreationResponse.json();

      const response = await fetch(
        `${baseUrl}/api/v1/users/${secondCreationResponseBody.username}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: firstCreationResponseBody.email,
          }),
        },
      );

      expect(response.status).toBe(400);

      const responseBody = await response.json();

      expect(responseBody).toEqual({
        message: "Email informado já está sendo utilizado",
        action: "Utilize outro Email para realizar esta operação.",
        name: "ValidationError",
        statusCode: 400,
      });
    });
    test("Trying to set a unique 'username'", async () => {
      const firstCreationResponse = await fetch(`${baseUrl}/api/v1/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: "firstunique",
          email: "firstunique@gmail.com",
          password: "12345",
        }),
      });
      expect(firstCreationResponse.status).toBe(201);

      const secondCreationResponse = await fetch(`${baseUrl}/api/v1/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: "secondunique",
          email: "secondunique@gmail.com",
          password: "12345",
        }),
      });
      expect(secondCreationResponse.status).toBe(201);

      const secondCreationResponseBody = await secondCreationResponse.json();

      const response = await fetch(
        `${baseUrl}/api/v1/users/${secondCreationResponseBody.username}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: "updateduniqueuser",
          }),
        },
      );

      expect(response.status).toBe(200);

      const responseBody = await response.json();

      expect(responseBody).toEqual({
        id: secondCreationResponseBody.id,
        username: "updateduniqueuser",
        email: secondCreationResponseBody.email,
        password: secondCreationResponseBody.password,
        createdAt: secondCreationResponseBody.createdAt,
        updatedAt: responseBody.updatedAt,
      });

      expect(uuidValidate(responseBody.id)).toBeTruthy();
      expect(Date.parse(responseBody.createdAt)).not.toBeNaN();
      expect(Date.parse(responseBody.updatedAt)).not.toBeNaN();
      expect(
        Date.parse(responseBody.updatedAt) > Date.parse(responseBody.createdAt),
      ).toBeTruthy();
    });
    test("Trying to set a unique 'email'", async () => {
      const firstCreationResponse = await fetch(`${baseUrl}/api/v1/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: "firstuniqueemail",
          email: "firstuniqueemail@gmail.com",
          password: "12345",
        }),
      });
      expect(firstCreationResponse.status).toBe(201);

      const secondCreationResponse = await fetch(`${baseUrl}/api/v1/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: "seconduniqueemail",
          email: "seconduniqueemail@gmail.com",
          password: "12345",
        }),
      });
      expect(secondCreationResponse.status).toBe(201);

      const secondCreationResponseBody = await secondCreationResponse.json();

      const response = await fetch(
        `${baseUrl}/api/v1/users/${secondCreationResponseBody.username}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: "updateduniqueemail@gmail.com",
          }),
        },
      );

      expect(response.status).toBe(200);

      const responseBody = await response.json();

      expect(responseBody).toEqual({
        id: secondCreationResponseBody.id,
        username: secondCreationResponseBody.username,
        email: "updateduniqueemail@gmail.com",
        password: secondCreationResponseBody.password,
        createdAt: secondCreationResponseBody.createdAt,
        updatedAt: responseBody.updatedAt,
      });

      expect(uuidValidate(responseBody.id)).toBeTruthy();
      expect(Date.parse(responseBody.createdAt)).not.toBeNaN();
      expect(Date.parse(responseBody.updatedAt)).not.toBeNaN();
      expect(
        Date.parse(responseBody.updatedAt) > Date.parse(responseBody.createdAt),
      ).toBeTruthy();
    });
    test("Trying to set a new password", async () => {
      const firstCreationResponse = await fetch(`${baseUrl}/api/v1/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: "firstnewpassword",
          email: "firstnewpassword@gmail.com",
          password: "12345",
        }),
      });
      expect(firstCreationResponse.status).toBe(201);

      const secondCreationResponse = await fetch(`${baseUrl}/api/v1/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: "secondnewpassword",
          email: "secondnewpassword@gmail.com",
          password: "12345",
        }),
      });
      expect(secondCreationResponse.status).toBe(201);

      const secondCreationResponseBody = await secondCreationResponse.json();

      const response = await fetch(
        `${baseUrl}/api/v1/users/${secondCreationResponseBody.username}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            password: "newpassword",
          }),
        },
      );

      expect(response.status).toBe(200);

      const responseBody = await response.json();

      expect(responseBody).toEqual({
        id: secondCreationResponseBody.id,
        username: secondCreationResponseBody.username,
        email: secondCreationResponseBody.email,
        password: responseBody.password,
        createdAt: secondCreationResponseBody.createdAt,
        updatedAt: responseBody.updatedAt,
      });

      expect(uuidValidate(responseBody.id)).toBeTruthy();
      expect(Date.parse(responseBody.createdAt)).not.toBeNaN();
      expect(Date.parse(responseBody.updatedAt)).not.toBeNaN();
      expect(
        Date.parse(responseBody.updatedAt) > Date.parse(responseBody.createdAt),
      ).toBeTruthy();

      const foundUser = await users.findUserByUsername(responseBody.username);

      const isPasswordMatch = await password.compare(
        "newpassword",
        foundUser.password,
      );
      expect(isPasswordMatch).toBeTruthy();

      const isPasswordMismatch = await password.compare(
        secondCreationResponseBody.password,
        foundUser.password,
      );
      expect(isPasswordMismatch).toBeFalsy();
    });
  });
});
