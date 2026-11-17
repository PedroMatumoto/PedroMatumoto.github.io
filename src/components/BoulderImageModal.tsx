"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function BoulderImageModal({ src, alt }: { src: string; alt: string }) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="relative block aspect-[4/3] shrink-0 cursor-zoom-in bg-stone-100 p-0 text-left sm:aspect-auto sm:min-h-40 sm:w-40"
        aria-label={`Abrir imagem de ${alt}`}
        onClick={() => setOpen(true)}
      >
        <Image src={src} alt={alt} fill sizes="(max-width: 640px) 100vw, 160px" className="object-cover" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={`Imagem de ${alt}`}
        className="fixed inset-0 m-0 h-dvh w-screen max-h-none max-w-none border-0 bg-transparent p-0 backdrop:bg-black/85"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <div className="relative flex h-full w-full items-center justify-center p-5 sm:p-10">
          <button
            type="button"
            aria-label="Fechar imagem"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/55 text-white transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            onClick={() => dialogRef.current?.close()}
          >
            <X size={22} aria-hidden="true" />
          </button>
          <div className="relative h-[min(84dvh,56rem)] w-[min(92vw,80rem)]">
            <Image src={src} alt={alt} fill sizes="92vw" className="object-contain" />
          </div>
        </div>
      </dialog>
    </>
  );
}
