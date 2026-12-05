"use client";

import { useRouter } from "next/navigation";
import FeedbackState from "@/components/FeedbackState";
import FormModal from "@/components/FormModal";
import FormBuilder from "@/components/FormsBuilder";
import { useEnvio } from "@/hooks/useEnvio";
import { useSolicitacao } from "@/hooks/useAdocoes";
import { mensagemDeErro } from "@/lib/erros";
import { formatarEspecie, formatarPorte } from "@/lib/formatters";

export default function SolicitarAdocao() {
  const router = useRouter();
  const { data, isLoading, error, refetch, solicitar } = useSolicitacao();
  const envio = useEnvio();

  if (isLoading) return <FeedbackState tipo="carregando" />;
  if (error) {
    return (
      <FeedbackState tipo="erro" mensagem={mensagemDeErro(error)} onTentarDeNovo={() => refetch()} />
    );
  }

  const animais = data?.animais ?? [];
  if (animais.length === 0) {
    return (
      <FeedbackState tipo="vazio" titulo="Nenhum animal disponível" mensagem="Volte mais tarde." />
    );
  }

  const opcoes = animais.map((animal) => ({
    valor: animal.id,
    rotulo: `${animal.nome} (${formatarEspecie(animal.especie)}, ${formatarPorte(animal.porte)})`,
  }));

  return (
    <section className="flex flex-col items-start gap-3 rounded-[20px] bg-white p-6 shadow-md">
      <p className="text-[#2b357d]">
        Escolha um dos {animais.length} animais disponíveis e envie sua solicitação para a ONG.
      </p>

      <FormModal title="Solicitar adoção" triggerText="Solicitar adoção">
        {() => (
          <FormBuilder
            campos={[
              {
                nome: "animalId",
                rotulo: "Animal",
                tipo: "radio",
                opcoes,
                regras: { required: "Escolha um animal" },
              },
            ]}
            enviando={envio.enviando}
            // 403 (bloqueado), 409 (animal indisponível ou já tem 2 adoções), 422 (questionário)
            erroApi={envio.erro}
            textoBotao="Solicitar"
            onEnviar={async (valores) => {
              let id = "";
              const ok = await envio.enviar(async () => {
                id = (await solicitar(valores.animalId)).id;
              });
              if (ok) router.push(`/adocoes/${id}`);
            }}
          />
        )}
      </FormModal>
    </section>
  );
}
