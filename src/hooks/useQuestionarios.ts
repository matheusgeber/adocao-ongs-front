import { useQuery } from "@tanstack/react-query";
import * as questionariosService from "@/services/questionarios/questionarios.service";
import type { EnviarQuestionarioPayload, ListarQuestionariosParams, RevisarQuestionarioPayload, } from "@/services/questionarios/questionarios.service";
import { toPaginaQuestionarios, toQuestionario } from "@/data/questionario";


export function useQuestionarios(params: ListarQuestionariosParams) {
    const query = useQuery({
        queryKey: ["questionarios", params],
        queryFn: async () =>
            toPaginaQuestionarios(await questionariosService.listar(params)),
    });

    async function revisar(id: string, payload: RevisarQuestionarioPayload) {
        await questionariosService.revisar(id, payload);
        await query.refetch();
    }

    async function excluir(id: string) {
        await questionariosService.excluir(id);
        await query.refetch();
    }

    return { ...query, revisar, excluir };
}

export function useQuestionario(id: string) {
    const query = useQuery({
        queryKey: ["questionario", id],
        queryFn: async () => toQuestionario(await questionariosService.buscar(id)),
        enabled: !!id,
    });

    async function revisar(payload: RevisarQuestionarioPayload) {
        await questionariosService.revisar(id, payload);
        await query.refetch();
    }

    async function excluir() {
        await questionariosService.excluir(id);
    }

    return { ...query, revisar, excluir };
}

export function useEnviarQuestionario() {
    async function enviar(payload: EnviarQuestionarioPayload) {
        return toQuestionario(await questionariosService.enviar(payload));
    }

    return { enviar };
}