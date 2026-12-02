import axios from "axios";
import { getToken, removeToken } from "./auth";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const naTelaDeLogin =
      typeof window !== "undefined" && window.location.pathname === "/login";

    if (error.response?.status === 401 && !naTelaDeLogin) {
      removeToken();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export function mensagemDeErro(error: unknown, padrao = "Erro inesperado") {
  if (axios.isAxiosError(error)) {
    const mensagem = error.response?.data?.message;
    if (Array.isArray(mensagem)) return mensagem.join(", ");
    if (typeof mensagem === "string") return mensagem;
    if (!error.response) return "Não foi possível conectar com a API";
  }
  return padrao;
}
