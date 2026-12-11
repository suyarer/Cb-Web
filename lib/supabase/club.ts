/**
 * @module Supabase paylaşılan kulüp okuması
 * @governing_law KULUP_ANAYASASI, KVKK_ANAYASASI K6, GUVENLIK_ANAYASASI
 *
 * is_active=true + kolon izin listesi; RLS clubs_public_read_active_v2. Karar mantığı: lib/paylasimKarar.ts (testli).
 * logo_url: clubs.avatar_url YOK (BLINDSPOT REACT-NATIVE-M1, 42703).
 *
 * Sprint: share-2-alpha-web Commit 5 · baglanti-zinciri-acil-2026-12-11
 */

import * as Sentry from '@sentry/nextjs';
import { cache } from 'react';
import { type ClubDurum, type ClubPublic, clubDurumu } from '@/lib/paylasimKarar';
import { supabaseAnon } from './client';

export type { ClubDurum, ClubPublic } from '@/lib/paylasimKarar';

function getirKur(sb: NonNullable<typeof supabaseAnon>) {
  return async (id: string) => {
    const { data, error } = await sb
      .from('clubs')
      .select('id, name, description, logo_url, member_count, is_private')
      .eq('id', id)
      .eq('is_active', true)
      .maybeSingle();
    return { data: (data as ClubPublic | null) ?? null, error };
  };
}

const getir = supabaseAnon ? getirKur(supabaseAnon) : null;

function yakala(hata: unknown, asama: string) {
  console.error('[paylasim] kulüp okunamadı:', asama, hata);
  Sentry.captureException(hata instanceof Error ? hata : new Error(JSON.stringify(hata)), {
    tags: { alan: 'paylasim', tur: 'club', asama },
  });
}

export const getClubDurum = cache((id: string): Promise<ClubDurum> => clubDurumu(id, getir, yakala));
