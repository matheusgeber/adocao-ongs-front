import { useQuery } from "@tanstack/react-query";
import * as perguntasService from "@/services/perguntas/perguntas.service";
import type { AtualizarPerguntaPayload, CriarPerguntaPayload, ListarPerguntasParams, } from "@/services/perguntas/perguntas.service";
import { toPergunta, toPaginaPerguntas } from "@/data/pergunta";

export function usePerguntas(params: ListarPerguntasParams) {
    const query = useQuery({
        queryKey: ["perguntas", params],
        queryFn: async () => toPaginaPerguntas(await perguntasService.listar(params)),
    });

    async function criar(payload: CriarPerguntaPayload) {
        await perguntasService.criar(payload);
        await query.refetch();
    }

    async function atualizar(id: string, payload: AtualizarPerguntaPayload) {
        await perguntasService.atualizar(id, payload);
        await query.refetch();
    }

    async function excluir(id: string) {
        await perguntasService.excluir(id);
        await query.refetch();
    }

    return { ...query, criar, atualizar, excluir };
}

export function usePergunta(id: string) {
    return useQuery({
        queryKey: ["pergunta", id],
        queryFn: async () => toPergunta(await perguntasService.buscar(id)),
        enabled: !!id,
    });
}

export function usePerguntasAtivas() {
    return useQuery({
        queryKey: ["perguntas", "ativas"],
        queryFn: async () => {
            const resposta = await perguntasService.listar({ ativa: "true", limit: 100 });
            return toPaginaPerguntas(resposta).itens;
        },
    });
}