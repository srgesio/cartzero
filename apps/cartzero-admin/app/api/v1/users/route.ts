import { createHandler, users } from "@cartzero/server";

export const POST = createHandler(async (request) => {
  const userInputValues = await request.json();
  const result = await users.createUser({
    email: userInputValues.email,
    username: userInputValues.username,
    password: userInputValues.password,
  });

  return Response.json(result, { status: 201 });
});
