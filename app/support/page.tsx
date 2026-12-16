import type { Metadata } from 'next';
import FooterLegal from '@/components/FooterLegal';
import Nav from '@/components/Nav';

export const metadata: Metadata = {
  title: 'Destek — ClubBeans',
  description: 'ClubBeans destek merkezi. Sıkça sorulan sorular ve iletişim kanalları.',
  alternates: { canonical: 'https://clubbeans.com/support' },
  openGraph: {
    title: 'Destek — ClubBeans',
    description: 'ClubBeans destek merkezi.',
    url: 'https://clubbeans.com/support',
    type: 'article',
  },
};

const faqs = [
  {
    q: 'ClubBeans nedir?',
    a: 'ClubBeans, etkinlik odaklı anti-platform topluluk uygulamasıdır. Yakınındaki başı sonu belli, samimi buluşmaları keşfedebilir, kendi kulübünü kurabilir veya mevcut topluluklara katılabilirsin.',
  },
  {
    q: 'App Store ve Google Play\'de mi?',
    a: 'Evet — App Store ve Google Play\'de yayında. Ücretsiz indirip hemen kullanmaya başlayabilirsin.',
  },
  {
    q: 'Neden "anti-platform"?',
    a: 'Büyük sosyal platformlar kullanıcıyı ürün olarak görür: veriyi satar, algoritma manipüle eder, dikkat ekonomisi kurar. ClubBeans topluluğun kendisini merkeze koyar. Veri satmıyoruz, reklam göstermiyoruz ve davranışını reklam için kullanmıyoruz. Akışı sana uygun etkinlikleri bulman için sıralıyoruz; bu kişiselleştirmeyi Ayarlar’dan kapatabilirsin — kiminle buluşacağını sen seçersin.',
  },
  {
    q: 'Kulüp kurmak için ne gerekli?',
    a: 'Hesap doğrulaması tamamlandıktan sonra uygulamadan tek tıkla kulüp oluşturabilirsin. Her kullanıcı yalnızca 1 kulüp kurabilir. Kulüp sahibi haftada en fazla 5 etkinlik düzenleyebilir.',
  },
  {
    q: 'Etkinliği iptal ettim, TrustScore\'uma etkisi olur mu?',
    a: 'İptal zamanına göre değişir. Erken iptalde (72 saat öncesinde) etki yok. Son 24 saatte iptal TrustScore\'unu hafif etkiler. Gelmeme (no-show) — yani "geleceğim" dediğin halde gelmemek — belirgin puan düşüşü yaratır.',
  },
  {
    q: 'Verilerim güvende mi?',
    a: 'Evet. Supabase AB/Frankfurt sunucularında saklanır, KVKK ve GDPR uyumluyuz. Kimse veriyi satmıyor. Detaylar: /privacy sayfası.',
  },
  {
    q: 'Kimlik doğrulama zorunlu mu?',
    a: 'Temel kullanım için zorunlu değil. İki durumda istenir: kulübünün ilk etkinliğini yayınlarken ve etkinlik sahibinin kimlik doğrulaması şartı koyduğu bir etkinliğe yer ayırırken. Doğrulama Didit üzerinden yapılır; belge ve yüz görüntüleri bizde saklanmaz. Bizde doğrulama sonucu, kimlikteki ad-soyad ve belge numarasının geri döndürülemez özeti tutulur.',
  },
  {
    q: 'Hesabımı nasıl silerim?',
    a: 'Uygulamada Profil sekmesindeki dişli simgesine (Ayarlar) dokun, Giriş İşlemleri bölümünde Hesabı Sil\'i seçip onayla. Uygulamaya erişemiyorsan /delete-account sayfasındaki e-posta yoluyla talep gönderebilirsin. Hesabın hemen kapanır, hesap kaydın 30 gün içinde kalıcı olarak silinir; silme geri alınamaz.',
  },
];

export default function SupportPage() {
  return (
    <>
      <Nav />
      <main className="pt-32 pb-24 container-x">
        <div className="prose-legal">
          <div className="text-xs uppercase tracking-[0.3em] text-acid mb-6 font-mono">Destek</div>
          <h1>Nasıl yardımcı olabiliriz?</h1>

          <p className="text-lg">
            Sorun mu yaşıyorsun? Önce aşağıdaki sıkça sorulan sorulara göz at. Cevabı bulamazsan{' '}
            <a href="mailto:support@clubbeans.com">support@clubbeans.com</a> adresine e-posta gönder —
            48 saat içinde geri dönüş yaparız.
          </p>

          <h2>Sıkça Sorulan Sorular</h2>

          <div className="not-prose space-y-4 mt-8">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group bg-elevated border border-border rounded-2xl open:border-acid/30 transition"
              >
                <summary className="list-none cursor-pointer px-6 py-5 flex justify-between items-center gap-4">
                  <span className="font-semibold text-white">{faq.q}</span>
                  <span className="text-acid text-xl transition group-open:rotate-45">+</span>
                </summary>
                <div className="px-6 pb-5 text-zinc-400 leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>

          <h2>İletişim</h2>
          <ul>
            <li>
              <strong>Genel destek:</strong>{' '}
              <a href="mailto:support@clubbeans.com">support@clubbeans.com</a>
            </li>
            <li>
              <strong>Gizlilik &amp; KVKK:</strong>{' '}
              <a href="mailto:privacy@clubbeans.com">privacy@clubbeans.com</a>
            </li>
            <li>
              <strong>İş birliği &amp; basın:</strong>{' '}
              <a href="mailto:info@clubbeans.com">info@clubbeans.com</a>
            </li>
          </ul>

          <p className="text-sm text-zinc-500 font-mono mt-12">
            Ortalama yanıt süresi: 24-48 saat (hafta içi).
          </p>
        </div>
      </main>
      <FooterLegal />
    </>
  );
}
