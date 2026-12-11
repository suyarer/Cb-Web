/**
 * @file /club/[id]/opengraph-image
 * @governing_law PLATFORM_ANAYASASI
 *
 * Sprint: share-2-alpha-web Commit 8
 */

import { getClubDurum } from '@/lib/supabase/club';
import { createOgImage, ogContentType, ogSize } from '@/lib/ogImage';

export const runtime = 'edge';
export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'ClubBeans kulüp';

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Next 16: params bir Promise — await edilmezse params.id undefined olur ve görsel her zaman 'bulunamadı' basar
  // (canlı 2026-12-11: açık etkinliğin önizlemesi 'Etkinlik bulunamadı'; sprint baglanti-zinciri-acil-2026-12-11 H2).
  const { id } = await params;
  const durum = await getClubDurum(id);
  if (durum.tur !== 'gorunur') return createOgImage({ kicker: 'Kulüp', title: 'ClubBeans kulübü', subtitle: 'Uygulamada aç' });
  const { club, gizli } = durum;

  return createOgImage({
    kicker: 'Kulüp',
    title: club.name,
    subtitle: gizli
      ? 'Gizli kulüp'
      : club.member_count !== null && club.member_count > 0
        ? `${club.member_count.toLocaleString('tr-TR')} üye`
        : undefined,
  });
}
