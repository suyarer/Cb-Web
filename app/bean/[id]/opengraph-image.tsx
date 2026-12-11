/**
 * @file /bean/[id]/opengraph-image
 * @governing_law PLATFORM_ANAYASASI
 *
 * OG image generation (1200x630) for bean share link preview.
 * Uses reusable createOgImage from lib/ogImage.tsx.
 *
 * Sprint: share-2-alpha-web Commit 7
 */

import { getBeanDurum } from '@/lib/supabase/bean';
import { createOgImage, ogContentType, ogSize } from '@/lib/ogImage';

export const runtime = 'edge';
export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'ClubBeans etkinlik';

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Next 16: params bir Promise — await edilmezse params.id undefined olur ve görsel her zaman 'bulunamadı' basar
  // (canlı 2026-12-11: açık etkinliğin önizlemesi 'Etkinlik bulunamadı'; sprint baglanti-zinciri-acil-2026-12-11 H2).
  const { id } = await params;
  const durum = await getBeanDurum(id);

  // Görünmeyen durumlarda etkinlik adı karta YAZILMAZ (davetli etkinlik sızmaz); kısa kartta mekân yok (D1).
  if (durum.tur !== 'gorunur') {
    const baslik =
      durum.tur === 'ozel_kulup' ? 'Kulübe özel etkinlik' : durum.tur === 'hata' ? 'ClubBeans etkinliği' : 'Özel etkinlik';
    return createOgImage({ kicker: 'Etkinlik', title: baslik, subtitle: 'Uygulamada aç' });
  }
  const { bean, kisa, iptal, bitti } = durum;
  const alt = iptal ? 'İptal edildi' : bitti ? 'Sona erdi' : kisa ? (bean.club?.name ?? 'Kulüp üyelerine özel') : bean.venue_name;

  return createOgImage({
    kicker: 'Etkinlik',
    title: bean.title,
    subtitle: alt ?? undefined,
  });
}
