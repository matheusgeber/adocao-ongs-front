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

    function aplicar(e: React.FormEvent) {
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
                    <label htmlFor={`filtro-${filtro.nome}`} className="text-sm font-medium">
                        {filtro.rotulo}
                    </label>

                    {filtro.tipo !== "opcoes" ? (
                        <Input
                            id={`filtro-${filtro.nome}`}
                            type={filtro.tipo === "data" ? "date" : "text"}
                            value={valorDe(filtro.nome)}
                            onChange={(e) => alterar(filtro.nome, e.target.value)}
                            placeholder={filtro.rotulo}
                        />
                    ) : (
                        <div id={`filtro-${filtro.nome}`} className="flex flex-wrap gap-2">
                            {filtro.opcoes?.map((opcao) => (
                                <Button
                                    key={opcao.valor}
                                    type="button"
                                    variant={valorDe(filtro.nome) === opcao.valor ? "default" : "outline"}
                                    onClick={() => alterar(filtro.nome, opcao.valor)}
                                >
                                    {opcao.rotulo}
                                </Button>
                            ))}
                        </div>
                    )}
                </div>
            ))}

            <div className="flex gap-2">
                <Button type="submit">Filtrar</Button>
                <Button type="button" variant="outline" onClick={limpar}>
                    Limpar
                </Button>
            </div>
        </form>
    );
}