/**
 * @governing_law ETKINLIK_ANAYASASI (görünürlük #32), GUVENLIK_ANAYASASI
 * Paylaşılan etkinlik bağlantısı durum kararı (sprint baglanti-zinciri-acil-2026-12-11) — ağsız, sahte istemciyle.
 * Çalıştır: node scripts/beanPaylasimDurumu.test.mts
 */
import { type BeanSatir, beanPaylasimDurumu, bittiMi, type PaylasimIstemci } from '../lib/beanPaylasimDurumu.ts';

let fail = 0;
const ok = (c: boolean, m: string, x = '') => {
  if (!c) {
    console.log('  ✗', m, x);
    fail++;
  } else console.log('  ✓', m);
};

const ID = 'fc289fed-3a81-4d6e-9226-5f1615894d58';
const SIMDI = new Date('2026-12-11T12:00:00Z');
const satir = (ek: Partial<BeanSatir> = {}): BeanSatir => ({
  id: ID,
  title: 'Kulüp Alım Buluşması',
  description: 'açıklama',
  start_time: '2026-12-12T17:00:00Z',
  end_time: null,
  venue_name: 'Mekân',
  category: 'kahve',
  club_id: 'c1',
  visibility: 'public',
  is_cancelled: false,
  club: { name: 'Kulüp', logo_url: null },
  ...ek,
});

function istemci(s: { data: BeanSatir | null; error: unknown }, ip: { data: unknown; error: unknown } = { data: null, error: null }) {
  const cagri = { ipucu: 0 };
  const i: PaylasimIstemci = {
    satirGetir: async () => s,
    ipucuGetir: async () => {
      cagri.ipucu++;
      return ip;
    },
  };
  return { i, cagri };
}

async function durum(i: PaylasimIstemci | null, id = ID) {
  const yakalanan: string[] = [];
  const d = await beanPaylasimDurumu(id, i, (_h, a) => yakalanan.push(a), SIMDI);
  return { d, yakalanan };
}

// 1) Açık etkinlik → tam sayfa, ipucu sorulmaz
{
  const { i, cagri } = istemci({ data: satir(), error: null });
  const { d, yakalanan } = await durum(i);
  ok(d.tur === 'gorunur' && !d.kisa && !d.iptal && !d.bitti, 'açık etkinlik → görünür, tam');
  ok(cagri.ipucu === 0 && yakalanan.length === 0, 'açık etkinlikte ipucu/Sentry yok');
}
// 2) Açık kulübün üyelere özel etkinliği (Amasya) → kısa kart (D1)
{
  const { d } = await durum(istemci({ data: satir({ visibility: 'members' }), error: null }).i);
  ok(d.tur === 'gorunur' && d.kisa, 'members + RLS satırı → kısa kart');
}
// 3) İptal
{
  const { d } = await durum(istemci({ data: satir({ is_cancelled: true }), error: null }).i);
  ok(d.tur === 'gorunur' && d.iptal, 'iptal edilen → iptal işaretli');
}
// 4) Sona erdi: end_time var / yok (başlangıç + 3 sa)
ok(bittiMi('2026-12-10T10:00:00Z', '2026-12-10T12:00:00Z', SIMDI), 'end_time geçmiş → bitti');
ok(!bittiMi('2026-12-11T10:00:00Z', null, SIMDI), 'end_time yok, başlangıç 2 sa önce → henüz bitmedi');
ok(bittiMi('2026-12-11T08:30:00Z', null, SIMDI), 'end_time yok, başlangıç 3,5 sa önce → bitti');
ok(!bittiMi('2026-12-12T17:00:00Z', null, SIMDI), 'gelecek → bitmedi');
// 5) RLS satır vermedi + ipucu auth_required (gizli kulüp) → kulübe özel, başlık yok
{
  const { d } = await durum(istemci({ data: null, error: null }, { data: { durum: 'auth_required' }, error: null }).i);
  ok(d.tur === 'ozel_kulup', 'gizli kulüp → ozel_kulup');
}
// 5b) Oturumlu üye olmayan → members_private da kulübe özel (uygulamadaki ikinci gizli durum)
{
  const { d } = await durum(istemci({ data: null, error: null }, { data: { durum: 'members_private' }, error: null }).i);
  ok(d.tur === 'ozel_kulup', 'members_private → ozel_kulup');
}
// 6) Davetli / yok → aynı sızıntısız durum
{
  const { d } = await durum(istemci({ data: null, error: null }, { data: { durum: 'not_found' }, error: null }).i);
  ok(d.tur === 'ozel_ya_da_yok', 'davetli/yok → ozel_ya_da_yok');
}
// 7) Geçersiz kimlik → sorgu atmadan ozel_ya_da_yok
{
  const { i, cagri } = istemci({ data: satir(), error: null });
  const { d } = await durum(i, 'abc');
  ok(d.tur === 'ozel_ya_da_yok' && cagri.ipucu === 0, 'geçersiz kimlik → sorgusuz ozel_ya_da_yok');
}
// 8) HATA dalı: satır hatası → hata + Sentry (bulunamadı DEĞİL)
{
  const { d, yakalanan } = await durum(istemci({ data: null, error: { code: '57014', message: 'timeout' } }).i);
  ok(d.tur === 'hata' && yakalanan.join() === 'satir', 'satır hatası → hata + Sentry(satir)', JSON.stringify({ d, yakalanan }));
}
{
  const { d, yakalanan } = await durum(istemci({ data: null, error: null }, { data: null, error: { message: 'rpc' } }).i);
  ok(d.tur === 'hata' && yakalanan.join() === 'ipucu', 'ipucu hatası → hata + Sentry(ipucu)');
}
// 9) Kural ayrışması: ipucu visible ama satır yok → hata + Sentry (sessiz "yok" değil)
{
  const { d, yakalanan } = await durum(istemci({ data: null, error: null }, { data: { durum: 'visible' }, error: null }).i);
  ok(d.tur === 'hata' && yakalanan.join() === 'ayrisma', 'ayrışma → hata + Sentry(ayrisma)');
}
// 10) İstemci yok (ortam değişkeni eksik) → hata + Sentry
{
  const { d, yakalanan } = await durum(null);
  ok(d.tur === 'hata' && yakalanan.join() === 'istemci', 'istemci yok → hata + Sentry(istemci)');
}
// 11) Pasif kulübün etkinliği: kulüp gömmesi null → yine görünür (kulüp adı yok)
{
  const { d } = await durum(istemci({ data: satir({ club: null }), error: null }).i);
  ok(d.tur === 'gorunur' && d.bean.club === null, 'kulüp null → görünür, kulüpsüz');
}
// 12) Bozuk ipucu yanıtı → sızıntısız varsayılan
{
  const { d } = await durum(istemci({ data: null, error: null }, { data: 'x', error: null }).i);
  ok(d.tur === 'ozel_ya_da_yok', 'bozuk ipucu → ozel_ya_da_yok');
}

if (fail) {
  console.log(`\n✗ ${fail} sorun`);
  process.exit(1);
}
console.log('\n✓ paylaşım durum kararı');
