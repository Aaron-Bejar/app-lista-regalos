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

  // Regalos de Papito
  {
    id: "abuelo-1",
    owner: "abuelo",
    name: "Polo manga larga",
    size: "Talla L",
    note: "De preferencia con cuello de camisa y un estilo un poco camisero.",
    image: "/regalos/papito/polomangalarga.webp",
  },
  {
    id: "abuelo-2",
    owner: "abuelo",
    name: "Polo camisero",
    size: "Talla L",
    image: "/regalos/papito/polocamisero.webp",
  },
];
