/**
 * @module Supabase paylaşılan gönderi okuması
 * @governing_law KULLANICI_ANAYASASI M21, KVKK_ANAYASASI K6, GUVENLIK_ANAYASASI
 *
 * Defense-in-depth: posts_privacy_select RLS karmaşık (private/follow/club/blok) — anon için yalnız açık profillerin
 * gönderileri görünür. Kolon izin listesi + yazar süzgeci. Karar mantığı: lib/paylasimKarar.ts (testli).
 *
 * Sprint: share-2-alpha-web Commit 5 · baglanti-zinciri-acil-2026-12-11
 */

import * as Sentry from '@sentry/nextjs';
import { cache } from 'react';
import { type PostDurum, type PostHam, postDurumu } from '@/lib/paylasimKarar';
import { supabaseAnon } from './client';

export type { PostDurum, PostPublic } from '@/lib/paylasimKarar';

const KOLONLAR = 'id, caption, created_at, media_url, author:profiles!user_id(username, avatar_url, is_private, is_deleted)';

function getirKur(sb: NonNullable<typeof supabaseAnon>) {
  return async (id: string) => {
    const { data, error } = await sb.from('posts').select(KOLONLAR).eq('id', id).maybeSingle();
    return { data: (data as unknown as PostHam | null) ?? null, error };
  };
}

const getir = supabaseAnon ? getirKur(supabaseAnon) : null;

function yakala(hata: unknown, asama: string) {
  console.error('[paylasim] gönderi okunamadı:', asama, hata);
  Sentry.captureException(hata instanceof Error ? hata : new Error(JSON.stringify(hata)), {
    tags: { alan: 'paylasim', tur: 'post', asama },
  });
}

/** Aynı istekte sayfa + metadata + kart tek okuma yapsın. */
export const getPostDurum = cache((id: string): Promise<PostDurum> => postDurumu(id, getir, yakala));
