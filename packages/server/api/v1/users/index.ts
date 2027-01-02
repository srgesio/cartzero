import { connection } from "@cartzero/database";
import { usersTable } from "@cartzero/database/schema";
import { eq, sql, SQL } from "drizzle-orm";
import { AnyPgColumn } from "drizzle-orm/pg-core";
import { ValidationError, NotFoundError } from "@cartzero/lib";
import password from "./password";
const { db } = connection;

type UserCreateInputValues = {
  username: string;
  email: string;
  password: string;
};

export async function createUser(
  userInputValuesUnmodified: UserCreateInputValues,
) {
  await validateUniqueEmail(userInputValuesUnmodified.email);
  await validateUniqueUsername(userInputValuesUnmodified.username);
  const userInputValues = await convertUserToHashedPassword(
    userInputValuesUnmodified,
  );

  const userCreated = await runInsertUserQuery(userInputValues);

  async function runInsertUserQuery(inputValues: UserCreateInputValues) {
    const usersInsert = await db
      .insert(usersTable)
      .values({
        ...inputValues,
      })
      .returning();

    return usersInsert[0];
  }
  async function validateUniqueEmail(
    emailInput: UserCreateInputValues["email"],
  ) {
    const result = await db
      .select({
        email: lower(usersTable.email),
      })
      .from(usersTable)
      .where(eq(lower(usersTable.email), emailInput.toLowerCase()));

    if (result.length > 0) {
      throw new ValidationError({
        message: "Email informado já está sendo utilizado",
        action: "Utilize outro Email para realizar o cadastro",
      });
    }
  }
  async function validateUniqueUsername(
    usernameInput: UserCreateInputValues["username"],
  ) {
    const result = await db
      .select({
        username: lower(usersTable.username),
      })
      .from(usersTable)
      .where(eq(lower(usersTable.username), usernameInput.toLowerCase()));

    if (result.length > 0) {
      throw new ValidationError({
        message: "Username informado já está sendo utilizado",
        action: "Utilize outro Username para realizar o cadastro",
      });
    }
  }
  async function convertUserToHashedPassword(
    userCreateInputValuesUnmodified: UserCreateInputValues,
  ) {
    const userInputValues = userCreateInputValuesUnmodified;
    userInputValues.password = await password.hash(
      userCreateInputValuesUnmodified.password,
    );
    return userInputValues;
  }

  return userCreated;
}

export async function findUserByUsername(
  usernameInput: UserCreateInputValues["username"],
) {
  async function runSelectUserByUsernameQuery(
    username: UserCreateInputValues["username"],
  ) {
    const result = await db
      .select()
      .from(usersTable)
      .where(eq(lower(usersTable.username), username.toLowerCase()))
      .limit(1);

    if (result.length === 0) {
      throw new NotFoundError({
        message: "O username informado não foi encontrado no sistema.",
        action: "Verifique se o username está digitado corretamente.",
      });
    }
    return result[0];
  }
  return await runSelectUserByUsernameQuery(usernameInput);
}

function lower(value: AnyPgColumn): SQL {
  return sql`lower(${value})`;
}

const users = {
  findUserByUsername,
  createUser,
};
export default users;
