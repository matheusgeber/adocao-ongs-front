import { api } from "@/lib/api";
import type { RespostaPaginada } from "@/data/paginacao";
import {
  filtrosVisitaParaApi,
  visitaParaApi,
  type FiltrosVisita,
  type ValoresVisita,
  type Visita,
} from "@/data/visita";

export async function listar(filtros: FiltrosVisita = {}) {
  const { data } = await api.get<RespostaPaginada<Visita>>("/visitas", {
    params: filtrosVisitaParaApi(filtros),
  });
  return data;
}

export async function buscar(id: string) {
  const { data } = await api.get<Visita>(`/visitas/${id}`);
  return data;
}

export async function agendar(valores: ValoresVisita) {
  const { data } = await api.post<Visita>("/visitas", visitaParaApi(valores));
  return data;
}

export async function realizar(id: string, observacao: string) {
  const { data } = await api.patch<Visita>(`/visitas/${id}/realizar`, {
    observacao: observacao.trim(),
  });
  return data;
}
