import { createHandler, findUserByUsername } from "@cartzero/server";

export const GET = createHandler(
  async (request, { params }: RouteContext<"/api/v1/users/[username]">) => {
    const { username } = await params;
    const user = await findUserByUsername(username);
    return Response.json(user, { status: 200 });
  },
);
