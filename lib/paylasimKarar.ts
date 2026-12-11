/**
 * @module Paylaşılan gönderi ve kulüp bağlantısının durum kararı (saf; sorgu ve Sentry dışarıdan verilir)
 * @governing_law GUVENLIK_ANAYASASI (görünmeyen içerik varlığını sızdırmaz), KVKK_ANAYASASI K6, PLATFORM_ANAYASASI
 *
 * Etkinlikteki lib/beanPaylasimDurumu.ts ile aynı desen (sprint baglanti-zinciri-acil-2026-12-11, 7b sonrası): ağ ve Sentry
 * içermez → scripts/paylasimKarar.test.mts ağsız sınar. Gönderide satır yoksa NEDEN ayırt edilmez (H1); hata "yok" sayılmaz.
 */

export const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export interface Sorgu<T> {
  data: T | null;
  error: unknown;
}
export type Yakala = (hata: unknown, asama: string) => void;

// ---------- Gönderi ----------

export interface PostPublic {
  id: string;
  caption: string | null;
  created_at: string;
  media_url: string | null;
  author: { username: string; avatar_url: string | null } | null;
}

export interface PostHam {
  id: string;
  caption: string | null;
  created_at: string;
  media_url: string | null;
  author: unknown;
}

type HamYazar = { username: string; avatar_url: string | null; is_private: boolean; is_deleted: boolean };

export type PostDurum = { tur: 'gorunur'; post: PostPublic } | { tur: 'ozel_ya_da_yok' } | { tur: 'hata' };

export async function postDurumu(
  id: string,
  getir: ((id: string) => Promise<Sorgu<PostHam>>) | null,
  yakala: Yakala,
): Promise<PostDurum> {
  if (!UUID_RE.test(id)) return { tur: 'ozel_ya_da_yok' };
  if (!getir) {
    yakala(new Error('Supabase istemcisi yok (ortam değişkeni eksik)'), 'istemci');
    return { tur: 'hata' };
  }
  const { data, error } = await getir(id);
  if (error) {
    yakala(error, 'satir');
    return { tur: 'hata' };
  }
  if (!data) return { tur: 'ozel_ya_da_yok' };

  // profiles!user_id 1:1 ilişkisi dizi ya da nesne gelebilir
  const ham = data.author as HamYazar[] | HamYazar | null;
  const yazar = Array.isArray(ham) ? ham[0] : ham;
  // Yazar gizli/silinmiş → gönderi görünmez (RLS'e ek savunma)
  if (!yazar || yazar.is_private || yazar.is_deleted) return { tur: 'ozel_ya_da_yok' };

  return {
    tur: 'gorunur',
    post: {
      id: data.id,
      caption: data.caption,
      created_at: data.created_at,
      media_url: data.media_url,
      author: { username: yazar.username, avatar_url: yazar.avatar_url },
    },
  };
}

// ---------- Kulüp ----------

export interface ClubPublic {
  id: string;
  name: string;
  description: string | null;
  logo_url: string | null;
  member_count: number | null;
  is_private: boolean | null;
}

/** Gizli kulüpte uygulama gibi yalnız kimlik + katılma kartı (D7). Satır yok = pasif / moderasyon / hatalı bağlantı. */
export type ClubDurum = { tur: 'gorunur'; club: ClubPublic; gizli: boolean } | { tur: 'yok' } | { tur: 'hata' };

export async function clubDurumu(
  id: string,
  getir: ((id: string) => Promise<Sorgu<ClubPublic>>) | null,
  yakala: Yakala,
): Promise<ClubDurum> {
  if (!UUID_RE.test(id)) return { tur: 'yok' };
  if (!getir) {
    yakala(new Error('Supabase istemcisi yok (ortam değişkeni eksik)'), 'istemci');
    return { tur: 'hata' };
  }
  const { data, error } = await getir(id);
  if (error) {
    yakala(error, 'satir');
    return { tur: 'hata' };
  }
  if (!data) return { tur: 'yok' };
  return { tur: 'gorunur', club: data, gizli: data.is_private === true };
}
