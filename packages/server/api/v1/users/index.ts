import { connection } from "@cartzero/database";
import { usersTable } from "@cartzero/database/schema";
import { eq, sql, SQL } from "drizzle-orm";
import { AnyPgColumn } from "drizzle-orm/pg-core";
import { ValidationError, NotFoundError } from "@cartzero/lib";
import password from "./password";
const { db } = connection;

type UserInputValues = {
  username: string;
  email: string;
  password: string;
};

type User = {
  id: string;
  username: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
};

export async function createUser(userInputValuesUnmodified: UserInputValues) {
  await validateUniqueEmail(userInputValuesUnmodified.email);
  await validateUniqueUsername(userInputValuesUnmodified.username);
  const userInputValues = await convertUserToHashedPassword(
    userInputValuesUnmodified,
  );

  const userCreated = await runInsertUserQuery(userInputValues);

  return userCreated;
}

export async function findUserByUsername(
  usernameInput: UserInputValues["username"],
) {
  async function runSelectUserByUsernameQuery(
    username: UserInputValues["username"],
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

export async function updateUser(
  username: UserInputValues["username"],
  userInputValues: Partial<UserInputValues>,
) {
  const userFound = await findUserByUsername(username);

  if (!userFound) {
    return null;
  }

  if (
    userInputValues.username &&
    username.toLowerCase() !== userInputValues.username?.toLowerCase()
  ) {
    await validateUniqueUsername(userInputValues.username);
  }

  if (userInputValues.email && userInputValues.email !== userFound.email) {
    await validateUniqueEmail(userInputValues.email);
  }

  const userWithNewValues = {
    ...userFound,
    ...userInputValues,
  };

  if (userInputValues.password) {
    userWithNewValues.password = (
      await convertUserToHashedPassword(userWithNewValues)
    ).password;
  }

  async function runUpdateUserQuery(userWithNewValues: User) {
    const usersUpdate = await db
      .update(usersTable)
      .set({
        username: userWithNewValues.username,
        email: userWithNewValues.email,
        password: userWithNewValues.password,
        updatedAt: new Date(),
      })
      .where(eq(usersTable.id, userWithNewValues.id))
      .returning();

    return usersUpdate[0];
  }
  return await runUpdateUserQuery(userWithNewValues);
}

async function runInsertUserQuery(inputValues: UserInputValues) {
  const usersInsert = await db
    .insert(usersTable)
    .values({
      ...inputValues,
    })
    .returning();

  return usersInsert[0];
}
async function validateUniqueUsername(
  usernameInput: UserInputValues["username"],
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
      action: "Utilize outro Username para realizar esta operação.",
    });
  }
}
async function validateUniqueEmail(emailInput: UserInputValues["email"]) {
  const result = await db
    .select({
      email: lower(usersTable.email),
    })
    .from(usersTable)
    .where(eq(lower(usersTable.email), emailInput.toLowerCase()));

  if (result.length > 0) {
    throw new ValidationError({
      message: "Email informado já está sendo utilizado",
      action: "Utilize outro Email para realizar esta operação.",
    });
  }
}

async function convertUserToHashedPassword(
  userCreateInputValuesModified: UserInputValues,
) {
  const userInputValues = userCreateInputValuesModified;
  userInputValues.password = await password.hash(
    userCreateInputValuesModified.password,
  );
  return userInputValues;
}

function lower(value: AnyPgColumn): SQL {
  return sql`lower(${value})`;
}

const users = {
  findUserByUsername,
  createUser,
  updateUser,
};
export default users;
