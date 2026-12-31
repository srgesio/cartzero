import { connection } from "@cartzero/database";
import { usersTable } from "@cartzero/database/schema";
import { eq, sql, SQL } from "drizzle-orm";
import { AnyPgColumn } from "drizzle-orm/pg-core";
import { ValidationError } from "@cartzero/lib";
const { db } = connection;

type UserCreateInputValues = {
  username: string;
  email: string;
  password: string;
};

export async function createUser(userInputValues: UserCreateInputValues) {
  await validateUniqueEmail(userInputValues.email);
  await validateUniqueUsername(userInputValues.username);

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

  function lower(email: AnyPgColumn): SQL {
    return sql`lower(${email})`;
  }

  return userCreated;
}
