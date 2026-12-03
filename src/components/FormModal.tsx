"use client";

import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type FormModalProps = {
  title: string;
  triggerText: string;
  triggerVariant?: "default" | "outline" | "destructive";
  children: (setOpen: (aberto: boolean) => void) => ReactNode;
};

export default function FormModal({
  title,
  triggerText,
  triggerVariant = "default",
  children,
}: FormModalProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={triggerVariant}>{triggerText}</Button>
      </DialogTrigger>
      <DialogContent aria-describedby={undefined} className="rounded-[20px] bg-white">
        <DialogHeader>
          <DialogTitle className="font-['Lilita_One'] text-2xl font-normal text-[#2b357d]">
            {title}
          </DialogTitle>
        </DialogHeader>
        {children(setOpen)}
      </DialogContent>
    </Dialog>
  );
}