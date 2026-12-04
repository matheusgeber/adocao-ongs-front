import { api } from "@/lib/api";
import type { RespostaPaginada } from "@/data/paginacao";
import type { Perfil, UsuarioApi } from "@/data/usuario";

export type ListarUsuariosParams = {
  page?: number;
  limit?: number;
  perfil?: Perfil;
  ativo?: boolean;
};

export type CriarUsuarioPayload = {
  email: string;
  senha: string;
  perfil: Exclude<Perfil, "ONG">;
  ongId?: string;
};

export type AtualizarUsuarioPayload = {
  email?: string;
  senha?: string;
};

export type AlterarPerfilPayload = {
  perfil: Exclude<Perfil, "ONG">;
  ongId?: string;
};

export async function listar(params: ListarUsuariosParams = {}) {
  const { data } = await api.get<RespostaPaginada<UsuarioApi>>("/usuarios", {
    params,
  });
  return data;
}

export async function buscar(id: string) {
  const { data } = await api.get<UsuarioApi>(`/usuarios/${id}`);
  return data;
}

export async function criar(payload: CriarUsuarioPayload) {
  const { data } = await api.post<UsuarioApi>("/usuarios", payload);
  return data;
}

export async function atualizar(id: string, payload: AtualizarUsuarioPayload) {
  const { data } = await api.patch<UsuarioApi>(`/usuarios/${id}`, payload);
  return data;
}

export async function alterarPerfil(id: string, payload: AlterarPerfilPayload) {
  const { data } = await api.patch<UsuarioApi>(
    `/usuarios/${id}/perfil`,
    payload
  );
  return data;
}

export async function desativar(id: string) {
  const { data } = await api.patch<UsuarioApi>(`/usuarios/${id}/desativar`);
  return data;
}
