import { handleGenericError } from "./handle-errors";

const createHandler = <TArgs extends unknown[]>(
  handler: (request: Request, ...args: TArgs) => Response | Promise<Response>,
) => {
  return async (request: Request, ...args: TArgs) => {
    try {
      return await handler(request, ...args);
    } catch (error) {
      return handleGenericError(error);
    }
  };
};

export default createHandler;
