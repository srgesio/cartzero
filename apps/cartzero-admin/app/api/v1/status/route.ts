import { getApiStatus } from "@cartzero/server";
import { MethodNotAllowedError } from "@cartzero/lib";

export async function GET() {
  return await getApiStatus();
}

export async function POST() {
  const error = new MethodNotAllowedError();
  return Response.json(error, { status: error.statusCode });
}
