import { useQuery } from "@tanstack/react-query";
import * as usuariosService from "@/services/usuarios/usuarios.service";
import type {
  AlterarPerfilPayload,
  AtualizarUsuarioPayload,
  CriarUsuarioPayload,
  ListarUsuariosParams,
} from "@/services/usuarios/usuarios.service";
import { toPaginaUsuarios, toUsuario } from "@/data/usuario";

export function useUsuarios(params: ListarUsuariosParams) {
  const query = useQuery({
    queryKey: ["usuarios", params],
    queryFn: async () => toPaginaUsuarios(await usuariosService.listar(params)),
  });

  async function criar(payload: CriarUsuarioPayload) {
    await usuariosService.criar(payload);
    await query.refetch();
  }

  async function desativar(id: string) {
    await usuariosService.desativar(id);
    await query.refetch();
  }

  return { ...query, criar, desativar };
}

export function useUsuario(id: string) {
  const query = useQuery({
    queryKey: ["usuario", id],
    queryFn: async () => toUsuario(await usuariosService.buscar(id)),
    enabled: !!id,
  });

  async function atualizar(payload: AtualizarUsuarioPayload) {
    await usuariosService.atualizar(id, payload);
    await query.refetch();
  }

  async function alterarPerfil(payload: AlterarPerfilPayload) {
    await usuariosService.alterarPerfil(id, payload);
    await query.refetch();
  }

  async function desativar() {
    await usuariosService.desativar(id);
    await query.refetch();
  }

  return { ...query, atualizar, alterarPerfil, desativar };
}
