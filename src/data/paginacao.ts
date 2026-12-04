export type RespostaPaginada<T> = {
  dados: T[];
  total: number;
  page: number;
  limit: number;
  totalPaginas: number;
};

export type Pagina<T> = {
  itens: T[];
  total: number;
  pagina: number;
  limite: number;
  totalPaginas: number;
};

export function toPagina<T, R>(
  resposta: RespostaPaginada<T>,
  converter: (item: T) => R
): Pagina<R> {
  return {
    itens: resposta.dados.map(converter),
    total: resposta.total,
    pagina: resposta.page,
    limite: resposta.limit,
    totalPaginas: Math.max(resposta.totalPaginas, 1),
  };
}
