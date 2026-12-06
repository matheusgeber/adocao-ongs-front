import { useQuery } from "@tanstack/react-query";
import * as adotantesService from "@/services/adotantes/adotantes.service";
import type { AtualizarAdotantePayload, CriarAdotantePayload, ListarAdotantesParams, } from "@/services/adotantes/adotantes.service";
import { toAdotante, toPaginaAdotantes } from "@/data/adotante";

export function useAdotantes(params: ListarAdotantesParams) {
    const query = useQuery({
        queryKey: ["adotantes", params],
        queryFn: async () => toPaginaAdotantes(await adotantesService.listar(params)),
    });

    async function criar(payload: CriarAdotantePayload) {
        await adotantesService.criar(payload);
        await query.refetch();
    }

    async function atualizar(id: string, payload: AtualizarAdotantePayload) {
        await adotantesService.atualizar(id, payload);
        await query.refetch();
    }

    async function desbloquear(id: string) {
        await adotantesService.desbloquear(id);
        await query.refetch();
    }

    async function excluir(id: string) {
        await adotantesService.excluir(id);
        await query.refetch();
    }

    return { ...query, criar, atualizar, desbloquear, excluir };
}

export function useAdotante(id: string) {
    const query = useQuery({
        queryKey: ["adotante", id],
        queryFn: async () => toAdotante(await adotantesService.buscar(id)),
        enabled: !!id,
    });

    async function atualizar(payload: AtualizarAdotantePayload) {
        await adotantesService.atualizar(id, payload);
        await query.refetch();
    }

    async function desbloquear() {
        await adotantesService.desbloquear(id);
        await query.refetch();
    }

    async function excluir() {
        await adotantesService.excluir(id);
    }

    return { ...query, atualizar, desbloquear, excluir };
}

export function useMeuAdotante() {
    const query = useQuery({
        queryKey: ["adotante", "me"],
        queryFn: async () => toAdotante(await adotantesService.buscarMeu()),
        retry: false,
    });

    async function cadastrar(payload: CriarAdotantePayload) {
        await adotantesService.criar(payload);
        await query.refetch();
    }

    return { ...query, cadastrar };
}
