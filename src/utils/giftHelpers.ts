import { allListCopy, owners, type OwnerId } from "../data/gifts";

export type ListTab = "todos" | OwnerId;

const VALID_OWNER_TABS: readonly OwnerId[] = ["aaron", "abuelo"];

export function parseTabFromSearch(search: string): ListTab {
  const param = new URLSearchParams(search).get("lista")?.toLowerCase();
  if (param === "harian") return "aaron";
  if (param === "papito") return "abuelo";
  if (param && (VALID_OWNER_TABS as readonly string[]).includes(param)) {
    return param as OwnerId;
  }
  return "todos";
}

export function buildTabSearchPath(tab: ListTab): string {
  const url = new URL(window.location.href);
  if (tab === "todos") {
    url.searchParams.delete("lista");
  } else {
    url.searchParams.set("lista", tab);
  }
  return `${url.pathname}${url.search}${url.hash}`;
}

export function getHeroContent(tab: ListTab): {
  title: string;
  intro: string;
  accent?: string;
} {
  if (tab === "todos") {
    return {
      title: allListCopy.title,
      intro: allListCopy.intro,
    };
  }

  const owner = owners[tab];

  return {
    title: `Lista de regalos de ${owner.name}`,
    intro: owner.intro,
    accent: owner.accent,
  };
}

/**
 * Computes dark or off-white foreground text for any hex background
 * so owner accent stickers and tabs always stay readable.
 */
export function getContrastInk(hexColor: string): "#09090B" | "#FAFAFA" {
  const cleaned = hexColor.replace("#", "").trim();
  const fullHex =
    cleaned.length === 3
      ? cleaned
          .split("")
          .map((ch) => ch + ch)
          .join("")
      : cleaned;

  if (!/^[0-9a-fA-F]{6}$/.test(fullHex)) {
    return "#09090B";
  }

  const r = parseInt(fullHex.slice(0, 2), 16) / 255;
  const g = parseInt(fullHex.slice(2, 4), 16) / 255;
  const b = parseInt(fullHex.slice(4, 6), 16) / 255;

  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

  const luminance =
    0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);

  return luminance > 0.34 ? "#09090B" : "#FAFAFA";
}
