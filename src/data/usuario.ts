import { RespostaPaginada, toPagina } from "./paginacao";

export type Perfil = "ADMIN" | "ONG" | "VOLUNTARIO" | "ADOTANTE";

export type UsuarioApi = {
  id: string;
  email: string;
  perfil: Perfil;
  ativo: boolean;
  criadoEm: string;
  ongId: string | null;
};

export type Usuario = {
  id: string;
  email: string;
  perfil: Perfil;
  perfilLabel: string;
  ativo: boolean;
  status: string;
  criadoEm: string;
  ongId: string | null;
};

export const perfilLabels: Record<Perfil, string> = {
  ADMIN: "Administrador",
  ONG: "ONG",
  VOLUNTARIO: "Voluntário",
  ADOTANTE: "Adotante",
};

export function toUsuario(usuario: UsuarioApi): Usuario {
  return {
    id: usuario.id,
    email: usuario.email,
    perfil: usuario.perfil,
    perfilLabel: perfilLabels[usuario.perfil],
    ativo: usuario.ativo,
    status: usuario.ativo ? "Ativo" : "Inativo",
    criadoEm: new Date(usuario.criadoEm).toLocaleDateString("pt-BR"),
    ongId: usuario.ongId,
  };
}

export function toPaginaUsuarios(resposta: RespostaPaginada<UsuarioApi>) {
  return toPagina(resposta, toUsuario);
}
