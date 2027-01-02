import {
  InternalServerError,
  ValidationError,
  NotFoundError,
} from "@cartzero/lib";

export const handleGenericError = (error: unknown): Response => {
  const statusCode =
    typeof error === "object" &&
    error !== null &&
    "statusCode" in error &&
    typeof error.statusCode === "number"
      ? error.statusCode
      : undefined;

  if (error instanceof ValidationError || error instanceof NotFoundError) {
    return Response.json(error, { status: error.statusCode });
  }

  const errorObject = new InternalServerError({
    cause: error,
    statusCode,
  });
  console.error(errorObject);
  return Response.json(errorObject, { status: errorObject.statusCode });
};

const handleError = {
  handleGenericError,
};

export default handleError;
