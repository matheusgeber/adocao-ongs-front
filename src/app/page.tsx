"use client";

import Link from "next/link";
import DataTable from "@/components/DataTable";
import FeedbackState from "@/components/FeedbackState";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useAcompanhamentos } from "@/hooks/useAcompanhamentos";
import { useOngs } from "@/hooks/useOngs";
import { useResumo } from "@/hooks/useResumo";
import { mensagemDeErro } from "@/lib/erros";
import { lilita } from "@/lib/fontes";
import { columns } from "./acompanhamentos/config/columns";

// na tabela do dashboard só entram essas colunas da tela de acompanhamentos
const colunasAtrasados = columns.filter((coluna) =>
  ["animal", "adotante", "dataPrevista", "status"].includes(coluna.key)
);

export default function Home() {
  const { usuario } = useAuth();
  // shortcut: o /auth/me não traz a ONG do dono, então procura nas ONGs (até 100) pelo usuário
  const { data: ongs } = useOngs({ limit: 100 });
  const ong = ongs?.itens.find((o) => o.usuarioId === usuario?.id || o.id === usuario?.ongId);
  const resumo = useResumo(usuario, ong?.id);
  const atrasados = useAcompanhamentos({ atrasado: "true", limit: 5 });

  const ehEquipe = usuario?.perfil === "ADMIN" || usuario?.perfil === "ONG";

  const cards = [
    { rotulo: "Animais disponíveis", total: resumo.animais, link: "/animais?status=DISPONIVEL", mostrar: true },
    { rotulo: "Adoções pendentes", total: resumo.adocoes, link: "/adocoes?status=EM_ANALISE", mostrar: ehEquipe },
    { rotulo: "Visitas agendadas", total: resumo.visitas, link: "/visitas?status=AGENDADA", mostrar: true },
    {
      rotulo: "Acompanhamentos atrasados",
      total: atrasados.data?.total,
      link: "/acompanhamentos?atrasado=true",
      mostrar: true,
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] bg-white p-6 shadow-md">
        <div>
          <h1 className={`${lilita.className} text-4xl text-[#2b357d]`}>
            {ong ? `Olá, ${ong.nome}!` : "Olá!"}
          </h1>
          <p className="mt-1 text-[#2b357d]">
            {ong
              ? "Veja como estão os animais e as adoções da sua ONG hoje."
              : "Veja o resumo de hoje."}
          </p>
        </div>
        {usuario?.perfil === "ONG" && (
          <Button asChild className="rounded-full bg-[#f5e50f] font-bold text-[#2b357d] hover:bg-[#e6d60e]">
            <Link href="/animais">Adicionar animal</Link>
          </Button>
        )}
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards
          .filter((card) => card.mostrar)
          .map((card) => (
            <div key={card.rotulo} className="flex flex-col gap-2 rounded-[20px] bg-[#2b357d] p-5 text-white shadow-md">
              <span className={`${lilita.className} text-4xl`}>{card.total ?? "-"}</span>
              <span className="font-bold">{card.rotulo}</span>
              <Link href={card.link} className="mt-auto text-sm font-bold text-[#f5e50f] hover:underline">
                Ver lista
              </Link>
            </div>
          ))}
      </section>

      <section className="flex flex-col gap-3">
        <h2 className={`${lilita.className} text-2xl text-[#2b357d]`}>Acompanhamentos atrasados</h2>
        {atrasados.data?.total === 0 ? (
          <FeedbackState tipo="vazio" titulo="Nenhum acompanhamento atrasado" mensagem="Tudo em dia!" />
        ) : (
          <DataTable
            columns={colunasAtrasados}
            data={atrasados.data?.itens ?? []}
            carregando={atrasados.isLoading}
            erro={atrasados.error ? mensagemDeErro(atrasados.error) : null}
            onTentarDeNovo={() => atrasados.refetch()}
            // o detalhe da adoção só abre para ADMIN e ONG
            viewAction={
              ehEquipe
                ? (item) => (
                    <Button
                      asChild
                      variant="outline"
                      className="rounded-full border-2 border-[#2b357d] font-bold text-[#2b357d]"
                    >
                      <Link href={`/adocoes/${item.adocaoId}`}>Ver</Link>
                    </Button>
                  )
                : undefined
            }
          />
        )}
      </section>
    </div>
  );
}
