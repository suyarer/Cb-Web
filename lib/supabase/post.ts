/**
 * @module Supabase post public fetch
 * @governing_law KULLANICI_ANAYASASI M21, KVKK_ANAYASASI K6
 *
 * Defense-in-depth: posts_privacy_select RLS karmaşık (private/follow/club/blok)
 * — anon için sadece public profile'lara ait post'lar görünür.
 * Column allowlist + 2-layer profile join filter.
 *
 * Sprint: share-2-alpha-web Commit 5
 */

import * as Sentry from '@sentry/nextjs';
import { cache } from 'react';
import { supabaseAnon } from './client';

// Sıkı biçim: gevşek desen 36 karakterlik bozuk kimliği sorguya yolluyor → 22P02 → yanlış 'yüklenemedi' + Sentry gürültüsü (7b).
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export interface PostPublic {
  id: string;
  caption: string | null;
  created_at: string;
  media_url: string | null;
  author: {
    username: string;
    avatar_url: string | null;
  } | null;
}

/**
 * Paylaşılan gönderi bağlantısının durumu (sprint baglanti-zinciri-acil-2026-12-11). Satır yoksa nedeni AYIRT EDİLMEZ:
 * gizli yazar / moderasyon / gizli kulüp / silinmiş hepsi tek "özel ya da yok" — ayırmak gönderinin varlığını sızdırır (H1).
 * Hata ayrı: Sentry'ye gider, "şu an yüklenemedi" gösterilir.
 */
export type PostDurum = { tur: 'gorunur'; post: PostPublic } | { tur: 'ozel_ya_da_yok' } | { tur: 'hata' };

function yakala(hata: unknown) {
  console.error('[paylasim] gönderi okunamadı:', hata);
  Sentry.captureException(hata instanceof Error ? hata : new Error(JSON.stringify(hata)), {
    tags: { alan: 'paylasim', tur: 'post', asama: 'satir' },
  });
}

export const getPostDurum = cache(async (id: string): Promise<PostDurum> => {
  if (!UUID_RE.test(id)) return { tur: 'ozel_ya_da_yok' };
  if (!supabaseAnon) {
    yakala(new Error('Supabase istemcisi yok (ortam değişkeni eksik)'));
    return { tur: 'hata' };
  }
  const sonuc = await fetchPostPublic(id);
  if (sonuc === HATA) return { tur: 'hata' };
  return sonuc ? { tur: 'gorunur', post: sonuc } : { tur: 'ozel_ya_da_yok' };
});

const HATA = Symbol('hata');

async function fetchPostPublic(id: string): Promise<PostPublic | null | typeof HATA> {
  if (!supabaseAnon) return null;

  const { data, error } = await supabaseAnon
    .from('posts')
    .select(
      'id, caption, created_at, media_url, author:profiles!user_id(username, avatar_url, is_private, is_deleted)',
    )
    .eq('id', id)
    .maybeSingle();

  if (error) {
    yakala(error);
    return HATA;
  }
  if (!data) return null;

  // Supabase relation array → first element (profiles!user_id 1:1)
  type RawAuthor = {
    username: string;
    avatar_url: string | null;
    is_private: boolean;
    is_deleted: boolean;
  };
  const authorRaw = (data as unknown as { author: RawAuthor[] | RawAuthor | null }).author;
  const author = Array.isArray(authorRaw) ? authorRaw[0] : authorRaw;

  // Defense-in-depth: post author private/deleted ise post'u gizle
  if (!author || author.is_private || author.is_deleted) return null;

  return {
    id: data.id,
    caption: data.caption,
    created_at: data.created_at,
    media_url: data.media_url,
    author: { username: author.username, avatar_url: author.avatar_url },
  };
}
