import { getApiStatus, createHandler } from "@cartzero/server";
import { MethodNotAllowedError } from "@cartzero/lib";

export const GET = createHandler(getApiStatus);

export const POST = createHandler(async () => {
  const error = new MethodNotAllowedError();
  return Response.json(error, { status: error.statusCode });
});
