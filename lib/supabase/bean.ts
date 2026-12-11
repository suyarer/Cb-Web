/**
 * @module Supabase paylaşılan etkinlik okuması
 * @governing_law BEAN_ANAYASASI, ETKINLIK_ANAYASASI (görünürlük #32), KVKK_ANAYASASI K6
 *
 * Görünürlüğe YALNIZ RLS (beans_select_visibility → bean_visible_to) karar verir — eski `is_public = true` süzgeci
 * kanonik kuralla ayrışıp açık kulübün "üyelere özel" etkinliğini gizliyordu (sprint baglanti-zinciri-acil-2026-12-11).
 * Kolon izin listesi korunur. Karar mantığı: lib/beanPaylasimDurumu.ts (testli).
 *
 * Sprint: share-2-alpha-web Commit 5 · baglanti-zinciri-acil-2026-12-11
 */

import * as Sentry from '@sentry/nextjs';
import { cache } from 'react';
import { type BeanDurum, type BeanSatir, beanPaylasimDurumu, type PaylasimIstemci } from '@/lib/beanPaylasimDurumu';
import { supabaseAnon } from './client';

const KOLONLAR =
  'id, title, description, start_time, end_time, venue_name, category, club_id, visibility, is_cancelled, club:clubs(name, logo_url)';

function istemciKur(sb: NonNullable<typeof supabaseAnon>): PaylasimIstemci {
  return {
    async satirGetir(id) {
      const { data, error } = await sb.from('beans').select(KOLONLAR).eq('id', id).maybeSingle();
      return { data: (data as BeanSatir | null) ?? null, error };
    },
    async ipucuGetir(id) {
      const { data, error } = await sb.rpc('get_bean_gorunurluk_ipucu', { p_bean_id: id });
      return { data, error };
    },
  };
}

const istemci: PaylasimIstemci | null = supabaseAnon ? istemciKur(supabaseAnon) : null;

function yakala(hata: unknown, asama: string) {
  console.error('[paylasim] etkinlik okunamadı:', asama, hata);
  Sentry.captureException(hata instanceof Error ? hata : new Error(JSON.stringify(hata)), {
    tags: { alan: 'paylasim', tur: 'bean', asama },
  });
}

/** Aynı istekte sayfa + metadata tek okuma yapsın. */
export const getBeanDurum = cache((id: string): Promise<BeanDurum> => beanPaylasimDurumu(id, istemci, yakala));
