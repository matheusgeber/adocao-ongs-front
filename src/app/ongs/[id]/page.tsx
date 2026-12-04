"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import DetailCard from "@/components/DetailCard";
import FeedbackState from "@/components/FeedbackState";
import FormModal from "@/components/FormModal";
import FormBuilder from "@/components/FormsBuilder";
import ConfirmDialog from "@/components/ConfirmDialog";
import { useOng } from "@/hooks/useOngs";
import { useEnvio } from "@/hooks/useEnvio";
import { mensagemDeErro } from "@/lib/erros";
import { camposEditar, soDigitos } from "../config/campos";

export default function OngDetalhePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: ong, isLoading, error, refetch, atualizar, excluir } = useOng(id);
  const edicao = useEnvio();
  const exclusao = useEnvio();

  if (isLoading) return <FeedbackState tipo="carregando" />;
  if (error || !ong) {
    return (
      <FeedbackState tipo="erro" mensagem={mensagemDeErro(error)} onTentarDeNovo={() => refetch()} />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <Link href="/ongs" className="text-sm font-bold text-[#2b357d] hover:underline">
        ← Voltar para ONGs
      </Link>

      <DetailCard
        titulo={ong.nome}
        campos={[
          { rotulo: "CNPJ", valor: ong.cnpjFormatado },
          { rotulo: "Telefone", valor: ong.telefoneFormatado },
          { rotulo: "Cidade", valor: ong.cidade },
          { rotulo: "Status", valor: ong.ativa ? "Ativa" : "Desativada" },
        ]}
        acoes={
          <>
            <FormModal title="Editar ONG" triggerText="Editar" triggerVariant="outline">
              {(setOpen) => (
                <FormBuilder
                  campos={camposEditar}
                  valoresIniciais={{ nome: ong.nome, telefone: ong.telefone, cidade: ong.cidade }}
                  enviando={edicao.enviando}
                  erroApi={edicao.erro}
                  onEnviar={async (valores) => {
                    // 403 quando uma ONG tenta editar outra
                    const ok = await edicao.enviar(() =>
                      atualizar({
                        nome: valores.nome,
                        telefone: soDigitos(valores.telefone),
                        cidade: valores.cidade,
                      })
                    );
                    if (ok) setOpen(false);
                  }}
                />
              )}
            </FormModal>

            {ong.ativa && (
              <ConfirmDialog
                title={`Excluir a ONG ${ong.nome}?`}
                onConfirmar={async () => {
                  const ok = await exclusao.enviar(excluir);
                  if (ok) router.push("/ongs");
                }}
              />
            )}
          </>
        }
      />

      {exclusao.erro && (
        <p role="alert" className="rounded-2xl bg-[#fde4e1] px-4 py-3 text-sm font-bold text-[#b42318]">
          {exclusao.erro}
        </p>
      )}
    </div>
  );
}
