export type OwnerId = "aaron" | "abuelo";

export interface OwnerConfig {
  name: string;
  label: string;
  accent: string;
  intro: string;
}

export interface Gift {
  id: string;
  owner: OwnerId;
  name: string;
  size?: string;
  note?: string;
  url?: string;
  image?: string;
  /** Usa "images" si quieres mostrar mas de una foto en la misma tarjeta. */
  images?: string[];
}

/**
 * Configuracion de cada lista.
 * Edita nombre, color de acento o texto de bienvenida aqui.
 */
export const owners: Record<OwnerId, OwnerConfig> = {
  aaron: {
    name: "Harian",
    label: "Harian",
    accent: "#FF5D7E",
    intro: "Ideas de regalo para Harian.",
  },
  abuelo: {
    name: "Papito",
    label: "Papito",
    accent: "#34D399",
    intro: "Ideas de regalo para Papito.",
  },
};

export const allListCopy = {
  title: "Listas de regalos",
  intro: "Ideas de regalo para Harian y Papito en un mismo lugar.",
};

/**
 * Lista de regalos.
 * Solo agrega o edita objetos dentro de este arreglo.
 */
export const gifts: Gift[] = [
  // Regalos de Harian
  {
    id: "harian-1",
    owner: "aaron",
    name: "Mica y carcasa para celular Xiaomi Redmi Note 11",
    note: "Donde lo compren, por favor pidan boleta o comprobante para poder ir a que me coloquen la mica.",
    images: ["/regalos/harian/mica.webp", "/regalos/harian/carcasa.webp"],
  },
  {
    id: "harian-2",
    owner: "aaron",
    name: "Polo deportivo",
    size: "Talla M",
    note: "Parecido al de la imagen, pero en otro color que sea neutro.",
    images: ["/regalos/harian/polo1.webp", "/regalos/harian/poloatras.webp"],
  },
  {
    id: "harian-3",
    owner: "aaron",
    name: "Sandalias Hombre Doo Australia",
    size: "Talla 42",
    url: "https://www.falabella.com.pe/falabella-pe/product/883894534/sandalias-hombre/883894540",
    image: "/regalos/harian/sandalia.webp",
  },

  // Regalos de Papito (4 ejemplos)
  {
    id: "abuelo-1",
    owner: "abuelo",
    name: "Gorra clasica de algodon respirable",
    url: "https://www.amazon.com/s?k=cotton+classic+cap",
    image: "https://picsum.photos/seed/abuelo-cap/720/520",
  },
  {
    id: "abuelo-2",
    owner: "abuelo",
    name: "Chompa abierta de punto suave con botones",
    url: "https://www.amazon.com/s?k=mens+button+cardigan+sweater",
    image: "https://picsum.photos/seed/abuelo-cardigan/720/520",
  },
  {
    id: "abuelo-3",
    owner: "abuelo",
    name: "Pantuflas antideslizantes con plantilla acolchada",
    url: "https://www.amazon.com/s?k=non+slip+cushioned+slippers",
    image: "https://picsum.photos/seed/abuelo-slippers/720/520",
  },
  {
    id: "abuelo-4",
    owner: "abuelo",
    name: "Radio portatil AM/FM con dial grande",
    url: "https://www.amazon.com/s?k=portable+am+fm+radio+large+dial",
    image: "https://picsum.photos/seed/abuelo-radio/720/520",
  },
];
