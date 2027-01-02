import { createHandler, users } from "@cartzero/server";

export const GET = createHandler(
  async (request, { params }: RouteContext<"/api/v1/users/[username]">) => {
    const { username } = await params;
    const user = await users.findUserByUsername(username);
    return Response.json(user, { status: 200 });
  },
);

export const PATCH = createHandler(
  async (request, { params }: RouteContext<"/api/v1/users/[username]">) => {
    const { username } = await params;
    const userInputValues = await request.json();

    const updatedUser = await users.updateUser(username, userInputValues);

    return Response.json(updatedUser, { status: 200 });
  },
);
