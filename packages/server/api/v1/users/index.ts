import { connection } from "@cartzero/database";
import { usersTable } from "@cartzero/database/schema";
// import { eq } from "drizzle-orm";
const { db } = connection;

type UserCreateInputValues = {
  username: string;
  email: string;
  password: string;
};

export async function createUser(userInputValues: UserCreateInputValues) {
  const usersInsert = await db
    .insert(usersTable)
    .values({
      ...userInputValues,
    })
    .returning();

  return usersInsert[0];
}
