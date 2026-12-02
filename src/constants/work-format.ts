export const workFormats = ["text", "music", "web", "image"] as const;

export type WorkFormat = (typeof workFormats)[number];

export const workFormatLabels: Record<WorkFormat, string> = {
  text: "Texto",
  music: "Música",
  web: "Web (notícias e artigos online)",
  image: "Imagem",
};

export const publicWorkFormats: readonly WorkFormat[] = ["text", "music", "web"];