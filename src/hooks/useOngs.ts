import { useQuery } from "@tanstack/react-query";
import * as ongsService from "@/services/ongs/ongs.service";
import type {
  AtualizarOngPayload,
  CriarOngPayload,
  ListarOngsParams,
} from "@/services/ongs/ongs.service";
import { toOng, toPaginaOngs } from "@/data/ong";

export function useOngs(params: ListarOngsParams) {
  const query = useQuery({
    queryKey: ["ongs", params],
    queryFn: async () => toPaginaOngs(await ongsService.listar(params)),
  });

  async function criar(payload: CriarOngPayload) {
    await ongsService.criar(payload);
    await query.refetch();
  }

  async function excluir(id: string) {
    await ongsService.excluir(id);
    await query.refetch();
  }

  return { ...query, criar, excluir };
}

export function useOng(id: string) {
  const query = useQuery({
    queryKey: ["ong", id],
    queryFn: async () => toOng(await ongsService.buscar(id)),
    enabled: !!id,
  });

  async function atualizar(payload: AtualizarOngPayload) {
    await ongsService.atualizar(id, payload);
    await query.refetch();
  }

  async function excluir() {
    await ongsService.excluir(id);
  }

  return { ...query, atualizar, excluir };
}
