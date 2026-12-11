/**
 * @file /post/[id]/opengraph-image
 * @governing_law PLATFORM_ANAYASASI
 *
 * Sprint: share-2-alpha-web Commit 10
 */

import { getPostDurum } from '@/lib/supabase/post';
import { createOgImage, ogContentType, ogSize } from '@/lib/ogImage';

export const runtime = 'edge';
export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'ClubBeans paylaşımı';

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Next 16: params bir Promise — await edilmezse params.id undefined olur ve görsel her zaman 'bulunamadı' basar
  // (canlı 2026-12-11: açık etkinliğin önizlemesi 'Etkinlik bulunamadı'; sprint baglanti-zinciri-acil-2026-12-11 H2).
  const { id } = await params;
  const durum = await getPostDurum(id);
  const post = durum.tur === 'gorunur' ? durum.post : null;

  // Geçici hatada kart NÖTR kalır: sosyal ağlar kartı önbelleğe alır, 'kaldırılmış' yazısı hata geçtikten sonra da görünürdü
  // (7b bulgusu, sprint baglanti-zinciri-acil-2026-12-11). Marka dili: 'Post' değil 'Gönderi'.
  const yedek = durum.tur === 'hata' ? 'ClubBeans gönderisi' : 'Özel ya da kaldırılmış gönderi';
  return createOgImage({
    kicker: 'Gönderi',
    title: post?.caption?.slice(0, 80) ?? yedek,
    subtitle: post?.author ? `@${post.author.username}` : 'Uygulamada aç',
  });
}
