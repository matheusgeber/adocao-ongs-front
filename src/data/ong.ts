import { RespostaPaginada, toPagina } from "./paginacao";

export type OngApi = {
  id: string;
  nome: string;
  cnpj: string;
  telefone: string;
  cidade: string;
  usuarioId: string;
  usuario?: { ativo: boolean };
};

export type Ong = {
  id: string;
  nome: string;
  cnpj: string;
  cnpjFormatado: string;
  telefone: string;
  telefoneFormatado: string;
  cidade: string;
  usuarioId: string;
  ativa: boolean;
};

export function formatarCnpj(cnpj: string) {
  return cnpj.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, "$1.$2.$3/$4-$5");
}

export function formatarTelefone(telefone: string) {
  if (telefone.length === 11) {
    return telefone.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
  }
  return telefone.replace(/^(\d{2})(\d{4})(\d{4})$/, "($1) $2-$3");
}

export function toOng(ong: OngApi): Ong {
  return {
    id: ong.id,
    nome: ong.nome,
    cnpj: ong.cnpj,
    cnpjFormatado: formatarCnpj(ong.cnpj),
    telefone: ong.telefone,
    telefoneFormatado: formatarTelefone(ong.telefone),
    cidade: ong.cidade,
    usuarioId: ong.usuarioId,
    ativa: ong.usuario?.ativo ?? true,
  };
}

export function toPaginaOngs(resposta: RespostaPaginada<OngApi>) {
  return toPagina(resposta, toOng);
}
