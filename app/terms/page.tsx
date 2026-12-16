import type { Metadata } from 'next';
import FooterLegal from '@/components/FooterLegal';
import Nav from '@/components/Nav';

export const metadata: Metadata = {
  title: 'Kullanım Şartları — ClubBeans',
  description: 'ClubBeans kullanım şartları ve hizmet sözleşmesi.',
  alternates: { canonical: 'https://clubbeans.com/terms' },
  openGraph: {
    title: 'Kullanım Şartları — ClubBeans',
    description: 'ClubBeans kullanım şartları ve hizmet sözleşmesi.',
    url: 'https://clubbeans.com/terms',
    type: 'article',
  },
};

export default function TermsPage() {
  return (
    <>
      <Nav />
      <main className="pt-32 pb-24 container-x">
        <article className="prose-legal">
          <h1>Kullanım Şartları</h1>
          <p className="text-sm text-zinc-500 font-mono">
            Yürürlük tarihi: 17 Nisan 2026 · Son güncelleme: 17 Nisan 2026
          </p>

          <p>
            ClubBeans uygulamasını (&quot;Hizmet&quot;) kullanarak, aşağıdaki şartları kabul etmiş
            sayılırsınız. Bu şartları kabul etmiyorsanız Hizmet&apos;i kullanmayın.
          </p>

          <h2>1. Tanımlar</h2>
          <ul>
            <li><strong>Bean:</strong> Uygulamanın kullanıcısı (topluluğun her bir tek tek üyesi)</li>
            <li><strong>Etkinlik:</strong> Başı sonu belli fiziksel buluşma</li>
            <li><strong>Kulüp:</strong> Etkinlik oluşturabilen topluluk sahibi hesap</li>
            <li><strong>Katıl:</strong> Etkinliğe dahil olma aksiyonu (ücretli ise &quot;biletini kap&quot;)</li>
            <li><strong>Bildirim:</strong> Uygulama içi ve push bildirimler</li>
            <li><strong>Topluluk:</strong> Bir kulübün üyeleri (Bean&apos;lerin oluşturduğu sosyal grup)</li>
          </ul>

          <h2>2. Hesap Açma</h2>
          <ul>
            <li>18 yaşını doldurmuş olmalısınız.</li>
            <li>Gerçek bilgilerle kayıt olmalısınız.</li>
            <li>Hesap güvenliğinizden siz sorumlusunuz.</li>
            <li>Her kullanıcı yalnızca 1 kulüp kurabilir.</li>
          </ul>

          <h2>3. İçerik Kuralları</h2>
          <p>Aşağıdaki içerikler <strong>yasaktır</strong>:</p>
          <ul>
            <li>Nefret söylemi, ayrımcılık, şiddet içeriği</li>
            <li>Cinsel istismar, çocuk istismarı, taciz</li>
            <li>Yanıltıcı bilgi, dolandırıcılık, spam</li>
            <li>Telif hakkı ihlali</li>
            <li>Yasadışı faaliyet teşviki</li>
            <li>Sahte etkinlik veya hayalet kayıt oluşturma</li>
          </ul>
          <p>
            Kurallara uymayan içerikler kaldırılır, tekrar eden ihlallerde hesap askıya alınır veya
            silinir.
          </p>
          <p>
            <strong>Çocuk güvenliği — sıfır tolerans:</strong> ClubBeans yalnızca 18 yaş ve üzeri
            yetişkinler içindir. Çocukların cinsel istismarı/sömürüsü (CSAE) ve çocuk cinsel istismarı
            materyali (CSAM) kesinlikle yasaktır; tespit edilen içerik derhal kaldırılır, hesap kalıcı
            olarak kapatılır ve yetkili makamlara (Türkiye yetkili birimleri ve NCMEC) bildirilir. Çocuk
            güvenliği standartlarımız:{' '}
            <a href="https://clubbeans.com/child-safety">clubbeans.com/child-safety</a>.
          </p>

          <h2>4. Etkinlik ve Bilet Kuralları</h2>
          <ul>
            <li>
              <strong>Etkinlik süresi:</strong> Host tarafından belirlenir. Çakışmasız
              tasarım ve katılımcı deneyimi için ortalama 3-4 saat önerilir; gerekli
              durumlarda daha kısa veya uzun aralıklar tanımlanabilir.
            </li>
            <li>
              <strong>Kapasite:</strong> Her etkinliğin sınırlı katılımcı kapasitesi vardır. Dolduğunda
              bekleme listesi (waitlist) devreye girer.
            </li>
            <li>
              <strong>İptal:</strong> Bir etkinliğe katılımınızı iptal edebilirsiniz. İptal zamanına
              göre TrustScore (güven puanı) etkilenebilir.
            </li>
            <li>
              <strong>Gelmeme (no-show):</strong> &quot;Katılıyorum&quot; dediğiniz halde gelmemeniz
              durumunda TrustScore&apos;unuz düşer.
            </li>
            <li>
              <strong>Haftalık limit:</strong> Her kulüp haftada en fazla 5 etkinlik oluşturabilir.
            </li>
          </ul>

          <h2>5. Ödeme ve Ücretler</h2>
          <ul>
            <li>
              Uygulamaya katılım şu an ücretsizdir. Gelecekte bazı etkinlikler ücretli olabilir;
              bu durumda fiyat etkinlik sayfasında açıkça gösterilir.
            </li>
            <li>
              Ücretli etkinlik iptali durumunda iade politikası etkinlik oluşturucusu tarafından belirlenir,
              uygulama sayfasında gösterilir.
            </li>
          </ul>

          <h2>6. Fikri Mülkiyet</h2>
          <ul>
            <li>
              Yüklediğiniz içeriklerin telif hakkı size aittir; bize Hizmet&apos;i sunmak için dünya
              çapında, ücretsiz, devredilebilir bir lisans verirsiniz.
            </li>
            <li>
              Uygulamanın kendisi, logosu ve tüm marka öğeleri ClubBeans&apos;e aittir.
            </li>
          </ul>

          <h2>7. Sorumluluk Reddi</h2>
          <p>
            ClubBeans, etkinliklerde gerçekleşen olaylardan, katılımcıların davranışlarından veya
            ürettiği içerikten sorumlu değildir. Etkinlikler kullanıcılar tarafından oluşturulur.
            Kendi güvenliğinizden siz sorumlusunuz.
          </p>

          <h2>8. Hesap Silme ve Sonlandırma</h2>
          <ul>
            <li>
              Hesabınızı dilediğiniz zaman silebilirsiniz. Bakınız:{' '}
              <a href="/delete-account/">/delete-account</a>
            </li>
            <li>
              Kurallara uymayan kullanıcıların hesapları uyarıya gerek kalmadan askıya alınabilir veya
              silinebilir.
            </li>
          </ul>

          <h2>9. Değişiklikler</h2>
          <p>
            Bu şartlar zaman zaman güncellenebilir. Önemli değişikliklerde uygulama içi bildirim ile
            bilgilendirirsiniz. Güncellemeden sonra Hizmet&apos;i kullanmaya devam etmeniz yeni
            şartları kabul ettiğiniz anlamına gelir.
          </p>

          <h2>10. Uyuşmazlık Çözümü</h2>
          <p>
            Bu şartlar Türkiye Cumhuriyeti kanunlarına tabidir. Uyuşmazlıklar İstanbul
            Mahkemeleri&apos;nde çözülür.
          </p>

          <h2>11. İletişim</h2>
          <p>
            Sorularınız için:{' '}
            <a href="mailto:support@clubbeans.com">support@clubbeans.com</a>
          </p>
        </article>
      </main>
      <FooterLegal />
    </>
  );
}
