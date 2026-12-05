"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import ConfirmDialog from "@/components/ConfirmDialog";
import DetailCard from "@/components/DetailCard";
import FeedbackState from "@/components/FeedbackState";
import StatusBadge from "@/components/StatusBadge";
import { useAuth } from "@/contexts/AuthContext";
import { useAdocao } from "@/hooks/useAdocoes";
import { useEnvio } from "@/hooks/useEnvio";
import { mensagemDeErro } from "@/lib/erros";
import { formatarData } from "@/lib/formatters";

export default function AdocaoDetalhePage() {
  const { id } = useParams<{ id: string }>();
  const { usuario } = useAuth();
  const { data: adocao, isLoading, error, refetch, aprovar, rejeitar, concluir, cancelar } =
    useAdocao(id);
  const acao = useEnvio();

  if (isLoading) return <FeedbackState tipo="carregando" />;
  if (error || !adocao) {
    return (
      <FeedbackState tipo="erro" mensagem={mensagemDeErro(error)} onTentarDeNovo={() => refetch()} />
    );
  }

  // os botões seguem as transições da API: só aparece o que vale para o status e o perfil
  const ehOng = usuario?.perfil === "ONG";
  const ehAdotante = usuario?.perfil === "ADOTANTE";
  const emAnalise = adocao.status === "EM_ANALISE";
  const aberta = emAnalise || adocao.status === "APROVADA";

  return (
    <div className="flex flex-col gap-4">
      <Link href="/adocoes" className="text-sm font-bold text-[#2b357d] hover:underline">
        ← Voltar para Adoções
      </Link>

      <DetailCard
        titulo={`Adoção de ${adocao.animal.nome}`}
        status={<StatusBadge status={adocao.status} />}
        campos={[
          { rotulo: "Animal", valor: adocao.animal.nome },
          { rotulo: "Adotante", valor: adocao.adotante.nome },
          { rotulo: "Solicitada em", valor: formatarData(adocao.dataSolicitacao) },
          { rotulo: "Aprovada em", valor: formatarData(adocao.dataAprovacao) },
          { rotulo: "Concluída em", valor: formatarData(adocao.dataConclusao) },
        ]}
        acoes={
          <>
            {ehOng && emAnalise && (
              <>
                <ConfirmDialog
                  title={`Aprovar a adoção de ${adocao.animal.nome}?`}
                  triggerText="Aprovar"
                  textoConfirmar="Confirmar aprovação"
                  variante="default"
                  // 409 quando ainda não tem visita realizada (regra 11)
                  onConfirmar={async () => {
                    await acao.enviar(aprovar);
                  }}
                />
                <ConfirmDialog
                  title={`Rejeitar a adoção de ${adocao.animal.nome}?`}
                  triggerText="Rejeitar"
                  textoConfirmar="Confirmar rejeição"
                  onConfirmar={async () => {
                    await acao.enviar(rejeitar);
                  }}
                />
              </>
            )}

            {ehOng && adocao.status === "APROVADA" && (
              <ConfirmDialog
                title={`Concluir a adoção de ${adocao.animal.nome}?`}
                triggerText="Concluir"
                textoConfirmar="Confirmar conclusão"
                variante="default"
                onConfirmar={async () => {
                  await acao.enviar(concluir);
                }}
              />
            )}

            {ehAdotante && aberta && (
              <ConfirmDialog
                title={`Cancelar a adoção de ${adocao.animal.nome}?`}
                triggerText="Cancelar"
                textoConfirmar="Confirmar cancelamento"
                onConfirmar={async () => {
                  await acao.enviar(cancelar);
                }}
              />
            )}
          </>
        }
      />

      {acao.erro && (
        <p role="alert" className="rounded-2xl bg-[#fde4e1] px-4 py-3 text-sm font-bold text-[#b42318]">
          {acao.erro}
        </p>
      )}
    </div>
  );
}
