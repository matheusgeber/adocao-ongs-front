import { api } from "@/lib/api";
import type { RespostaPaginada } from "@/data/paginacao";
import {
  acompanhamentoParaApi,
  filtrosAcompanhamentoParaApi,
  type Acompanhamento,
  type FiltrosAcompanhamento,
  type ValoresAcompanhamento,
} from "@/data/acompanhamento";

export async function listar(filtros: FiltrosAcompanhamento = {}) {
  const { data } = await api.get<RespostaPaginada<Acompanhamento>>("/acompanhamentos", {
    params: filtrosAcompanhamentoParaApi(filtros),
  });
  return data;
}

export async function buscar(id: string) {
  const { data } = await api.get<Acompanhamento>(`/acompanhamentos/${id}`);
  return data;
}

export async function criar(valores: ValoresAcompanhamento) {
  const { data } = await api.post<Acompanhamento>(
    "/acompanhamentos",
    acompanhamentoParaApi(valores)
  );
  return data;
}

// na API o PATCH registra que o acompanhamento foi feito (só recebe a observação)
export async function registrar(id: string, observacao: string) {
  const { data } = await api.patch<Acompanhamento>(`/acompanhamentos/${id}`, {
    observacao: observacao.trim(),
  });
  return data;
}

export async function excluir(id: string) {
  await api.delete(`/acompanhamentos/${id}`);
}
