/**
 * @route /bean/[id]
 * @governing_law BEAN_ANAYASASI, ETKINLIK_ANAYASASI (görünürlük #32), GUVENLIK_ANAYASASI, KVKK_ANAYASASI K6, PLATFORM_ANAYASASI
 *
 * Paylaşılan etkinlik bağlantısının web sayfası. Görünürlüğe RLS (bean_visible_to) karar verir — lib/beanPaylasimDurumu.ts.
 * Durumlar (sprint baglanti-zinciri-acil-2026-12-11):
 *   açık, gelecek      → tam sayfa + SmartRedirect (uygulama/mağaza denemesi)
 *   üyelere özel (D1)  → kısa kart: ad + kulüp + tarih; açıklama/mekân YOK
 *   iptal / sona erdi  → şerit; mağazaya kendiliğinden atmaz (H3)
 *   kulübe özel / özel ya da yok / hata → PaylasimDurumEkrani (başlıksız, sızıntısız)
 *
 * Sprint: share-2-alpha-web Commit 7 · baglanti-zinciri-acil-2026-12-11
 */

import type { Metadata } from 'next';
import { PaylasimDurumEkrani } from '@/components/paylasim/PaylasimDurumEkrani';
import { SmartRedirect } from '@/components/SmartRedirect';
import { kampanyaTemiz, magazaLinki } from '@/lib/appLinks';
import { durumMetadata } from '@/lib/paylasimMeta';
import type { BeanDurum } from '@/lib/beanPaylasimDurumu';
import { getBeanDurum } from '@/lib/supabase/bean';

interface Props {
  params: Promise<{ id: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}

const KISA_NOT = 'Bu etkinlik kulüp üyelerine özel. Ayrıntılar ve katılım uygulamada.';
const IPTAL_NOT = 'Bu etkinlik iptal edildi ya da yeni tarihe taşındı. Güncel durumu uygulamada görebilirsin.';
const BITTI_NOT = 'Bu etkinlik sona erdi. Kulübün yeni etkinlikleri uygulamada.';

/** Görünmeyen durumların metni — etkinlik adı hiçbirinde yok. */
const DURUM_METNI: Record<'ozel_kulup' | 'ozel_ya_da_yok' | 'hata', { baslik: string; metin: string }> = {
  ozel_kulup: {
    baslik: 'Kulübe özel etkinlik',
    metin: 'Bu etkinliği yalnız kulübün üyeleri görebilir. Uygulamada giriş yapıp aç; üye değilsen kulübe katılma isteği gönderebilirsin.',
  },
  ozel_ya_da_yok: {
    baslik: 'Bu etkinlik özel ya da artık yok',
    metin: 'Bağlantı davetli bir etkinliğe ait olabilir ya da etkinlik kaldırılmış olabilir. Uygulamada açmayı dene.',
  },
  hata: {
    baslik: 'Etkinlik şu an yüklenemedi',
    metin: 'Bir aksilik oldu, bağlantıda sorun yok. Birazdan yeniden dene.',
  },
};

function aciklama(d: Extract<BeanDurum, { tur: 'gorunur' }>): string {
  if (d.iptal) return IPTAL_NOT;
  if (d.bitti) return BITTI_NOT;
  if (d.kisa) return KISA_NOT;
  const b = d.bean;
  return b.description?.slice(0, 160) ?? `${b.venue_name ? `${b.venue_name}'da ` : ''}etkinlik. ClubBeans'te keşfet.`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const durum = await getBeanDurum(id);

  if (durum.tur !== 'gorunur') {
    const m = DURUM_METNI[durum.tur];
    return durumMetadata(`/bean/${id}`, m.baslik, m.metin);
  }

  const { bean } = durum;
  const description = aciklama(durum);
  const dizinlenir = !durum.kisa && !durum.iptal;

  return {
    title: `${durum.iptal ? 'İptal edildi: ' : ''}${bean.title} — ClubBeans`,
    description,
    robots: dizinlenir ? undefined : { index: false, follow: false },
    openGraph: {
      title: bean.title,
      description,
      url: `https://www.clubbeans.com/bean/${id}`,
      siteName: 'ClubBeans',
      images: [{ url: `/bean/${id}/opengraph-image`, width: 1200, height: 630, alt: bean.title }],
      type: 'website',
      locale: 'tr_TR',
    },
    twitter: { card: 'summary_large_image', title: bean.title, description },
  };
}

