import { api } from "@/lib/api";
import type { UsuarioApi } from "@/data/usuario";

export type LoginPayload = {
  email: string;
  senha: string;
};

export type LoginResponse = {
  accessToken: string;
  refreshToken: string;
};

export async function login(payload: LoginPayload) {
  const { data } = await api.post<LoginResponse>("/auth/login", payload);
  return data;
}

export async function me() {
  const { data } = await api.get<UsuarioApi>("/auth/me");
  return data;
}

export async function logout() {
  await api.post("/auth/logout");
}

export async function registrar(payload: LoginPayload) {
  const { data } = await api.post<UsuarioApi>("/auth/registrar", payload);
  return data;
}
