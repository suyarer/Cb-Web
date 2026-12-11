/**
 * @module Supabase club public fetch
 * @governing_law KULUP_ANAYASASI, KVKK_ANAYASASI K6
 *
 * is_active=true + cb-web column allowlist.
 * RLS gate: clubs_public_read_active_v2 (is_active=true zaten enforce eder).
 *
 * Sprint: share-2-alpha-web Commit 5
 */

import * as Sentry from '@sentry/nextjs';
import { cache } from 'react';
import { supabaseAnon } from './client';

// Sıkı biçim: gevşek desen 36 karakterlik bozuk kimliği sorguya yolluyor → 22P02 → yanlış 'yüklenemedi' + Sentry gürültüsü (7b).
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export interface ClubPublic {
  id: string;
  name: string;
  description: string | null;
  logo_url: string | null; // clubs.avatar_url YOK — kolon adı logo_url (BLINDSPOT REACT-NATIVE-M1, 42703)
  member_count: number | null;
  is_private: boolean | null;
}

/**
 * Paylaşılan kulüp bağlantısının durumu (sprint baglanti-zinciri-acil-2026-12-11). Gizli kulüpte uygulama üye olmayana
 * yalnız kimlik + katılma kartı gösterir; web de açıklama ve üye sayısını göstermez (D7). Satır yok = pasif kulüp,
 * moderasyondaki sahip ya da hatalı bağlantı — ayırt edilmez. Hata Sentry'ye gider.
 */
export type ClubDurum = { tur: 'gorunur'; club: ClubPublic; gizli: boolean } | { tur: 'yok' } | { tur: 'hata' };

function yakala(hata: unknown) {
  console.error('[paylasim] kulüp okunamadı:', hata);
  Sentry.captureException(hata instanceof Error ? hata : new Error(JSON.stringify(hata)), {
    tags: { alan: 'paylasim', tur: 'club', asama: 'satir' },
  });
}

export const getClubDurum = cache(async (id: string): Promise<ClubDurum> => {
  if (!UUID_RE.test(id)) return { tur: 'yok' };
  if (!supabaseAnon) {
    yakala(new Error('Supabase istemcisi yok (ortam değişkeni eksik)'));
    return { tur: 'hata' };
  }

  const { data, error } = await supabaseAnon
    .from('clubs')
    .select('id, name, description, logo_url, member_count, is_private')
    .eq('id', id)
    .eq('is_active', true)
    .maybeSingle();

  if (error) {
    yakala(error);
    return { tur: 'hata' };
  }
  if (!data) return { tur: 'yok' };
  const club = data as ClubPublic;
  return { tur: 'gorunur', club, gizli: club.is_private === true };
});
