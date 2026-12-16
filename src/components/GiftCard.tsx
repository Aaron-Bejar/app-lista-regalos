import { useState } from "react";
import { ArrowSquareOut, Gift as GiftIcon } from "@phosphor-icons/react";
import { type Gift } from "../data/gifts";
import { OwnerSticker } from "./OwnerSticker";

interface GiftCardProps {
  gift: Gift;
  /** En la lista de Papito se usa texto y botones mas grandes para lectura comoda. */
  comfortableMode?: boolean;
}

export function GiftCard({ gift, comfortableMode = false }: GiftCardProps) {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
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

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#FFFDF9]/15 bg-[#0D291E] shadow-lg transition-colors hover:border-[#F3D06B]/40">
      {validImages.length > 1 ? (
        <div className="grid aspect-[16/10] w-full grid-cols-2 gap-2.5 overflow-hidden bg-[#FFFDF9] p-3">
          {validImages.slice(0, 2).map((src, index) => (
            <div
              key={src}
              className="flex h-full w-full items-center justify-center overflow-hidden rounded-xl bg-white"
            >
              <img
                src={src}
                alt={`${gift.name} (${index + 1})`}
                loading="lazy"
                decoding="async"
                onError={() => markFailed(src)}
                className="h-full w-full object-contain p-1 transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
          ))}
        </div>
      ) : validImages.length === 1 ? (
        <div className="aspect-[16/10] w-full overflow-hidden bg-[#081A13]">
          <img
            src={validImages[0]}
            alt={gift.name}
            loading="lazy"
            decoding="async"
            onError={() => markFailed(validImages[0])}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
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
    </article>
  );
}
