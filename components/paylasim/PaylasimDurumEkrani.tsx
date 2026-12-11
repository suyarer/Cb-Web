/**
 * @component PaylasimDurumEkrani
 * @governing_law PLATFORM_ANAYASASI, GUVENLIK_ANAYASASI (davetli içerik başlıksız), MARKA (Bean = kullanıcı)
 *
 * Paylaşılan etkinlik / gönderi / kulüp bağlantısı görüntülenemediğinde genel "Bu sayfa yok" yerine NEDENİ söyleyen
 * ekran (sprint baglanti-zinciri-acil-2026-12-11). Kendiliğinden mağazaya YÖNLENDİRMEZ (SmartRedirect yok — H3):
 * kişi metni okur, isterse uygulamada açar ya da indirir. İçeriğin adı/başlığı bu ekrana VERİLMEZ (sızıntı yok).
 */

import { magazaLinki } from '@/lib/appLinks';

interface Props {
  /** Üst etiket: "Etkinlik", "Gönderi", "Kulüp". */
  etiket: string;
  baslik: string;
  metin: string;
  /** clubbeans://… — uygulama kuruluysa içeriği orada açar. */
  deepLink: string;
  kampanya: string;
  ortam: string;
  /** Geçici hata: aynı sayfayı yeniden yükleyen bağlantı. */
  yenileHref?: string;
}

export function PaylasimDurumEkrani({ etiket, baslik, metin, deepLink, kampanya, ortam, yenileHref }: Props) {
  return (
    <main className="min-h-screen bg-midnight text-white px-6 py-12">
      <div className="max-w-2xl mx-auto">
        <div className="text-acid font-mono text-xs uppercase tracking-widest mb-6">{etiket} · ClubBeans</div>

        <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-6">{baslik}</h1>
        <p className="text-zinc-300 text-lg leading-relaxed mb-10">{metin}</p>

        <div className="flex flex-wrap gap-3">
          {yenileHref && (
            <a
              href={yenileHref}
              className="inline-block border border-zinc-600 text-white font-bold px-8 py-4 rounded-full no-underline hover:border-zinc-400 transition"
            >
              Yeniden dene
            </a>
          )}
          <a
            href={deepLink}
            className="inline-block bg-acid text-midnight font-bold px-8 py-4 rounded-full no-underline hover:bg-acid-400 transition"
          >
            Uygulamada Aç →
          </a>
        </div>

        <p className="mt-12 text-zinc-500 text-sm">
          Uygulama yüklü değil mi?{' '}
          <a href={magazaLinki('ios', kampanya, ortam)} className="underline mr-3">
            App Store
          </a>
          <a href={magazaLinki('android', kampanya, ortam)} className="underline">
            Google Play
          </a>
        </p>
      </div>
    </main>
  );
}