export default async function BeanPage({ params, searchParams }: Props) {
  const { id } = await params;
  const sp = (await searchParams) ?? {};
  const durum = await getBeanDurum(id);

  // Mağaza linkleri kampanya etiketli (2026-09-29): reklam utm_campaign'i ya da masa kimliği → App Store ct / Play referrer
  const kampanya = kampanyaTemiz(sp.utm_campaign, `masa_${id.slice(0, 8)}`);
  const ortam = sp.utm_source ? 'reklam' : 'web';
  const deepLink = `clubbeans://bean/${id}`;

  if (durum.tur !== 'gorunur') {
    const m = DURUM_METNI[durum.tur];
    return (
      <PaylasimDurumEkrani
        etiket="Etkinlik"
        baslik={m.baslik}
        metin={m.metin}
        deepLink={deepLink}
        kampanya={kampanya}
        ortam={ortam}
        yenileHref={durum.tur === 'hata' ? `/bean/${id}` : undefined}
      />
    );
  }

  const { bean, kisa, iptal, bitti } = durum;
  const serit = iptal ? IPTAL_NOT : bitti ? BITTI_NOT : kisa ? KISA_NOT : null;
  const tarih = new Date(bean.start_time).toLocaleString('tr-TR', {
    timeZone: 'Europe/Istanbul',
    dateStyle: 'long',
    timeStyle: 'short',
  });

  return (
    <main className="min-h-screen bg-midnight text-white px-6 py-12">
      {/* Kendiliğinden uygulama/mağaza denemesi yalnız normal, gelecekteki etkinlikte (H3). */}
      {!serit && <SmartRedirect deepLink={deepLink} />}

      <div className="max-w-2xl mx-auto">
        <div className="text-acid font-mono text-xs uppercase tracking-widest mb-6">
          Etkinlik{bean.club?.name ? ` · ${bean.club.name}` : ''} · ClubBeans
        </div>

        {serit && (
          <p
            className={`mb-6 rounded-2xl px-5 py-4 text-base leading-relaxed ${
              iptal ? 'bg-red-950/60 text-red-200 border border-red-800' : 'bg-zinc-900 text-zinc-200 border border-zinc-700'
            }`}
          >
            {serit}
          </p>
        )}

        <h1 className={`text-4xl md:text-5xl font-bold leading-tight mb-6 ${iptal ? 'line-through text-zinc-400' : ''}`}>
          {bean.title}
        </h1>

        {!kisa && bean.description && <p className="text-zinc-300 text-lg leading-relaxed mb-8">{bean.description}</p>}

        {!kisa && bean.venue_name && <p className="text-zinc-400 mb-3">📍 {bean.venue_name}</p>}

        <p className="text-zinc-400 mb-12">🕒 {tarih}</p>

        {/* Manuel "Uygulamada Aç" — uygulama içi tarayıcı yedeği */}
        <a
          href={deepLink}
          className="inline-block bg-acid text-midnight font-bold px-8 py-4 rounded-full no-underline hover:bg-acid-400 transition"
        >
          Uygulamada Aç →
        </a>

        <div className="mt-12 text-center text-zinc-500 text-sm">
          <a href={magazaLinki('ios', kampanya, ortam)} className="underline mr-4">
            App Store
          </a>
          <a href={magazaLinki('android', kampanya, ortam)} className="underline">
            Google Play
          </a>
        </div>
      </div>
    </main>
  );
}

export const dynamic = 'force-dynamic';
export const revalidate = 60;
