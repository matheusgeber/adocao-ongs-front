import { api } from "@/services/api";
import type {
  ListaRegistrosApi,
  RegistroParaApi,
  RegistroParaApiEdicao,
  RegistroSaudeApi,
} from "@/data/registro-saude";

type FiltrosRegistroApi = {
  page?: number;
  limit?: number;
  animalId?: string;
  tipo?: string;
};

export async function listarRegistrosSaude(filtros?: FiltrosRegistroApi) {
  const resposta = await api.get<ListaRegistrosApi>("/registros-saude", { params: filtros });
  return resposta.data;
}

export async function buscarRegistroSaude(id: string) {
  const resposta = await api.get<RegistroSaudeApi>(`/registros-saude/${id}`);
  return resposta.data;
}

export async function criarRegistroSaude(dados: RegistroParaApi) {
  const resposta = await api.post<RegistroSaudeApi>("/registros-saude", dados);
  return resposta.data;
}

export async function atualizarRegistroSaude(id: string, dados: RegistroParaApiEdicao) {
  const resposta = await api.patch<RegistroSaudeApi>(`/registros-saude/${id}`, dados);
  return resposta.data;
}

export async function excluirRegistroSaude(id: string) {
  await api.delete(`/registros-saude/${id}`);
}