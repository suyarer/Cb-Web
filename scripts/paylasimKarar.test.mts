/**
 * @governing_law GUVENLIK_ANAYASASI, PLATFORM_ANAYASASI
 * Paylaşılan gönderi ve kulüp bağlantısı durum kararı (sprint baglanti-zinciri-acil-2026-12-11, 7b sonrası) — ağsız.
 * Çalıştır: node scripts/paylasimKarar.test.mts
 */
import { type ClubPublic, clubDurumu, type PostHam, postDurumu } from '../lib/paylasimKarar.ts';

let fail = 0;
const ok = (c: boolean, m: string, x = '') => {
  if (!c) {
    console.log('  ✗', m, x);
    fail++;
  } else console.log('  ✓', m);
};

const ID = '4ccf60c9-c797-465b-afa6-f7b387b78baa';
const yazar = (ek = {}) => ({ username: 'ornek', avatar_url: null, is_private: false, is_deleted: false, ...ek });
const post = (author: unknown): PostHam => ({ id: ID, caption: 'merhaba', created_at: '2026-12-01T10:00:00Z', media_url: null, author });
const kulup = (ek: Partial<ClubPublic> = {}): ClubPublic => ({
  id: ID, name: 'Kulüp', description: 'açıklama', logo_url: null, member_count: 13, is_private: false, ...ek,
});

async function p(getir: Parameters<typeof postDurumu>[1], id = ID) {
  const y: string[] = [];
  const d = await postDurumu(id, getir, (_h, a) => y.push(a));
  return { d, y };
}
async function c(getir: Parameters<typeof clubDurumu>[1], id = ID) {
  const y: string[] = [];
  const d = await clubDurumu(id, getir, (_h, a) => y.push(a));
  return { d, y };
}

console.log('Gönderi');
{
  const { d, y } = await p(async () => ({ data: post(yazar()), error: null }));
  ok(d.tur === 'gorunur' && d.post.author?.username === 'ornek' && y.length === 0, 'açık yazar (nesne) → görünür, Sentry yok');
}
{
  const { d } = await p(async () => ({ data: post([yazar()]), error: null }));
  ok(d.tur === 'gorunur', 'yazar dizi biçiminde → görünür');
}
for (const [ad, a] of [['gizli yazar', yazar({ is_private: true })], ['silinmiş yazar', yazar({ is_deleted: true })], ['yazar yok', null]] as const) {
  const { d, y } = await p(async () => ({ data: post(a), error: null }));
  ok(d.tur === 'ozel_ya_da_yok' && y.length === 0, `${ad} → ozel_ya_da_yok (Sentry yok)`);
}
{
  const { d } = await p(async () => ({ data: null, error: null }));
  ok(d.tur === 'ozel_ya_da_yok', 'satır yok (RLS) → ozel_ya_da_yok');
}
{
  const { d, y } = await p(async () => ({ data: null, error: { code: '57014', message: 'timeout' } }));
  ok(d.tur === 'hata' && y.join() === 'satir', 'sorgu hatası → hata + Sentry(satir) (yok SAYILMAZ)', JSON.stringify(d));
}
{
  const { d, y } = await p(null);
  ok(d.tur === 'hata' && y.join() === 'istemci', 'istemci yok → hata + Sentry(istemci)');
}
{
  let cagri = 0;
  const { d } = await p(async () => { cagri++; return { data: post(yazar()), error: null }; }, 'zzzzzzzz-zzzz-zzzz-zzzz-zzzzzzzzzzzz');
  ok(d.tur === 'ozel_ya_da_yok' && cagri === 0, '36 karakterlik bozuk kimlik → sorgusuz ozel_ya_da_yok');
}

console.log('Kulüp');
{
  const { d, y } = await c(async () => ({ data: kulup(), error: null }));
  ok(d.tur === 'gorunur' && !d.gizli && y.length === 0, 'açık kulüp → görünür, gizli değil');
}
{
  const { d } = await c(async () => ({ data: kulup({ is_private: true }), error: null }));
  ok(d.tur === 'gorunur' && d.gizli, 'gizli kulüp → görünür + gizli (kısa kart)');
}
{
  const { d } = await c(async () => ({ data: null, error: null }));
  ok(d.tur === 'yok', 'pasif / yok → yok');
}
{
  const { d, y } = await c(async () => ({ data: null, error: { message: 'boom' } }));
  ok(d.tur === 'hata' && y.join() === 'satir', 'sorgu hatası → hata + Sentry(satir)');
}
{
  const { d, y } = await c(null);
  ok(d.tur === 'hata' && y.join() === 'istemci', 'istemci yok → hata + Sentry(istemci)');
}
{
  let cagri = 0;
  const { d } = await c(async () => { cagri++; return { data: kulup(), error: null }; }, 'abc');
  ok(d.tur === 'yok' && cagri === 0, 'geçersiz kimlik → sorgusuz yok');
}

if (fail) {
  console.log(`\n✗ ${fail} sorun`);
  process.exit(1);
}
console.log('\n✓ gönderi + kulüp paylaşım kararı');
