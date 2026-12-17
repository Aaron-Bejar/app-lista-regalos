import { useEffect, useState } from "react";
import { ArrowSquareOut, Gift as GiftIcon, X } from "@phosphor-icons/react";
import { type Gift } from "../data/gifts";
import { OwnerSticker } from "./OwnerSticker";

interface GiftCardProps {
  gift: Gift;
  /** En la lista de Papito se usa texto y botones mas grandes para lectura comoda. */
  comfortableMode?: boolean;
}

export function GiftCard({ gift, comfortableMode = false }: GiftCardProps) {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const isLarge = comfortableMode || gift.owner === "abuelo";

  const candidateImages =
    gift.images && gift.images.length > 0
      ? gift.images
      : gift.image
        ? [gift.image]
        : [];
  const validImages = candidateImages.filter((src) => !failedSrcs[src]);

  const markFailed = (src: string) => {
    setFailedSrcs((prev) => ({ ...prev, [src]: true }));
  };

  useEffect(() => {
    if (!selectedImage) return;

    const closeWithEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedImage(null);
    };

    window.addEventListener("keydown", closeWithEscape);
    return () => window.removeEventListener("keydown", closeWithEscape);
  }, [selectedImage]);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#FFFDF9]/15 bg-[#0D291E] shadow-lg transition-colors hover:border-[#F3D06B]/40">
      {validImages.length > 1 ? (
        <div className="grid aspect-[16/10] w-full grid-cols-2 gap-2.5 overflow-hidden bg-[#FFFDF9] p-3">
          {validImages.slice(0, 2).map((src, index) => (
            <button
              type="button"
              key={src}
              aria-label={`Ampliar imagen de ${gift.name}`}
              onClick={() => setSelectedImage(src)}
              className="relative flex h-full w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-xl bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D06B]"
            >
              <img
                src={src}
                alt={`${gift.name} (${index + 1})`}
                loading="lazy"
                decoding="async"
                onError={() => markFailed(src)}
                className="h-full w-full object-contain p-1 transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-[#0D291E]/85 px-2.5 py-1 text-[10px] font-semibold whitespace-nowrap text-[#FFFDF9] shadow-sm sm:text-xs">
                Toca para ampliar
              </span>
            </button>
          ))}
        </div>
      ) : validImages.length === 1 ? (
        <button
          type="button"
          aria-label={`Ampliar imagen de ${gift.name}`}
          onClick={() => setSelectedImage(validImages[0])}
          className="group/image relative aspect-[16/10] w-full cursor-zoom-in overflow-hidden bg-[#FFFDF9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F3D06B]"
        >
          <img
            src={validImages[0]}
            alt={gift.name}
            loading="lazy"
            decoding="async"
            onError={() => markFailed(validImages[0])}
            className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover/image:scale-[1.02]"
          />
          <span className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-[#0D291E]/85 px-2.5 py-1 text-[10px] font-semibold whitespace-nowrap text-[#FFFDF9] shadow-sm sm:text-xs">
            Toca para ampliar
          </span>
        </button>
      ) : (
        <div
          className="flex aspect-[16/10] w-full items-center justify-center bg-[#081A13]"
          aria-hidden="true"
        >
          <GiftIcon
            size={isLarge ? 44 : 36}
            weight="duotone"
            className="text-[#F3D06B]/60"
          />
        </div>
      )}

      <div className={`flex flex-1 flex-col ${isLarge ? "p-6 sm:p-7" : "p-5"}`}>
        <div className="mb-3 flex items-center justify-between gap-2">
          <OwnerSticker ownerId={gift.owner} large={isLarge} />
          {gift.size && (
            <span
              className={`inline-flex items-center rounded-full border border-[#F3D06B]/45 bg-[#F3D06B]/15 font-semibold tracking-tight text-[#F3D06B] ${
                isLarge ? "px-3.5 py-1 text-sm" : "px-3 py-1 text-xs"
              }`}
            >
              {gift.size}
            </span>
          )}
        </div>

        <h3
          className={`font-semibold tracking-tight text-[#FFFDF9] ${
            isLarge ? "text-xl leading-snug sm:text-2xl" : "text-lg leading-snug"
          } ${gift.note ? "" : "flex-1"}`}
        >
          {gift.name}
        </h3>

        {gift.note && (
          <p
            className={`mt-2.5 flex-1 text-[#FFFDF9]/80 ${
              isLarge ? "text-base leading-relaxed sm:text-lg" : "text-sm leading-relaxed"
            }`}
          >
            {gift.note}
          </p>
        )}

        {gift.url && (
          <div className="mt-5">
            <a
              href={gift.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#FFFDF9]/20 bg-[#13382A] font-semibold whitespace-nowrap text-[#FFFDF9] transition-colors hover:border-[#F3D06B]/50 hover:bg-[#184433] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D06B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D291E] ${
                isLarge
                  ? "min-h-[54px] px-6 py-3.5 text-lg"
                  : "min-h-[44px] px-4 py-2.5 text-sm"
              }`}
            >
              <span>Ver referencia</span>
              <ArrowSquareOut size={isLarge ? 20 : 16} weight="bold" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#03100B]/90 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Imagen ampliada de ${gift.name}`}
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative flex max-h-full max-w-full items-center justify-center">
            <img
              src={selectedImage}
              alt={gift.name}
              className="max-h-[88dvh] max-w-[94vw] object-contain"
              onClick={(event) => event.stopPropagation()}
            />
            <button
              type="button"
              aria-label="Cerrar imagen ampliada"
              onClick={() => setSelectedImage(null)}
              className="absolute right-2 top-2 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-[#0D291E]/90 text-[#FFFDF9] shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D06B]"
            >
              <X size={24} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
