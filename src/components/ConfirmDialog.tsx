"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import FormModal from "@/components/FormModal";

type ConfirmDialogProps = {
  title: string;
  triggerText?: string;
  onConfirmar: () => void | Promise<void>;
};

export default function ConfirmDialog({
  title,
  triggerText = "Deletar",
  onConfirmar,
}: ConfirmDialogProps) {
  const [enviando, setEnviando] = useState(false);

  return (
    <FormModal title={title} triggerText={triggerText} triggerVariant="destructive">
      {(setOpen) => (
        <Button
          variant="destructive"
          className="w-full rounded-full"
          disabled={enviando}
          onClick={async () => {
            setEnviando(true);
            await onConfirmar();
            setEnviando(false);
            setOpen(false);
          }}
        >
          {enviando ? "Excluindo..." : "Confirmar Exclusão"}
        </Button>
      )}
    </FormModal>
  );
}