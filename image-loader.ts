"use client";

import type { ImageLoaderProps } from "next/image";

/**
 * Les visuels produits sont déjà servis par le CDN Shopify, qui redimensionne
 * avec `width` et négocie AVIF/WebP selon le navigateur. On lui laisse ce
 * travail : l'optimiseur d'images de Vercel est plafonné et renvoie 402 une
 * fois le quota atteint, ce qui faisait disparaître les images (panier,
 * vignettes produit…). Les fichiers locaux sont renvoyés tels quels.
 */
export default function shopifyImageLoader({ src, width }: ImageLoaderProps): string {
  if (!src.startsWith("https://cdn.shopify.com/")) return src;
  const url = new URL(src);
  url.searchParams.set("width", String(width));
  // Le CDN Shopify choisit lui-même AVIF ou WebP via l'en-tête Accept.
  url.searchParams.delete("format");
  return url.toString();
}
