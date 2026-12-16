import { owners, type OwnerId } from "../data/gifts";
import { getContrastInk } from "../utils/giftHelpers";

interface OwnerStickerProps {
  ownerId: OwnerId;
  large?: boolean;
}

export function OwnerSticker({ ownerId, large = false }: OwnerStickerProps) {
  const owner = owners[ownerId];
  const ink = getContrastInk(owner.accent);

  return (
    <span
      className={`inline-flex items-center rounded-full font-semibold tracking-tight shadow-sm ring-1 ring-black/10 dark:ring-white/15 ${
        large ? "px-3.5 py-1 text-sm" : "px-3 py-1 text-xs"
      }`}
      style={{
        backgroundColor: owner.accent,
        color: ink,
      }}
    >
      {owner.name}
    </span>
  );
}
