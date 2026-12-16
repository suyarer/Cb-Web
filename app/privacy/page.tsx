import type { Metadata } from 'next';
import FooterLegal from '@/components/FooterLegal';
import Nav from '@/components/Nav';

export const metadata: Metadata = {
  title: 'Gizlilik Politikası — ClubBeans',
  description: 'ClubBeans gizlilik politikası — KVKK ve GDPR uyumlu.',
  alternates: { canonical: 'https://clubbeans.com/privacy' },
  openGraph: {
    title: 'Gizlilik Politikası — ClubBeans',
    description: 'KVKK ve GDPR uyumlu gizlilik politikası.',
    url: 'https://clubbeans.com/privacy',
    type: 'article',
  },
};

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main className="pt-32 pb-24 container-x">
        <article className="prose-legal">
          <h1>Gizlilik Politikası</h1>
          <p className="text-sm text-zinc-500 font-mono">
            Yürürlük tarihi: 17 Nisan 2026 · Son güncelleme: 16 Aralık 2026
          </p>

          <p>
            ClubBeans (&quot;biz&quot;, &quot;uygulama&quot;) olarak kişisel verilerinizin gizliliğine
            önem veriyoruz. Bu politika, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) ve
            Avrupa Birliği Genel Veri Koruma Tüzüğü (GDPR) uyumluluğu çerçevesinde hazırlanmıştır.
          </p>

          <h2>1. Veri Sorumlusu</h2>
          <p>
            Veri sorumlusu: <strong>CLUBBEANS TEKNOLOJİ LTD ŞTİ</strong>, Dere Mah. Cavit Öztürk Sokak
            No:16, Merkez/Amasya. Aşağıdaki iletişim kanallarından ulaşabilirsiniz:
          </p>
          <ul>
            <li>E-posta: <a href="mailto:privacy@clubbeans.com">privacy@clubbeans.com</a></li>
            <li>Web: <a href="https://clubbeans.com">clubbeans.com</a></li>
          </ul>

          <h2>2. Toplanan Veriler</h2>
          <h3>2.1. Hesap Bilgileri</h3>
          <ul>
            <li>E-posta adresi (zorunlu, kayıt için)</li>
            <li>Kullanıcı adı (zorunlu, profil için)</li>
            <li>Profil fotoğrafı (opsiyonel)</li>
            <li>Biyografi (opsiyonel)</li>
            <li>Doğum yılı (zorunlu, 18 yaş sınırı için; profilinizde gösterilmez)</li>
            <li>Kayıtta seçtiğiniz ilgi alanları ve Vibe tercihleri; şehir ve web sitesi (opsiyonel)</li>
          </ul>

          <h3>2.2. Konum Verisi</h3>
          <ul>
            <li>
              <strong>Cihaz konumu (izninizle):</strong> yakındaki etkinlikleri göstermek için,
              yalnızca uygulama açıkken. Arka planda toplanmaz.
            </li>
            <li>
              Son bilinen konumunuz sunucumuzda tutulur ve her güncellemede eskisinin üzerine yazılır;
              konum geçmişi tutulmaz.
            </li>
            <li>
              Mekân ve bölge ararken harita sağlayıcımız Mapbox&apos;a arama metniniz ve yaklaşık
              (~1 km) bir nokta gönderilir; tam konumunuz gönderilmez.
            </li>
          </ul>

          <h3>2.3. Etkinlik Verileri</h3>
          <ul>
            <li>Katıldığınız etkinlikler, oluşturduğunuz içerikler, yorumlar</li>
            <li>
              Yer ayırma, bilet ve girişte okutulan QR kayıtları, bekleme listesi, davetler, iptal ve
              gelmeme kayıtları
            </li>
            <li>Paylaştığınız fotoğraf ve videolar, beğeniler, kaydettikleriniz, takip ve engellemeler</li>
            <li>Kulüp üyelikleri ve katılma istekleri</li>
            <li>
              Etkinlik değerlendirmeniz (puan ve seçtiğiniz etiketler). Etkinlik sahibi yalnızca en az 3
              değerlendirme toplandığında ve etkinlik bitiminden 48 saat sonra, kimin ne verdiğini
              göstermeyen toplu özeti görür.
            </li>
            <li>Bildirim tercihleri, bildirim kutunuz ve bildirimlerin teslim sonucu</li>
          </ul>

          <h3>2.4. Cihaz ve Teknik Veriler</h3>
          <ul>
            <li>Cihaz modeli, işletim sistemi versiyonu, uygulama versiyonu</li>
            <li>Push bildirim token&apos;ı (bildirim gönderimi için)</li>
            <li>
              Uygulama açıkken dakikada bir: hesap ve oturum kimliği, uygulama sürümü, platform ve
              uygulamanın ön planda olup olmadığı (uygulamanın düzgün çalıştığını izlemek için)
            </li>
            <li>
              Kullanım ölçümü (PostHog): hangi ekranların ve işlemlerin kullanıldığı, uygulama sürümü,
              platform; IP adresinden konum çıkarımı kapalıdır (Bölüm 6)
            </li>
            <li>
              Cihaz izinleri (yalnız izin verirseniz): kamera (bilet QR&apos;ı okutma, fotoğraf çekme),
              fotoğraf arşivi (paylaşım ve profil fotoğrafı), Face ID / parmak izi (isteğe bağlı
              uygulama kilidi — doğrulama cihazınızda yapılır, biyometrik veri bize gelmez). Rehberinize
              erişmeyiz; Android reklam kimliği kullanılmaz.
            </li>
            <li>
              Hata raporları (Sentry — uygulama kararlılığı için): hatanın teknik ayrıntısı ve hesabınızın
              rastgele kimlik numarası; e-posta adresiniz ve adınız gönderilmez.
            </li>
          </ul>

          <h3>2.5. Kimlik Doğrulama</h3>
          <ul>
            <li>
              Kimlik doğrulaması iki durumda zorunludur: kulübünüzün ilk etkinliğini yayınlarken ve
              kimlik doğrulaması gerektiren olarak işaretlenmiş bir etkinliğe yer ayırırken. Diğer özellikler için istenmez.
            </li>
            <li>
              Doğrulama, açık rızanızla üçüncü taraf sağlayıcı Didit üzerinden yapılır (belge ve yüz
              görüntüsüyle canlılık kontrolü). Belge ve yüz görüntüleri bize gelmez, bizde saklanmaz.
            </li>
            <li>
              Doğrulama sonunda tarafımızda şunlar tutulur: doğrulama sonucu, 18 yaş sonucu,
              kimlikteki ad-soyad ve belge numarasının geri döndürülemez özeti (aynı belgeyle birden çok
              hesap açılmasını önlemek için).
            </li>
          </ul>

          <h3>2.6. Kulüp Kurma Başvuru Formu (Facebook / Instagram reklamı)</h3>
          <ul>
            <li>
              Reklamdaki formu doldurursanız: ad soyad, telefon numarası ve formdaki yanıtlarınız
              (semt, ilk masanın zamanı, çevrenizden kaç kişinin gelebileceği; formun ilk sürümünde
              masa türü de soruluyordu). E-posta adresi istenmez.
            </li>
            <li>
              Amaç: formunuzu değerlendirmek, size bu konuda telefonla ya da SMS ile dönmek ve ilk
              masanızı kurarken yardımcı olmak. Form ticari ileti onayı istemez; size tanıtım
              göndermeyiz. Eşleşme olmazsa verileriniz en geç 6 ay içinde silinir.
            </li>
            <li>
              Form Meta&apos;nın (Facebook / Instagram) altyapısında doldurulur; yanıtlarınız yurt
              dışındaki Meta sunucularında işlenir ve bize iletilir.
            </li>
          </ul>

          <h3>2.7. Web Sitesi (clubbeans.com)</h3>
          <ul>
            <li>
              Bülten 17 Kasım 2026&apos;da kapandı; yeni e-posta adresi alınmaz ve tanıtım e-postası
              gönderilmez. Önceden kaydolanların e-posta adresi listede durur; abonelikten çıkış
              bağlantısı çalışır ve silinmesini{' '}
              <a href="mailto:privacy@clubbeans.com">privacy@clubbeans.com</a> adresinden
              isteyebilirsiniz. Listenin yedekleri en geç 6 ay içinde silinir.
            </li>
            <li>Yalnızca onay verirseniz: Meta Pikseli ve PostHog ölçüm verileri (Bölüm 6).</li>
            <li>
              Vercel&apos;in çerez kullanmayan, günlük sıfırlanan anonim ziyaret sayımı ve performans
              ölçümü.
            </li>
            <li>
              Reklamdan gelişlerin ve mağaza düğmelerine basışların günlük toplam sayısı (reklam kodu,
              iPhone/Android ve sayfa adına göre; çerez kullanmaz, kişiyi tanımlamaz — Bölüm 6).
            </li>
          </ul>

          <h3>2.7a. Sosyal Obezite Oyunu ve Herkese Açık Sayfalar</h3>
          <ul>
            <li>
              Sitedeki Sosyal Obezite oyununu oynarsanız seçtiğiniz takma ad, skorunuz ve oyuna özel
              anonim bir çerez işlenir; ayrıntılar{' '}
              <a href="/sosyal-obezite/kvkk">oyunun aydınlatma metnindedir</a>.
            </li>
            <li>
              Profiliniz gizli değilse kullanıcı adınız, fotoğrafınız, biyografiniz, doğrulama rozetiniz
              ve 50 ve üzerindeki Güven puanınız, bağlantıyı bilen herkesin açabileceği bir web profil
              sayfasında görünür. Herkese açık profillerin gönderileri de paylaşılan bağlantıyla web&apos;de
              görüntülenebilir. Herkese açık profil, kulüp, etkinlik ve gönderi sayfaları arama motorlarında
              çıkabilir; gizli profil ve gizli kulüp sayfaları, yalnız üyelere açık ve iptal edilmiş etkinlik
              sayfaları arama motorlarında listelenmez.
            </li>
          </ul>

          <h3 id="google-ile-giris">2.8. Google ile Giriş ve Apple ile Giriş</h3>
          <p>
            &quot;Google ile devam et&quot;i seçtiğinizde Google, izninizle bize şu bilgileri iletir: Google
            hesabınızın <strong>e-posta adresi</strong>, <strong>hesap kimliği</strong> (Google&apos;ın size özgü
            numarası) ve hesabınızda tanımlı <strong>ad ile profil fotoğrafı bağlantısı</strong>. Yalnızca temel
            profil izinlerini isteriz (openid, e-posta, profil); Gmail, Drive, kişiler veya takvim gibi başka hiçbir
            Google verisine erişmeyiz.
          </p>
          <ul>
            <li>
              <strong>Kullanım:</strong> Bu bilgileri yalnızca ClubBeans hesabınızı oluşturmak, sizi tanımak ve
              giriş yapmanızı sağlamak için kullanırız. Google&apos;dan gelen ad ve profil fotoğrafı ClubBeans
              profilinize aktarılmaz; profilinizdeki adı ve fotoğrafı siz belirlersiniz.
            </li>
            <li>
              <strong>Saklama:</strong> Bu bilgiler kimlik doğrulama kaydınızda (Supabase — AB/Frankfurt)
              hesabınız açık kaldığı sürece saklanır; hesabınızı sildiğinizde Bölüm 4&apos;teki sürelerle silinir.
            </li>
            <li>
              <strong>Paylaşım:</strong> Google&apos;dan aldığımız bilgileri satmayız; reklam, profilleme veya
              yapay zekâ modeli eğitimi için kullanmayız. Yalnızca hizmeti sunmak için altyapı sağlayıcımız
              Supabase&apos;de işlenir.
            </li>
            <li>
              <strong>Erişimi kaldırma:</strong> ClubBeans&apos;in Google hesabınıza erişimini istediğiniz zaman{' '}
              <a href="https://myaccount.google.com/permissions">myaccount.google.com/permissions</a> adresinden
              kaldırabilir, hesabınızı uygulamada Ayarlar → Giriş İşlemleri → Hesabı Sil ya da{' '}
              <a href="https://www.clubbeans.com/delete-account">clubbeans.com/delete-account</a> üzerinden
              silebilirsiniz.
            </li>
          </ul>
          <p>
            ClubBeans&apos;in Google API&apos;lerinden aldığı bilgileri kullanması ve başka herhangi bir uygulamaya
            aktarması, Sınırlı Kullanım (Limited Use) gereklilikleri dahil{' '}
            <a href="https://developers.google.com/terms/api-services-user-data-policy">
              Google API Hizmetleri Kullanıcı Verileri Politikası
            </a>
            &apos;na uyar.
          </p>
          <p>
            &quot;Apple ile devam et&quot;i seçtiğinizde Apple bize e-posta adresinizi (dilerseniz Apple&apos;ın
            gizli iletim adresini) ve Apple hesap kimliğinizi iletir; aynı kullanım, saklama ve paylaşım kuralları
            geçerlidir.
          </p>

          <h3>2.9. Mesajlar</h3>
          <ul>
            <li>
              Birebir ve grup mesajlarınızın içeriği, zamanı, okundu bilgisi ve taraflar sunucumuzda
              saklanır. Mesajlar uçtan uca şifreli değildir.
            </li>
          </ul>

          <h3>2.10. Kişiselleştirilmiş Öneriler</h3>
          <ul>
            <li>
              Akışı neye baktığınıza, neyi beğendiğinize ve nereye katıldığınıza göre sıralarız; bunun
              için görüntüleme, beğeni, kaydetme, izleme süresi ve &quot;ilgilenmiyorum&quot; gibi davranış
              kayıtlarınızı ve bunlardan çıkan özetleri işleriz.
            </li>
            <li>
              Bu ayar başlangıçta açıktır; uygulamada Ayarlar → Gizlilik ve Verilerim →
              Kişiselleştirilmiş Öneriler&apos;den kapatabilirsiniz. Kapatırsanız davranış kaydı durur ve
              özetler silinir (aynı içeriği tekrar göstermemek için gösterim kaydı kısa süre tutulur); akış zamana, konuma, takip ettiklerinize ve kulüplerinize göre sıralanır.
              Profilinizi reklam için kullanmayız.
            </li>
          </ul>

          <h3>2.11. Güven Puanı ve Otomatik Kararlar</h3>
          <ul>
            <li>
              Güven puanınız etkinliklerdeki davranışınızdan (ör. katılım ve seri, geç iptal, gelmeme,
              katılımınızı teyit etmeme, düzenlediğiniz etkinliğe gelmeme) sabit kurallarla otomatik
              hesaplanır. Geç iptal ve gelmeme puanı düşürür ve geçici olarak yer ayırmanızı engelleyen bir
              bekleme süresi doğurabilir; puanınız 0&apos;a inerse etkinliklere yer ayıramaz ve kulüp kuramazsınız.
            </li>
            <li>
              Bu otomatik sonuca{' '}
              <a href="mailto:privacy@clubbeans.com">privacy@clubbeans.com</a> adresine yazarak itiraz
              edebilirsiniz; itirazınızı bir çalışanımız inceler.
            </li>
            <li>Bean puanı, rozetler, seri ve haftalık lig kayıtlarınız da tutulur.</li>
          </ul>

          <h3>2.12. Şikâyet, Moderasyon ve Destek</h3>
          <ul>
            <li>
              Yaptığınız ya da hakkınızda yapılan şikâyetler, engellemeler, moderasyon kararları,
              yaptırımlar ve itirazlar; destek talepleriniz ve yazışmalarınız.
            </li>
          </ul>

          <h2>3. İşlenme Amaçları</h2>
          <ul>
            <li>Hesap oluşturma ve kimlik doğrulama</li>
            <li>Yakın etkinlik ve topluluk önerisi; akışı kişiselleştirmek (Bölüm 2.10)</li>
            <li>Yer ayırma, bilet, giriş ve etkinlik değerlendirmesini yürütmek</li>
            <li>Mesajlaşma</li>
            <li>Gelmemeyi azaltmak için Güven puanını hesaplamak (Bölüm 2.11)</li>
            <li>Topluluk kurallarını uygulamak, şikâyet ve destek taleplerini sonuçlandırmak</li>
            <li>Kimlik doğrulama gereken etkinliklerde gerçek ve 18 yaşını doldurmuş kişiyi doğrulamak</li>
            <li>Bildirim gönderimi (push + in-app)</li>
            <li>Uygulamanın hatalarını gidermek ve kullanımını iyileştirmek (hata raporları, kullanım ölçümü)</li>
            <li>Yasal yükümlülüklerin yerine getirilmesi</li>
            <li>
              Reklamla gelen kulüp kurma başvurularını değerlendirmek, başvuru sahibiyle telefon veya
              SMS ile iletişime geçmek ve kulübünü kurarken yardımcı olmak
            </li>
            <li>Onay verilirse reklamlarımızın ve web sitesinin nasıl çalıştığını ölçmek</li>
          </ul>

          <h3>Hukuki sebepler</h3>
          <ul>
            <li>
              Kulüp kurma başvurusu: talebiniz üzerine sözleşme öncesi adımlar (KVKK m.5/2-c) ve
              talepleri yönetmedeki meşru menfaatimiz (KVKK m.5/2-f).
            </li>
            <li>
              Web sitesinde Meta Pikseli ve PostHog: açık rızanız (KVKK m.5/1). Rızanızı istediğiniz
              zaman geri alabilirsiniz.
            </li>
            <li>
              Uygulamadaki kullanım ölçümü (PostHog): meşru menfaatimiz (KVKK m.5/2-f); başlangıçta
              açıktır, Bölüm 6&apos;da nasıl kapatacağınız yazılıdır.
            </li>
          </ul>

          <h2>4. Veri Saklama Süresi</h2>
          <ul>
            <li>Hesap verileri: Hesabınız aktif olduğu sürece</li>
            <li>Uygulama kullanım ölçümü (PostHog): 12 ay</li>
            <li>
              Hesap silme: hesabınız hemen kapanır, hesap kaydınız 30 gün içinde kalıcı olarak silinir.
              Silinen hesabın paylaşımlarının kopyası, şikâyet edilmemişse 90 gün, şikâyet edilmişse 3
              yıl saklanır (olası şikâyet ve resmî talepler için); onay kayıtlarınız ve silme kaydı 3 yıl
              tutulur.
            </li>
            <li>Yasal gereklilikler: İlgili mevzuat gereği saklama süreleri (örn. fatura 10 yıl)</li>
            <li>
              Kulüp kurma başvuruları: Meta&apos;nın reklam panelinde ve şirketimizin şifreli
              bilgisayarında tutulur; eşleşme olmazsa en geç 6 ay içinde silinir.
            </li>
            <li>Çerez tercihiniz: tarayıcınızda, siz değiştirene kadar.</li>
          </ul>

          <h2>5. Üçüncü Taraflar</h2>
          <p>Aşağıdaki hizmet sağlayıcılarla veri paylaşıyoruz:</p>
          <ul>
            <li><strong>Supabase</strong> (uygulama veritabanı + auth + web sitesi toplam sayaçları) — AB/Frankfurt sunucuları</li>
            <li><strong>Google</strong> (Google ile Giriş — kimlik doğrulama; Bölüm 2.8)</li>
            <li><strong>Apple</strong> (Apple ile Giriş — kimlik doğrulama; Bölüm 2.8)</li>
            <li><strong>Upstash</strong> (web sitesinde kötüye kullanımı önleyen hız sınırı, oyun skor tablosu, kapanan bültenin eski listesi) — AB/Frankfurt</li>
            <li><strong>Resend</strong> (veri dışa aktarma bağlantısı gibi hizmet e-postaları) — AB sunucuları</li>
            <li><strong>Vercel</strong> (barındırma + analytics + blob yedekleme) — global CDN</li>
            <li><strong>Cloudflare</strong> (DNS + bot koruma — Turnstile)</li>
            <li><strong>Sentry</strong> (hata raporlama — hesabın rastgele kimlik numarası; e-posta ve ad gönderilmez) — AB sunucuları</li>
            <li><strong>Expo / EAS</strong> (mobil uygulama için push bildirimleri)</li>
            <li><strong>Google (Firebase Cloud Messaging) ve Apple (APNs)</strong> (bildirimlerin Android ve iPhone cihazlara iletilmesi)</li>
            <li><strong>Amazon Web Services (SES)</strong> (hesap açma, giriş ve şifre sıfırlama e-postaları)</li>
            <li><strong>Hostinger</strong> (privacy@ ve diğer kurumsal e-posta kutularımız — bize yazdığınız e-postalar)</li>
            <li><strong>Mapbox</strong> (harita görselleri; mekân ve bölge aramasında arama metni ve yaklaşık ~1 km konum — Bölüm 2.2)</li>
            <li><strong>Didit</strong> (kimlik doğrulama — Bölüm 2.5)</li>
            <li>
              <strong>Meta Platforms Ireland (Facebook / Instagram)</strong> — (1) kulüp kurma başvuru
              formu: form Meta altyapısında doldurulur, yanıtlarınız yurt dışındaki Meta
              sunucularında işlenir ve bize iletilir; (2) web sitesinde yalnızca açık onayınızla
              reklam ölçümü (Bölüm 6).
            </li>
            <li>
              <strong>PostHog</strong> (uygulamada kullanım ölçümü; web sitesinde yalnızca açık onayınızla
              kullanım analizi ve oturum kaydı) — AB/Frankfurt sunucuları
            </li>
          </ul>
          <p>
            Yukarıdaki sağlayıcıların sunucuları büyük ölçüde yurt dışındadır; bu hizmetleri
            kullandığımız ölçüde verileriniz yurt dışına aktarılır.
          </p>
          <p>
            Hiçbir üçüncü tarafa veri <strong>satılmaz</strong>; başvuru formundaki verileriniz
            pazarlama için üçüncü kişilere verilmez.
          </p>

          <h2>6. Çerezler ve Ölçüm</h2>
          <p>
            ClubBeans mobil uygulamasında reklam veya pazarlama izleyicisi yoktur; uygulamadaki tek
            ölçüm aracı kullanım ölçümüdür (PostHog, aşağıda). Web sitesinde (clubbeans.com) iki ölçüm
            aracı <strong>yalnızca açık onayınızla</strong> çalışır:
          </p>
          <ul>
            <li>
              <strong>Meta Pikseli ve Dönüşüm API&apos;si (Facebook / Instagram):</strong>{' '}
              reklamlarımızın işe yarayıp yaramadığını ölçmek için. Sayfa görüntülemeleriniz, mağaza
              düğmesine basışlarınız, IP adresiniz ve tarayıcı bilginiz Meta&apos;ya iletilir. Bülten formunu doldurursanız e-posta
              adresiniz geri döndürülemez biçimde şifrelenerek (SHA-256) iletilirdi; bülten kapandığı için
              artık e-posta iletilmez.
            </li>
            <li>
              <strong>PostHog:</strong> siteyi iyileştirmek için tıklamalar, sayfa geçişleri, IP
              adresi (kaba konum için) ve oturum kaydı. Formlara yazdıklarınız kayda girmez.
            </li>
            <li>
              <strong>Uygulamada kullanım ölçümü (PostHog):</strong> uygulamayı iyileştirmek için hangi
              ekranların ve işlemlerin kullanıldığı ölçülür; oturum kaydı ve IP&apos;den konum çıkarımı
              kapalıdır. Başlangıçta açıktır; giriş yaptıysanız Ayarlar → Gizlilik ve Verilerim → Analitik
              Veriler&apos;den kapatabilirsiniz (hesapsız gezinirken açıktır).
            </li>
            <li>
              Reklamdan gelmeniz (bağlantıdaki reklam kimliği) onay sayılmaz; daha önce
              &quot;Hayır&quot; dediyseniz bu tercihiniz korunur.
            </li>
            <li>Onay vermezseniz hiçbiri yüklenmez ve site özelliklerinin tamamı sorunsuz çalışır.</li>
            <li>
              Kararınızı istediğiniz zaman sayfanın altındaki <strong>Çerez tercihleri</strong>{' '}
              düğmesiyle değiştirebilir ya da{' '}
              <a href="mailto:privacy@clubbeans.com">privacy@clubbeans.com</a> adresine yazabilirsiniz.
            </li>
            <li>
              Vercel&apos;in çerez kullanmayan, kişiyi tanımlamayan ziyaret sayımı ve performans
              ölçümü onaydan bağımsız çalışır.
            </li>
            <li>
              Reklamlarımızın ziyaretçileri uygulama mağazasına ulaştırıp ulaştırmadığını görmek için
              sitenin kendi sayacı da onaydan bağımsız çalışır: reklamdan gelişleri ve App Store / Google
              Play düğmelerine basışları yalnızca <strong>günlük toplam sayı</strong> olarak (reklam kodu,
              iPhone/Android ve sayfa adına göre) Supabase&apos;de (AB/Frankfurt) tutar. Çerez ya da
              cihazınızda saklanan bir bilgi kullanmaz; IP adresiniz, kimliğiniz veya tarayıcı bilginiz
              kaydedilmez (IP adresi yalnızca kötüye kullanımı önleyen hız sınırında anlık kullanılır).
            </li>
          </ul>

          <h2>7. KVKK Haklarınız</h2>
          <p>KVKK&apos;nın 11. maddesi uyarınca:</p>
          <ul>
            <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme</li>
            <li>İşlenmişse bilgi talep etme</li>
            <li>İşlenme amacını ve uygun kullanımını öğrenme</li>
            <li>Yurt içinde/dışında aktarıldığı üçüncü kişileri bilme</li>
            <li>Eksik/yanlış işlenmişse düzeltilmesini isteme</li>
            <li>Silinmesini veya yok edilmesini isteme</li>
            <li>Otomatik analiz sonucunda aleyhinize sonuç çıkmasına itiraz etme</li>
            <li>Zararın giderilmesini talep etme</li>
          </ul>
          <p>
            Bu haklarınızı kullanmak için{' '}
            <a href="mailto:privacy@clubbeans.com">privacy@clubbeans.com</a> adresine yazabilir veya
            uygulama içinden &quot;Hesabı Sil&quot; işlemini başlatabilirsiniz. Verdiğiniz açık
            rızaları istediğiniz zaman ücretsiz geri alabilirsiniz.
          </p>

          <h2>8. Çocukların Gizliliği</h2>
          <p>
            ClubBeans yalnızca 18 yaşını doldurmuş kişilere hizmet verir; kayıtta doğum yılınız sorulur.
            18 yaşından küçük bir kullanıcının verisini işlediğimizi fark edersek, ilgili verileri
            derhal sileriz.
          </p>

          <h2>9. Değişiklikler</h2>
          <p>
            Bu politika güncellenebilir. Önemli değişikliklerde uygulama içi bildirim veya e-posta ile
            bilgilendirme yapılır.
          </p>

          <h2>10. İletişim</h2>
          <p>
            Soru ve talepleriniz için:{' '}
            <a href="mailto:privacy@clubbeans.com">privacy@clubbeans.com</a>
          </p>

          <h2 id="sign-in-with-google" lang="en">Sign in with Google — Google user data (English)</h2>
          <div lang="en">
            <p>
              When you choose &quot;Continue with Google&quot;, Google shares with ClubBeans, with your permission,
              your Google account <strong>email address</strong>, <strong>account identifier</strong>, and the{' '}
              <strong>name and profile picture link</strong> set on your Google account. We request only the basic
              profile scopes (openid, email, profile) and do not access Gmail, Drive, contacts, calendar or any
              other Google data.
            </p>
            <ul>
              <li>
                <strong>Use:</strong> only to create your ClubBeans account, recognise you and sign you in. Your
                Google name and photo are not copied into your ClubBeans profile.
              </li>
              <li>
                <strong>Storage:</strong> in our authentication record (Supabase, EU/Frankfurt) while your account
                exists; deleted when you delete your account (section 4).
              </li>
              <li>
                <strong>Sharing:</strong> we do not sell this data and do not use it for advertising, profiling or
                training AI models; it is processed only by our infrastructure provider Supabase to provide the
                service.
              </li>
              <li>
                <strong>Revoking access:</strong> at{' '}
                <a href="https://myaccount.google.com/permissions">myaccount.google.com/permissions</a>; delete your
                account in the app (Settings → Login → Delete Account) or at{' '}
                <a href="https://www.clubbeans.com/delete-account">clubbeans.com/delete-account</a>.
              </li>
            </ul>
            <p>
              ClubBeans&apos;s use and transfer to any other app of information received from Google APIs will adhere
              to the{' '}
              <a href="https://developers.google.com/terms/api-services-user-data-policy">
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements. Contact:{' '}
              <a href="mailto:privacy@clubbeans.com">privacy@clubbeans.com</a>.
            </p>
          </div>
        </article>
      </main>
      <FooterLegal />
    </>
  );
}
