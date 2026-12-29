import { handleGenericError } from "./handle-errors";

type RouteHandler<TArgs extends unknown[]> = (
  ...args: TArgs
) => Response | Promise<Response>;

export const createHandler =
  <TArgs extends unknown[]>(
    handler: RouteHandler<TArgs>,
  ): ((...args: TArgs) => Promise<Response>) =>
  async (...args) => {
    try {
      return await handler(...args);
    } catch (error) {
      return handleGenericError(error);
    }
  };
