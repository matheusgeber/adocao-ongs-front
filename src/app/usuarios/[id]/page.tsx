"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import DetailCard from "@/components/DetailCard";
import FeedbackState from "@/components/FeedbackState";
import FormModal from "@/components/FormModal";
import FormBuilder from "@/components/FormsBuilder";
import ConfirmDialog from "@/components/ConfirmDialog";
import { useUsuario } from "@/hooks/useUsuarios";
import { useOngs } from "@/hooks/useOngs";
import { useEnvio } from "@/hooks/useEnvio";
import { mensagemDeErro } from "@/lib/erros";
import type {
  AlterarPerfilPayload,
  AtualizarUsuarioPayload,
} from "@/services/usuarios/usuarios.service";
import { camposEditar, camposPerfil } from "../config/campos";

export default function UsuarioDetalhePage() {
  const { id } = useParams<{ id: string }>();
  const { data: usuario, isLoading, error, refetch, atualizar, alterarPerfil, desativar } =
    useUsuario(id);
  const { data: ongs } = useOngs({ limit: 100 });
  const edicao = useEnvio();
  const perfil = useEnvio();
  const desativacao = useEnvio();

  if (isLoading) return <FeedbackState tipo="carregando" />;
  if (error || !usuario) {
    return (
      <FeedbackState tipo="erro" mensagem={mensagemDeErro(error)} onTentarDeNovo={() => refetch()} />
    );
  }

  const opcoesOng = ongs?.itens.map((ong) => ({ valor: ong.id, rotulo: ong.nome })) ?? [];
  const nomeDaOng = ongs?.itens.find((ong) => ong.id === usuario.ongId)?.nome;

  return (
    <div className="flex flex-col gap-4">
      <Link href="/usuarios" className="text-sm font-bold text-[#2b357d] hover:underline">
        ← Voltar para usuários
      </Link>

      <DetailCard
        titulo={usuario.email}
        campos={[
          { rotulo: "Perfil", valor: usuario.perfilLabel },
          { rotulo: "Status", valor: usuario.status },
          { rotulo: "Criado em", valor: usuario.criadoEm },
          { rotulo: "ONG", valor: nomeDaOng ?? "-" },
        ]}
        acoes={
          <>
            <FormModal title="Editar usuário" triggerText="Editar" triggerVariant="outline">
              {(setOpen) => (
                <FormBuilder
                  campos={camposEditar}
                  valoresIniciais={{ email: usuario.email, senha: "" }}
                  enviando={edicao.enviando}
                  erroApi={edicao.erro}
                  onEnviar={async (valores) => {
                    const payload: AtualizarUsuarioPayload = { email: valores.email };
                    if (valores.senha) payload.senha = valores.senha;
                    const ok = await edicao.enviar(() => atualizar(payload));
                    if (ok) setOpen(false);
                  }}
                />
              )}
            </FormModal>

            <FormModal title="Alterar perfil" triggerText="Alterar perfil" triggerVariant="outline">
              {(setOpen) => (
                <FormBuilder
                  campos={camposPerfil(opcoesOng)}
                  valoresIniciais={{ perfil: usuario.perfil, ongId: usuario.ongId ?? "" }}
                  enviando={perfil.enviando}
                  erroApi={perfil.erro}
                  onEnviar={async (valores) => {
                    const payload = valores as AlterarPerfilPayload;
                    if (payload.perfil !== "VOLUNTARIO") delete payload.ongId;
                    // 403 ao alterar o próprio perfil e 409 no último ADMIN vêm da API
                    const ok = await perfil.enviar(() => alterarPerfil(payload));
                    if (ok) setOpen(false);
                  }}
                />
              )}
            </FormModal>

            {usuario.ativo && (
              <ConfirmDialog
                title={`Desativar ${usuario.email}?`}
                triggerText="Desativar"
                textoConfirmar="Confirmar desativação"
                onConfirmar={async () => {
                  await desativacao.enviar(desativar);
                }}
              />
            )}
          </>
        }
      />

      {desativacao.erro && (
        <p role="alert" className="rounded-2xl bg-[#fde4e1] px-4 py-3 text-sm font-bold text-[#b42318]">
          {desativacao.erro}
        </p>
      )}
    </div>
  );
}
