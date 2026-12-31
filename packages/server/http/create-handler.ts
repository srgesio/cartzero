import { handleGenericError } from "./handle-errors";

export type RouteHandlerContext<
  TParams extends Record<string, string | string[]> = Record<string, never>,
> = {
  params: Promise<TParams>;
};

export type RouteHandler<
  TParams extends Record<string, string | string[]> = Record<string, never>,
> = (
  request: Request,
  context: RouteHandlerContext<TParams>,
) => Response | Promise<Response>;

export const createHandler =
  <TParams extends Record<string, string | string[]> = Record<string, never>>(
    handler: RouteHandler<TParams>,
  ): RouteHandler<TParams> =>
  async (request, context) => {
    try {
      return await handler(request, context);
    } catch (error) {
      return handleGenericError(error);
    }
  };
