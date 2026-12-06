import { api } from "@/services/api";
import type { AbrigoApi, AbrigoParaApi, ListaAbrigosApi } from "@/data/abrigo";

type FiltrosAbrigoApi = {
  page?: number;
  limit?: number;
  cidade?: string;
  ongId?: string;
};

export async function listarAbrigos(filtros?: FiltrosAbrigoApi) {
  const resposta = await api.get<ListaAbrigosApi>("/abrigos", { params: filtros });
  return resposta.data;
}

export async function buscarAbrigo(id: string) {
  const resposta = await api.get<AbrigoApi>(`/abrigos/${id}`);
  return resposta.data;
}

export async function criarAbrigo(dados: AbrigoParaApi) {
  const resposta = await api.post<AbrigoApi>("/abrigos", dados);
  return resposta.data;
}

export async function atualizarAbrigo(id: string, dados: Partial<AbrigoParaApi>) {
  const resposta = await api.patch<AbrigoApi>(`/abrigos/${id}`, dados);
  return resposta.data;
}

export async function excluirAbrigo(id: string) {
  await api.delete(`/abrigos/${id}`);
}