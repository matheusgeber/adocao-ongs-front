export function limparFiltros<T extends object>(filtros: T): Partial<T> {
  const limpo: Partial<T> = {};

  for (const chave of Object.keys(filtros) as (keyof T)[]) {
    const valor = filtros[chave];
    if (valor !== undefined && valor !== null && valor !== "") {
      limpo[chave] = valor;
    }
  }

  return limpo;
}