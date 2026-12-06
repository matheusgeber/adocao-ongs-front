import { api } from "@/lib/api";
import type { RespostaPaginada } from "@/data/paginacao";
import { filtrosAdocaoParaApi, type Adocao, type FiltrosAdocao } from "@/data/adocao";

export async function listar(filtros: FiltrosAdocao = {}) {
  const { data } = await api.get<RespostaPaginada<Adocao>>("/adocoes", {
    params: filtrosAdocaoParaApi(filtros),
  });
  return data;
}

export async function buscar(id: string) {
  const { data } = await api.get<Adocao>(`/adocoes/${id}`);
  return data;
}

export async function solicitar(animalId: string) {
  const { data } = await api.post<Adocao>("/adocoes", { animalId });
  return data;
}

export async function aprovar(id: string) {
  const { data } = await api.patch<Adocao>(`/adocoes/${id}/aprovar`);
  return data;
}

export async function rejeitar(id: string) {
  const { data } = await api.patch<Adocao>(`/adocoes/${id}/rejeitar`);
  return data;
}

export async function concluir(id: string) {
  const { data } = await api.patch<Adocao>(`/adocoes/${id}/concluir`);
  return data;
}

export async function cancelar(id: string) {
  const { data } = await api.patch<Adocao>(`/adocoes/${id}/cancelar`);
  return data;
}
