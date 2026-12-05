"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type Props = {
  tipo: "carregando" | "vazio" | "erro";
  titulo?: string;
  mensagem?: string;
  onTentarDeNovo?: () => void;
};

// textos do design: um título e, embaixo, a mensagem (no erro, a da API)
const titulosPadrao = {
  carregando: "Carregando...",
  vazio: "Nenhum registro encontrado",
  erro: "Erro ao carregar os dados",
};

const mensagensPadrao = {
  carregando: "",
  vazio: "Mude os filtros ou cadastre um novo registro.",
  erro: "",
};

export default function FeedbackState({ tipo, titulo, mensagem, onTentarDeNovo }: Props) {
  const texto = mensagem ?? mensagensPadrao[tipo];

  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-2 py-6 text-center">
        <p className={`font-bold ${tipo === "erro" ? "text-destructive" : "text-[#2b357d]"}`}>
          {titulo ?? titulosPadrao[tipo]}
        </p>

        {texto && <p className="text-sm text-muted-foreground">{texto}</p>}

        {tipo === "erro" && onTentarDeNovo && (
          <Button variant="outline" className="mt-2" onClick={onTentarDeNovo}>
            Tentar de novo
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
