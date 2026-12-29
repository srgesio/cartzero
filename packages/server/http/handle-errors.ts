import { InternalServerError } from "@cartzero/lib";

export const handleGenericError = (error: unknown): Response => {
  const errorObject = new InternalServerError({
    cause: error,
  });
  console.log("\n Erro dentro do handleGenericError:");
  console.error(errorObject);
  return Response.json(errorObject, { status: 500 });
};
