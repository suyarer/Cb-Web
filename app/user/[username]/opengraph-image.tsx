/**
 * @file /user/[username]/opengraph-image
 * @governing_law PLATFORM_ANAYASASI
 *
 * Sprint: share-2-alpha-web Commit 9
 */

import { fetchUserPublic } from '@/lib/supabase/user';
import { createOgImage, ogContentType, ogSize } from '@/lib/ogImage';

export const runtime = 'edge';
export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'ClubBeans Bean profili';

export default async function Image({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  // Next 16: params bir Promise — await edilmezse params.username undefined olur ve görsel her zaman 'bulunamadı' basar
  // (canlı 2026-12-11: açık etkinliğin önizlemesi 'Etkinlik bulunamadı'; sprint baglanti-zinciri-acil-2026-12-11 H2).
  const { username } = await params;
  const user = await fetchUserPublic(username);

  return createOgImage({
    kicker: 'Bean',
    title: user ? `@${user.username}` : 'Bean bulunamadı',
    subtitle: user?.bio ?? undefined,
  });
}
