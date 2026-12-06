"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AbrigoFormModal from "@/components/AbrigoFormModal";
import ConfirmDialog from "@/components/ConfirmDialog";
import EstadoDaLista from "@/components/EstadoDaLista";
import { useAbrigo } from "@/hooks/useAbrigos";
import { excluirAbrigo } from "@/services/abrigos/abrigos";
import { mensagemDeErro } from "@/lib/erros";

export default function DetalheAbrigo({ id }: { id: string }) {
  const router = useRouter();
  const [erroAcao, setErroAcao] = useState<string | null>(null);
  const { data: abrigo, isLoading, isError, error, refetch } = useAbrigo(id);

  async function excluir() {
    setErroAcao(null);
    try {
      await excluirAbrigo(id);
      router.push("/abrigos");
    } catch (erro) {
      setErroAcao(mensagemDeErro(erro));
    }
  }

  if (!abrigo) {
    return (
      <EstadoDaLista
        carregando={isLoading}
        erro={isError ? mensagemDeErro(error) : null}
        vazio={false}
        mensagemVazio=""
        onTentarDeNovo={() => refetch()}
      />
    );
  }

  const informacoes = [
    { rotulo: "Cidade", valor: abrigo.cidade },
    { rotulo: "Capacidade", valor: `${abrigo.capacidade} animais` },
  ];

  return (
    <div className="flex flex-col gap-4">
      <Link href="/abrigos" className="font-bold text-[#2b357d] underline">
        Voltar para a lista
      </Link>

      {erroAcao && (
        <p role="alert" className="rounded-2xl bg-red-100 p-3 font-bold text-red-800">
          {erroAcao}
        </p>
      )}

      <div className="rounded-3xl bg-white p-6 shadow">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="font-['Lilita_One'] text-4xl text-[#2b357d]">{abrigo.nome}</h1>
            <div className="mt-1 h-1 w-10 rounded-full bg-[#f5e50f]" />
          </div>

          <div className="flex flex-wrap gap-2">
            <AbrigoFormModal abrigo={abrigo} aoSalvar={() => refetch()} />
            <ConfirmDialog title={`Deletar abrigo: ${abrigo.nome}`} onConfirmar={excluir} />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          {informacoes.map((info) => (
            <div key={info.rotulo} className="rounded-2xl bg-[#2b357d] p-4 text-white">
              <p className="text-xs">{info.rotulo}</p>
              <p className="font-['Lilita_One'] text-xl text-[#f5e50f]">{info.valor}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}