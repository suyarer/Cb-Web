/**
 * @module Paylaşılan etkinlik bağlantısının durumu (saf karar + bağımlılığı enjekte edilen getirici)
 * @governing_law ETKINLIK_ANAYASASI (görünürlük #32), GUVENLIK_ANAYASASI (davetli etkinlik başlıksız), KVKK_ANAYASASI K6
 *
 * Kök neden (sprint baglanti-zinciri-acil-2026-12-11): web eskiden kendi kuralını (`is_public = true`) uyguluyordu; uygulama
 * ve RLS ise kanonik kuralı (`bean_visible_to`) kullanıyor. Açık kulübün "üyelere özel" etkinliği uygulamada herkese
 * görünürken web'de "bulunamadı" diyordu (Amasya 12.12, 11 ziyaretçi). Artık görünürlüğe YALNIZ RLS karar verir; satır
 * gelmezse uygulamanın kullandığı `get_bean_gorunurluk_ipucu` RPC'si sorulur (davetli = not_found ile birebir, sızmaz).
 * Hata ile "yok" ayrıdır: hata Sentry'ye gider ve "şu an yüklenemedi" gösterilir.
 */

export interface BeanSatir {
  id: string;
  title: string;
  description: string | null;
  start_time: string;
  end_time: string | null;
  venue_name: string | null;
  category: string | null;
  club_id: string | null;
  visibility: string | null;
  is_cancelled: boolean | null;
  club: { name: string; logo_url: string | null } | null;
}

/** Görünür etkinlik: `kisa` = kulüp üyelerine özel (D1: ad + kulüp + tarih; açıklama/mekân gösterilmez). */
export type BeanDurum =
  | { tur: 'gorunur'; bean: BeanSatir; kisa: boolean; bitti: boolean; iptal: boolean }
  | { tur: 'ozel_kulup' }
  | { tur: 'ozel_ya_da_yok' }
  | { tur: 'hata' };

export interface SorguSonucu<T> {
  data: T | null;
  error: unknown;
}

export interface PaylasimIstemci {
  satirGetir(id: string): Promise<SorguSonucu<BeanSatir>>;
  ipucuGetir(id: string): Promise<SorguSonucu<unknown>>;
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
/** end_time boş etkinliklerde (2026-12-11: 161 satır) bitiş = başlangıç + 3 saat. */
const VARSAYILAN_SURE_MS = 3 * 60 * 60 * 1000;

export function bittiMi(start: string, end: string | null, simdi: Date): boolean {
  const bitis = end ? Date.parse(end) : Date.parse(start) + VARSAYILAN_SURE_MS;
  return Number.isFinite(bitis) && bitis < simdi.getTime();
}

/** RPC yanıtı `{ durum: 'visible' | 'not_found' | 'auth_required' | 'members_private' }`. */
function ipucuDurumu(data: unknown): string | null {
  if (data && typeof data === 'object' && 'durum' in data) {
    const d = (data as { durum: unknown }).durum;
    return typeof d === 'string' ? d : null;
  }
  return null;
}

export function satirdanDurum(bean: BeanSatir, simdi: Date): BeanDurum {
  return {
    tur: 'gorunur',
    bean,
    kisa: bean.visibility === 'members',
    bitti: bittiMi(bean.start_time, bean.end_time, simdi),
    iptal: bean.is_cancelled === true,
  };
}

/**
 * Bağlantının durumu. `yakala` yalnız gerçek hatada çağrılır (Sentry). Sıra: RLS satırı → ipucu → karar.
 */
export async function beanPaylasimDurumu(
  id: string,
  istemci: PaylasimIstemci | null,
  yakala: (hata: unknown, asama: string) => void,
  simdi: Date = new Date(),
): Promise<BeanDurum> {
  if (!UUID_RE.test(id)) return { tur: 'ozel_ya_da_yok' };
  if (!istemci) {
    yakala(new Error('Supabase istemcisi yok (ortam değişkeni eksik)'), 'istemci');
    return { tur: 'hata' };
  }

  const satir = await istemci.satirGetir(id);
  if (satir.error) {
    yakala(satir.error, 'satir');
    return { tur: 'hata' };
  }
  if (satir.data) return satirdanDurum(satir.data, simdi);

  const ipucu = await istemci.ipucuGetir(id);
  if (ipucu.error) {
    yakala(ipucu.error, 'ipucu');
    return { tur: 'hata' };
  }
  const durum = ipucuDurumu(ipucu.data);
  if (durum === 'auth_required' || durum === 'members_private') return { tur: 'ozel_kulup' };
  if (durum === 'visible') {
    // RLS satırı vermedi ama kural görünür diyor: iki kural ayrışmış demektir — sessiz geçme.
    yakala(new Error('bean_visible_to görünür dedi, RLS satırı dönmedi'), 'ayrisma');
    return { tur: 'hata' };
  }
  return { tur: 'ozel_ya_da_yok' };
}
