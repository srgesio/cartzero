type StandardErrorType = {
  message: string;
  action: string;
  statusCode: number;
  name: string;
  cause: unknown;
};

type InternalServerErrorType = Partial<StandardErrorType> & {
  cause: unknown;
};

export class InternalServerError extends Error {
  action: string;
  statusCode: number;

  constructor({
    cause,
    name = "InternalServerError",
    action = "Fale com o suporte.",
    statusCode = 500,
  }: InternalServerErrorType) {
    super("Um erro interno não esperado aconteceu.", {
      cause,
    });

    this.name = name;
    this.action = action;
    this.statusCode = statusCode;
  }
  toJSON() {
    return {
      name: this.name,
      message: this.message,
      action: this.action,
      statusCode: this.statusCode,
    };
  }
}
