import { status, createHandler } from "@cartzero/server";
import { MethodNotAllowedError } from "@cartzero/lib";

export const GET = createHandler(status.getApiStatus);

export const POST = createHandler(async () => {
  const error = new MethodNotAllowedError();
  return Response.json(error, { status: error.statusCode });
});
