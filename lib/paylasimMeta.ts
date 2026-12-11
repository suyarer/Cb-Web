/**
 * @module Görünmeyen paylaşım bağlantısının meta etiketleri
 * @governing_law GUVENLIK_ANAYASASI (içerik adı sızmaz), PLATFORM_ANAYASASI
 *
 * Görünmeyen durumda (özel / yok / hata) sayfa yalnız <title> veriyordu; og:title ve og:url sitenin genel değerine
 * düşüyordu → WhatsApp/Instagram önizlemesi nedeni söylemiyordu (7b kesim sorgusu f, baglanti-zinciri-acil-2026-12-11).
 * Burada YALNIZ durum metni kullanılır — içeriğin adı hiçbir alana konmaz. Arama motoruna kapalı.
 */
import type { Metadata } from 'next';

export function durumMetadata(yol: string, baslik: string, metin: string): Metadata {
  return {
    title: `${baslik} — ClubBeans`,
    description: metin,
    robots: { index: false, follow: false },
    openGraph: {
      title: baslik,
      description: metin,
      url: `https://www.clubbeans.com${yol}`,
      siteName: 'ClubBeans',
      images: [{ url: `${yol}/opengraph-image`, width: 1200, height: 630, alt: baslik }],
      type: 'website',
      locale: 'tr_TR',
    },
    twitter: { card: 'summary_large_image', title: baslik, description: metin },
  };
}
