type BaseErrorOptions = {
  message?: string;
  action?: string;
  statusCode?: number;
  name?: string;
  cause?: unknown;
};

type InternalServerErrorOptions = Partial<BaseErrorOptions> &
  Required<Pick<BaseErrorOptions, "cause">>;
type ServiceErrorOptions = Partial<BaseErrorOptions> &
  Required<Pick<BaseErrorOptions, "cause">>;
type ValidationErrorOptions = Partial<BaseErrorOptions>;
type NotFoundErrorOptions = Partial<BaseErrorOptions>;

export class InternalServerError extends Error {
  action: string;
  statusCode: number;

  constructor({
    cause,
    name = "InternalServerError",
    action = "Fale com o suporte.",
    statusCode = 500,
  }: InternalServerErrorOptions) {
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
export class ServiceError extends Error {
  action: string;
  statusCode: number;

  constructor({
    cause,
    message = "Serviço indiponível no momento.",
    name = "ServiceError",
    action = "Tente novamente mais tarde.",
    statusCode = 503,
  }: ServiceErrorOptions) {
    super(message, {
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
export class ValidationError extends Error {
  action: string;
  statusCode: number;

  constructor({
    cause,
    message = "Dados inválidos.",
    name = "ValidationError",
    action = "Verifique os dados informados e tente novamente.",
    statusCode = 400,
  }: ValidationErrorOptions) {
    super(message, {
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
export class NotFoundError extends Error {
  action: string;
  statusCode: number;

  constructor({
    cause,
    message = "Informação não encontrada.",
    name = "NotFoundError",
    action = "Verifique se os parametros enviados na consulta estão corretos.",
    statusCode = 404,
  }: NotFoundErrorOptions) {
    super(message, {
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
export class MethodNotAllowedError extends Error {
  action: string;
  statusCode: number;

  constructor() {
    super("Método não permitido para esse recurso.");

    this.name = "MethodNotAllowed";
    this.action = "Verifique se método HTTP é válido para esse recurso.";
    this.statusCode = 405;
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
