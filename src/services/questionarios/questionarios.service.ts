import { api } from "@/lib/api";
import type { RespostaPaginada } from "@/data/paginacao";
import type { QuestionarioApi, RespostaEnviada } from "@/data/questionario";

export type ListarQuestionariosParams = {
    page?: number;
    limit?: number;
    adotanteId?: string;
    pontuacaoMinima?: string;
};

export type EnviarQuestionarioPayload = {
    adotanteId: string;
    respostas: RespostaEnviada[];
};

export type RevisarQuestionarioPayload = {
    pontuacao: number;
    observacaoOng?: string;
};

export async function listar(params: ListarQuestionariosParams = {}) {
    const { data } = await api.get<RespostaPaginada<QuestionarioApi>>(
        "/questionarios",
        { params }
    );
    return data;
}

export async function buscar(id: string) {
    const { data } = await api.get<QuestionarioApi>(`/questionarios/${id}`);
    return data;
}

export async function enviar(payload: EnviarQuestionarioPayload) {
    const { data } = await api.post<QuestionarioApi>("/questionarios", payload);
    return data;
}

export async function revisar(id: string, payload: RevisarQuestionarioPayload) {
    const { data } = await api.patch<QuestionarioApi>(
        `/questionarios/${id}/revisar`,
        payload
    );
    return data;
}

export async function excluir(id: string) {
    await api.delete(`/questionarios/${id}`);
}