import { api } from "@/lib/api";
import type { RespostaPaginada } from "@/data/paginacao";
import type { OngApi } from "@/data/ong";

export type ListarOngsParams = {
  page?: number;
  limit?: number;
  nome?: string;
  cidade?: string;
};

export type CriarOngPayload = {
  nome: string;
  cnpj: string;
  telefone: string;
  cidade: string;
  email: string;
  senha: string;
};

export type AtualizarOngPayload = {
  nome?: string;
  telefone?: string;
  cidade?: string;
};

export async function listar(params: ListarOngsParams = {}) {
  const { data } = await api.get<RespostaPaginada<OngApi>>("/ongs", {
    params,
  });
  return data;
}

export async function buscar(id: string) {
  const { data } = await api.get<OngApi>(`/ongs/${id}`);
  return data;
}

export async function criar(payload: CriarOngPayload) {
  const { data } = await api.post<OngApi>("/ongs", payload);
  return data;
}

export async function atualizar(id: string, payload: AtualizarOngPayload) {
  const { data } = await api.patch<OngApi>(`/ongs/${id}`, payload);
  return data;
}

export async function excluir(id: string) {
  await api.delete(`/ongs/${id}`);
}
