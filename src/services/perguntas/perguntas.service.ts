import { api } from "@/lib/api";
import type { RespostaPaginada } from "@/data/paginacao";
import type { CategoriaPergunta, PerguntaApi } from "@/data/pergunta";

export type ListarPerguntasParams = {
    page?: number;
    limit?: number;
    categoria?: string;
    ativa?: string;
};

export type CriarPerguntaPayload = {
    texto: string;
    categoria: CategoriaPergunta;
    peso: number;
    ativa?: boolean;
};

export type AtualizarPerguntaPayload = Partial<CriarPerguntaPayload>;

export async function listar(params: ListarPerguntasParams = {}) {
    const { data } = await api.get<RespostaPaginada<PerguntaApi>>("/perguntas", {
        params,
    });
    return data;
}

export async function buscar(id: string) {
    const { data } = await api.get<PerguntaApi>(`/perguntas/${id}`);
    return data;
}

export async function criar(payload: CriarPerguntaPayload) {
    const { data } = await api.post<PerguntaApi>("/perguntas", payload);
    return data;
}

export async function atualizar(id: string, payload: AtualizarPerguntaPayload) {
    const { data } = await api.patch<PerguntaApi>(`/perguntas/${id}`, payload);
    return data;
}

export async function excluir(id: string) {
    await api.delete(`/perguntas/${id}`);
}