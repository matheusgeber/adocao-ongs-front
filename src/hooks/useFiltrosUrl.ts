"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

type ChaveFixa = "page" | "limit";
export function useFiltrosUrl<F extends object>(
    chaves: readonly (Exclude<keyof F, ChaveFixa> & string)[],
    limitePadrao = 10
) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const pagina = Math.max(Number(searchParams.get("page")) || 1, 1);
    const limite = Number(searchParams.get("limit")) || limitePadrao;
    const filtros = Object.fromEntries(
        chaves.map((chave) => [chave, searchParams.get(chave) ?? ""])
    ) as Omit<F, ChaveFixa>;

    function gravar(params: URLSearchParams) {
        const consulta = params.toString();
        router.push(consulta ? `${pathname}?${consulta}` : pathname);
    }

    function aplicarFiltros(valores: Record<string, string | undefined>) {
        const params = new URLSearchParams(searchParams.toString());
        for (const chave of chaves) {
            const valor = valores[chave]?.trim();
            if (valor) params.set(chave, valor);
            else params.delete(chave);
        }
        params.delete("page");
        gravar(params);
    }

    function limparFiltros() {
        const params = new URLSearchParams(searchParams.toString());
        for (const chave of chaves) params.delete(chave);
        params.delete("page");
        gravar(params);
    }

    function mudarPagina(novaPagina: number) {
        const params = new URLSearchParams(searchParams.toString());
        if (novaPagina > 1) params.set("page", String(novaPagina));
        else params.delete("page");
        gravar(params);
    }

    return { filtros, pagina, limite, aplicarFiltros, limparFiltros, mudarPagina };
}