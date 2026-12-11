/**
 * @route /club/[id]
 * @governing_law KULUP_ANAYASASI, KVKK_ANAYASASI K6, PLATFORM_ANAYASASI
 *
 * Public kulüp detay sayfası — mobile share link landing.
 * RLS gate: is_active=true. Inactive club → 404.
 *
 * Sprint: share-2-alpha-web Commit 8
 */

import type { Metadata } from 'next';
import { PaylasimDurumEkrani } from '@/components/paylasim/PaylasimDurumEkrani';
import { getClubDurum } from '@/lib/supabase/club';
import { durumMetadata } from '@/lib/paylasimMeta';
import { SmartRedirect } from '@/components/SmartRedirect';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const durum = await getClubDurum(id);

  if (durum.tur !== 'gorunur') {
    const hata = durum.tur === 'hata';
    return durumMetadata(
      `/club/${id}`,
      hata ? 'Kulüp şu an yüklenemedi' : 'Bu kulüp artık aktif değil',
      hata ? 'Bir aksilik oldu, birazdan yeniden dene.' : 'Kulüp kapatılmış ya da bağlantı hatalı olabilir.',
    );
  }

  const { club, gizli } = durum;
  const description = gizli
    ? `${club.name} gizli bir kulüp. Katılma isteğini ClubBeans uygulamasından gönderebilirsin.`
    : (club.description?.slice(0, 160) ?? `${club.name} kulübü ve etkinliklerini ClubBeans'te keşfet.`);

  return {
    title: `${club.name} — ClubBeans`,
    // Gizli kulüp arama motorlarına listelenmez (D7 — uygulamada da yalnız kimlik kartı; 7b bulgusu).
    robots: gizli ? { index: false, follow: false } : undefined,
    description,
    openGraph: {
      title: club.name,
      description,
      url: `https://www.clubbeans.com/club/${id}`,
      siteName: 'ClubBeans',
      images: [
        {
          url: `/club/${id}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: club.name,
        },
      ],
      type: 'website',
      locale: 'tr_TR',
    },
    twitter: {
      card: 'summary_large_image',
      title: club.name,
      description,
    },
  };
}

export default async function ClubPage({ params }: Props) {
  const { id } = await params;
  const durum = await getClubDurum(id);
  const deepLink = `clubbeans://club/${id}`;

  // Görünmeyen kulüp: genel "Bu sayfa yok" yerine neden + uygulamada aç; mağazaya kendiliğinden atmaz (H3).
  if (durum.tur !== 'gorunur') {
    const hata = durum.tur === 'hata';
    return (
      <PaylasimDurumEkrani
        etiket="Kulüp"
        baslik={hata ? 'Kulüp şu an yüklenemedi' : 'Bu kulüp artık aktif değil'}
        metin={
          hata
            ? 'Bir aksilik oldu, bağlantıda sorun yok. Birazdan yeniden dene.'
            : 'Kulüp kapatılmış ya da bağlantı hatalı olabilir. Uygulamada açmayı dene.'
        }
        deepLink={deepLink}
        kampanya={`kulup_${id.slice(0, 8)}`}
        ortam="web"
        yenileHref={hata ? `/club/${id}` : undefined}
      />
    );
  }
  const { club, gizli } = durum;

  return (
    <main className="min-h-screen bg-midnight text-white px-6 py-12">
      {/* Gizli kulüpte kişi önce açıklamayı okusun (D7) — kendiliğinden yönlendirme yok. */}
      {!gizli && <SmartRedirect deepLink={deepLink} />}

      <div className="max-w-2xl mx-auto">
        <div className="text-acid font-mono text-xs uppercase tracking-widest mb-6">
          Kulüp · ClubBeans
        </div>

        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
          {club.name}
        </h1>

        {gizli && (
          <p className="mb-8 rounded-2xl px-5 py-4 text-base leading-relaxed bg-zinc-900 text-zinc-200 border border-zinc-700">
            Bu gizli bir kulüp. Etkinliklerini ve üyelerini yalnız üyeler görür; katılma isteğini uygulamadan gönderebilirsin.
          </p>
        )}

        {!gizli && club.description && (
          <p className="text-zinc-300 text-lg leading-relaxed mb-8">
            {club.description}
          </p>
        )}

        {!gizli && club.member_count !== null && club.member_count > 0 && (
          <p className="text-zinc-400 mb-12">
            👥 {club.member_count.toLocaleString('tr-TR')} üye
          </p>
        )}

        <a
          href={deepLink}
          className="inline-block bg-acid text-midnight font-bold px-8 py-4 rounded-full no-underline hover:bg-acid-400 transition"
        >
          Uygulamada Aç →
        </a>

        <div className="mt-12 text-center text-zinc-500 text-sm">
          <a
            href="https://apps.apple.com/app/id6778042472"
            className="underline mr-4"
          >
            App Store
          </a>
          <a
            href="https://play.google.com/store/apps/details?id=com.clubbeans"
            className="underline"
          >
            Google Play
          </a>
        </div>
      </div>
    </main>
  );
}

export const dynamic = 'force-dynamic';
export const revalidate = 60;
