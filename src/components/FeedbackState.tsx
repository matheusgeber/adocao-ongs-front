"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type Props = {
  tipo: "carregando" | "vazio" | "erro";
  mensagem?: string;
  onTentarDeNovo?: () => void;
};

const mensagensPadrao = {
  carregando: "Carregando...",
  vazio: "Nenhum registro encontrado",
  erro: "Não foi possível carregar os dados.",
};

export default function FeedbackState({ tipo, mensagem, onTentarDeNovo }: Props) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-4 py-6 text-center">
        <p className={tipo === "erro" ? "text-destructive" : "text-muted-foreground"}>
          {mensagem ?? mensagensPadrao[tipo]}
        </p>

        {tipo === "erro" && onTentarDeNovo && (
          <Button variant="outline" onClick={onTentarDeNovo}>
            Tentar de novo
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
