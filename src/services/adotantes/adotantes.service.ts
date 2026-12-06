import { api } from "@/lib/api";
import type { RespostaPaginada } from "@/data/paginacao";
import type { AdotanteApi } from "@/data/adotante";

export type ListarAdotantesParams = {
    page?: number;
    limit?: number;
    nome?: string;
    bloqueado?: string;
};

export type CriarAdotantePayload = {
    nome: string;
    cpf: string;
    telefone: string;
    usuarioId: string;
};

export type AtualizarAdotantePayload = {
    nome?: string;
    cpf?: string;
    telefone?: string;
};

export async function listar(params: ListarAdotantesParams = {}) {
    const { data } = await api.get<RespostaPaginada<AdotanteApi>>("/adotantes", {
        params,
    });
    return data;
}

export async function buscar(id: string) {
    const { data } = await api.get<AdotanteApi>(`/adotantes/${id}`);
    return data;
}

export async function criar(payload: CriarAdotantePayload) {
    const { data } = await api.post<AdotanteApi>("/adotantes", payload);
    return data;
}

export async function atualizar(id: string, payload: AtualizarAdotantePayload) {
    const { data } = await api.patch<AdotanteApi>(`/adotantes/${id}`, payload);
    return data;
}

export async function desbloquear(id: string) {
    const { data } = await api.patch<AdotanteApi>(`/adotantes/${id}/desbloquear`);
    return data;
}

export async function excluir(id: string) {
    await api.delete(`/adotantes/${id}`);
}

export async function buscarMeu() {
    const { data } = await api.get<AdotanteApi>("/adotantes/me");
    return data;
}