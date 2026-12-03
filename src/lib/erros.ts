import axios from "axios";

const mensagensPadrao: Record<number, string> = {
  400: "Dados inválidos. Confira os campos e tente de novo.",
  401: "Sessão expirada. Entre novamente.",
  403: "Você não tem permissão para realizar esta ação.",
  404: "Registro não encontrado.",
  409: "Conflito: a operação não pôde ser concluída.",
  422: "Os dados não atendem aos requisitos para esta operação.",
  423: "Conta bloqueada. Tente novamente mais tarde.",
  500: "Erro no servidor. Tente novamente em instantes.",
};

const mensagemGenerica = "Não foi possível concluir a operação. Tente novamente.";

type RespostaDeErro = {
  message?: string | string[];
  error?: string;
  statusCode?: number;
};

export function mensagemDeErro(erro: unknown): string {
  if (!axios.isAxiosError<RespostaDeErro>(erro)) {
    return mensagemGenerica;
  }

  if (!erro.response) {
    return "Não foi possível conectar ao servidor. Verifique sua conexão.";
  }

  const { status, data } = erro.response;

  if (status >= 500) {
    return mensagensPadrao[500];
  }

  const message = data?.message;

  if (Array.isArray(message) && message.length > 0) {
    return message.join(". ");
  }

  if (typeof message === "string" && message.trim() !== "" && message !== data?.error) {
    return message;
  }

  return mensagensPadrao[status] ?? mensagemGenerica;
}