"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export type OpcaoFiltro = {
    valor: string;
    rotulo: string;
};

export type FiltroConfig = {
    nome: string;
    rotulo: string;
    tipo: "texto" | "data" | "opcoes";
    opcoes?: OpcaoFiltro[];
};

type Props = {
    filtros: FiltroConfig[];
    valores: Record<string, string | undefined>;
    onAplicar: (valores: Record<string, string>) => void;
    onLimpar: () => void;
};

export default function FilterBar({ filtros, valores, onAplicar, onLimpar }: Props) {
    const [edicoes, setEdicoes] = useState<Record<string, string>>({});

    function valorDe(nome: string) {
        return edicoes[nome] ?? valores[nome] ?? "";
    }

    function alterar(nome: string, valor: string) {
        setEdicoes((atual) => ({ ...atual, [nome]: valor }));
    }

    function aplicar(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        const resultado: Record<string, string> = {};
        for (const filtro of filtros) resultado[filtro.nome] = valorDe(filtro.nome);
        setEdicoes({});
        onAplicar(resultado);
    }

    function limpar() {
        setEdicoes({});
        onLimpar();
    }

    return (
        <form onSubmit={aplicar} className="flex flex-wrap items-end gap-4">
            {filtros.map((filtro) => (
                <div key={filtro.nome} className="flex flex-col gap-1.5">
                    <label
                        htmlFor={`filtro-${filtro.nome}`}
                        className="text-sm font-bold text-[#2b357d]"
                    >
                        {filtro.rotulo}
                    </label>

                    {filtro.tipo !== "opcoes" ? (
                        <Input
                            id={`filtro-${filtro.nome}`}
                            type={filtro.tipo === "data" ? "date" : "text"}
                            value={valorDe(filtro.nome)}
                            onChange={(e) => alterar(filtro.nome, e.target.value)}
                            placeholder={filtro.rotulo}
                            className="h-10 w-64 rounded-full border-2 border-[#e3e6f2] bg-white px-4 text-[#2b357d] focus-visible:border-[#2b357d]"
                        />
                    ) : (
                        <div id={`filtro-${filtro.nome}`} className="flex flex-wrap gap-2">
                            {filtro.opcoes?.map((opcao) => {
                                const escolhida = valorDe(filtro.nome) === opcao.valor;

                                return (
                                    <Button
                                        key={opcao.valor}
                                        type="button"
                                        aria-pressed={escolhida}
                                        onClick={() => alterar(filtro.nome, opcao.valor)}
                                        className={`h-10 rounded-full border-2 px-4 font-bold ${escolhida
                                            ? "border-[#2b357d] bg-[#2b357d] text-white hover:bg-[#2b357d]"
                                            : "border-[#e3e6f2] bg-white text-[#2b357d] hover:bg-slate-50"
                                            }`}
                                    >
                                        {opcao.rotulo}
                                    </Button>
                                );
                            })}
                        </div>
                    )}
                </div>
            ))}

            <div className="flex gap-2">
                <Button
                    type="submit"
                    className="h-10 rounded-full bg-[#f5e50f] px-6 font-bold text-[#2b357d] hover:bg-[#e6d70e]"
                >
                    Filtrar
                </Button>
                <Button
                    type="button"
                    variant="outline"
                    onClick={limpar}
                    className="h-10 rounded-full border-2 border-[#2b357d] bg-white px-6 font-bold text-[#2b357d] hover:bg-slate-50"
                >
                    Limpar
                </Button>
            </div>
        </form>
    );
}