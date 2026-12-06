"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { CategoriaPergunta, Pergunta } from "@/data/pergunta";
import type { RespostaEnviada } from "@/data/questionario";
import { useEnvio } from "@/hooks/useEnvio";
import { formatarCategoriaPergunta } from "@/lib/formatters";
import { lilita } from "@/lib/fontes";

type Props = {
    perguntas: Pergunta[];
    onEnviar: (respostas: RespostaEnviada[]) => Promise<void>;
};

const ORDEM_ETAPAS: CategoriaPergunta[] = ["ESPACO", "ROTINA", "EXPERIENCIA"];
const VALORES = [0, 1, 2, 3, 4, 5];

export default function QuestionarioWizard({ perguntas, onEnviar }: Props) {
    const etapas = ORDEM_ETAPAS.map((categoria) => ({
        categoria,
        nome: formatarCategoriaPergunta(categoria),
        perguntas: perguntas.filter((p) => p.categoria === categoria),
    })).filter((etapa) => etapa.perguntas.length > 0);

    const [passo, setPasso] = useState(0);
    const [respostas, setRespostas] = useState<Record<string, number>>({});
    const envio = useEnvio();

    const naRevisao = passo === etapas.length;
    const etapa = etapas[passo];
    const respondidas = perguntas.filter((p) => respostas[p.id] !== undefined).length;
    const etapaCompleta =
        naRevisao || etapa.perguntas.every((p) => respostas[p.id] !== undefined);

    function responder(perguntaId: string, valor: number) {
        setRespostas((atual) => ({ ...atual, [perguntaId]: valor }));
    }

    async function enviar() {
        await envio.enviar(() =>
            onEnviar(perguntas.map((p) => ({ perguntaId: p.id, valor: respostas[p.id] })))
        );
    }

    return (
        <section className="flex flex-col gap-6 rounded-[20px] bg-white p-8 shadow-md">
            <header className="flex flex-col gap-3">
                <p className="text-sm font-bold text-muted-foreground">
                    {naRevisao ? "Revisão" : `Etapa ${passo + 1} de ${etapas.length}`}
                </p>
                <h2 className={`${lilita.className} text-3xl text-[#2b357d]`}>
                    {naRevisao ? "Confira suas respostas" : etapa.nome}
                </h2>

                <div
                    role="progressbar"
                    aria-label="Perguntas respondidas"
                    aria-valuemin={0}
                    aria-valuemax={perguntas.length}
                    aria-valuenow={respondidas}
                    className="h-2 w-full overflow-hidden rounded-full bg-[#e3e6f2]"
                >
                    <div
                        className="h-full rounded-full bg-[#f5e50f] transition-all"
                        style={{ width: `${(respondidas / perguntas.length) * 100}%` }}
                    />
                </div>
                <p className="text-sm text-muted-foreground">
                    {respondidas} de {perguntas.length} perguntas respondidas
                </p>
            </header>

            {naRevisao ? (
                <div className="flex flex-col gap-6">
                    {etapas.map((e, indice) => (
                        <div key={e.categoria} className="flex flex-col gap-2">
                            <div className="flex items-center justify-between gap-4">
                                <h3 className="font-bold text-[#2b357d]">{e.nome}</h3>
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="rounded-full"
                                    onClick={() => setPasso(indice)}
                                >
                                    Alterar
                                </Button>
                            </div>
                            <ul className="flex flex-col divide-y divide-[#e3e6f2] rounded-2xl border border-[#e3e6f2]">
                                {e.perguntas.map((p) => (
                                    <li key={p.id} className="flex items-center justify-between gap-4 px-4 py-3">
                                        <span className="text-sm text-[#2b357d]">{p.texto}</span>
                                        <span className={`${lilita.className} text-xl text-[#2b357d]`}>
                                            {respostas[p.id]}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col gap-6">
                    <p className="text-sm text-muted-foreground">
                        Responda de 0 (nada) a 5 (totalmente).
                    </p>
                    {etapa.perguntas.map((p) => (
                        <fieldset key={p.id} className="flex flex-col gap-3">
                            <legend className="mb-3 font-bold text-[#2b357d]">{p.texto}</legend>
                            <div className="flex flex-wrap gap-2">
                                {VALORES.map((valor) => (
                                    <label
                                        key={valor}
                                        className="flex h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border-2 border-[#e3e6f2] bg-white px-4 font-bold text-[#2b357d] has-[:checked]:border-[#2b357d] has-[:checked]:bg-[#2b357d] has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#f5e50f]"
                                    >
                                        <input
                                            type="radio"
                                            name={p.id}
                                            value={valor}
                                            checked={respostas[p.id] === valor}
                                            onChange={() => responder(p.id, valor)}
                                            className="sr-only"
                                        />
                                        {valor}
                                    </label>
                                ))}
                            </div>
                        </fieldset>
                    ))}
                </div>
            )}

            {envio.erro && (
                <p
                    role="alert"
                    className="rounded-2xl bg-[#fde4e1] px-4 py-3 text-sm font-bold text-[#b42318]"
                >
                    {envio.erro}
                </p>
            )}

            <footer className="flex flex-wrap items-center justify-between gap-3">
                <Button
                    type="button"
                    variant="outline"
                    disabled={passo === 0 || envio.enviando}
                    onClick={() => setPasso(passo - 1)}
                    className="h-11 rounded-full border-2 border-[#2b357d] px-6 font-bold text-[#2b357d]"
                >
                    Voltar
                </Button>

                {!etapaCompleta && (
                    <p className="text-sm text-muted-foreground">
                        Responda todas as perguntas desta etapa para continuar.
                    </p>
                )}

                <Button
                    type="button"
                    disabled={!etapaCompleta || envio.enviando}
                    onClick={naRevisao ? enviar : () => setPasso(passo + 1)}
                    className="h-11 rounded-full bg-[#f5e50f] px-6 font-bold text-[#2b357d] hover:bg-[#e6d70e]"
                >
                    {naRevisao ? (envio.enviando ? "Enviando..." : "Enviar respostas") : "Próximo"}
                </Button>
            </footer>
        </section>
    );
}