"use client";

import Link from "next/link";
import Dashboard from "@/components/Dashboard";
import DataTable from "@/components/DataTable";
import FeedbackState from "@/components/FeedbackState";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useAcompanhamentos } from "@/hooks/useAcompanhamentos";
import { useOngs } from "@/hooks/useOngs";
import { useResumo } from "@/hooks/useResumo";
import { mensagemDeErro } from "@/lib/erros";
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
    { rotulo: "Animais disponíveis", total: resumo.animais, link: "/animais?status=DISPONIVEL" },
    // a API só deixa ADMIN e ONG listarem adoções
    ...(ehEquipe
      ? [{ rotulo: "Adoções pendentes", total: resumo.adocoes, link: "/adocoes?status=EM_ANALISE" }]
      : []),
    { rotulo: "Visitas agendadas", total: resumo.visitas, link: "/visitas?status=AGENDADA" },
    {
      rotulo: "Acompanhamentos atrasados",
      total: atrasados.data?.total,
      link: "/acompanhamentos?atrasado=true",
    },
  ];

  return (
    <Dashboard
      titulo={ong ? `Olá, ${ong.nome}!` : "Olá!"}
      mensagem={ong ? "Veja como estão os animais e as adoções da sua ONG hoje." : "Veja o resumo de hoje."}
      acao={
        usuario?.perfil === "ONG" && (
          <Button asChild className="rounded-full bg-[#f5e50f] font-bold text-[#2b357d] hover:bg-[#e6d60e]">
            <Link href="/animais">Adicionar animal</Link>
          </Button>
        )
      }
      cards={cards}
      tituloLista="Acompanhamentos atrasados"
    >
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
    </Dashboard>
  );
}
