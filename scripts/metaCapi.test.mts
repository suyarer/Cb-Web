/**
 * Meta Dönüşüm API'si — AĞSIZ birim sınaması (CB2026 sprint cb-web-test-sahte-fetch-2026-11-28).
 *
 * Neden: 28.11 yerel tarayıcı sınaması `next start`'ın okuduğu .env.local'daki GERÇEK anahtarla Meta'ya 3 istek attı
 * (sahte piksel kimliği yüzünden reddedildi). Kural: bu test gerçek anahtar görmez, gerçek ağa çıkmaz.
 *  - Dışarıdan META_CAPI_ACCESS_TOKEN geldiyse ya da Node --env-file ile başlatıldıysa hiçbir modül yüklenmeden KIRMIZI.
 *  - fetch önce bir BEKÇİYLE değiştirilir: sahte fetch dışındaki her çağrı kaçak sayılır ve test kırmızıya döner
 *    (sendCapi hatayı yutar → bekçi fırlatmaya değil KAYDA dayanır). Sahte fetch kaldırılırsa çağrılar bekçiye düşer.
 *  - Sınama anahtarı/piksel kimliği testin içinde sahte değerle verilir ve sonda silinir.
 *
 * Kapsam: lib/metaCapi.ts sendCapiEvent · app/api/meta-capi/route.ts POST · lib/metaPixel.ts trackDownloadClick + sendCapi
 * (onay kapısı: granted / denied / unset; fbq tanımlıyken onay yok = geri alınan onay).
 *
 * @governing_law clubbeans-privacy-v1
 */
import { registerHooks } from 'node:module';
import { existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

let fail = 0;
const ok = (c: boolean, m: string, x = '') => { if (!c) { console.log('  ✗', m, x); fail++; } else console.log('  ✓', m); };

// 0) Ortam kapısı — modüller yüklenmeden önce
console.log('\n== Ortam kapısı ==');
const envDosyasi = [...process.execArgv, process.env.NODE_OPTIONS ?? ''].some((a) => /--env-file/.test(a));
if (process.env.META_CAPI_ACCESS_TOKEN !== undefined || envDosyasi) {
  console.log('  ✗ test ortamında Meta anahtarı ya da --env-file var — gerçek anahtarla koşulmaz',
    JSON.stringify({ anahtar: process.env.META_CAPI_ACCESS_TOKEN !== undefined, envDosyasi }));
  console.log('\n❌ ORTAM KAPISI\n');
  process.exit(1);
}
ok(true, 'META_CAPI_ACCESS_TOKEN tanımsız, --env-file yok');

// 1) Ağ bekçisi + sahte fetch
const kacak: string[] = [];
globalThis.fetch = (async (u: unknown) => { kacak.push(String(u)); throw new Error('KAÇAK AĞ İSTEĞİ'); }) as typeof fetch;
type Cagri = { url: string; init?: RequestInit };
let cagrilar: Cagri[] = [];
const sahteFetch = (async (u: unknown, init?: RequestInit) => {
  cagrilar.push({ url: String(u), init });
  return new Response(JSON.stringify({ events_received: 1, ok: true }), { status: 200, headers: { 'content-type': 'application/json' } });
}) as typeof fetch;
const sahteKur = () => { cagrilar = []; globalThis.fetch = sahteFetch; };
const govde = (c?: Cagri) => JSON.parse(String(c?.init?.body ?? '{}'));
const esit = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

// 2) '@/…' takma adı ve next/server (paket exports'u yok) için çözümleme
const KOK = fileURLToPath(new URL('../', import.meta.url));
registerHooks({
  resolve(spec, ctx, next) {
    if (spec.startsWith('@/')) {
      for (const ek of ['.ts', '.tsx']) { const p = KOK + spec.slice(2) + ek; if (existsSync(p)) return next(pathToFileURL(p).href, ctx); }
    }
    if (spec === 'next/server') return next('next/server.js', ctx);
    return next(spec, ctx);
  },
});

// 3) Tarayıcı benzetimi (metaPixel/consent yalnız bunları okur)
const yerel = new Map<string, string>();
const depo = (m: Map<string, string>) => ({
  getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, String(v)), removeItem: (k: string) => void m.delete(k),
});
const fbq: unknown[][] = [];
const tanimla = (ad: string, deger: unknown) => Object.defineProperty(globalThis, ad, { value: deger, configurable: true, writable: true });
tanimla('window', { location: { href: 'https://www.clubbeans.com/indir' }, fbq: (...a: unknown[]) => void fbq.push(a), dispatchEvent: () => true });
tanimla('localStorage', depo(yerel));
tanimla('sessionStorage', depo(new Map()));

const SAHTE_ANAHTAR = 'SAHTE_TEST_ANAHTARI';
const SAHTE_PIKSEL = '100000000000001';
process.env.META_CAPI_ACCESS_TOKEN = SAHTE_ANAHTAR;
process.env.NEXT_PUBLIC_FB_PIXEL_ID = SAHTE_PIKSEL;
const CD = { platform: 'ios', source: 'hero', content_category: 'app-download' };

const { sendCapiEvent } = await import('../lib/metaCapi.ts');
const { POST } = await import('../app/api/meta-capi/route.ts');
const { trackDownloadClick, sendCapi } = await import('../lib/metaPixel.ts');

console.log('\n== Sunucu: sendCapiEvent ==');
sahteKur();
const r = await sendCapiEvent({ eventName: 'AppDownloadClick', eventId: 'evt-1', eventSourceUrl: 'https://www.clubbeans.com/', userData: { clientUserAgent: 'sinama' }, customData: CD });
ok(r.success === true && r.eventsReceived === 1, 'sahte yanıt okunur', JSON.stringify(r));
ok(cagrilar.length === 1 && cagrilar[0].url === `https://graph.facebook.com/v21.0/${SAHTE_PIKSEL}/events`, 'tek istek, Meta olay ucuna (sahte fetch yakaladı)', cagrilar.map((c) => c.url).join());
const g1 = govde(cagrilar[0]);
ok(g1.access_token === SAHTE_ANAHTAR, 'istek sahte anahtarı taşır');
ok(g1.data?.[0]?.event_name === 'AppDownloadClick' && g1.data?.[0]?.event_id === 'evt-1', 'olay adı + kimlik');
ok(esit(g1.data?.[0]?.custom_data, CD), 'customData olduğu gibi custom_data', JSON.stringify(g1.data?.[0]?.custom_data));

console.log('\n== Sunucu: POST /api/meta-capi ==');
sahteKur();
const istek = (b: unknown) => new Request('https://www.clubbeans.com/api/meta-capi', { method: 'POST', headers: { 'content-type': 'application/json', 'user-agent': 'sinama' }, body: JSON.stringify(b) });
const y1 = await POST(istek({ eventName: 'AppDownloadClick', eventId: 'evt-2', eventSourceUrl: 'https://www.clubbeans.com/indir', customData: CD }) as never);
const j1 = await y1.json();
ok(y1.status === 200 && j1.ok === true && j1.eventsReceived === 1, 'AppDownloadClick → 200', JSON.stringify(j1));
ok(cagrilar.length === 1 && esit(govde(cagrilar[0]).data?.[0]?.custom_data, CD) && govde(cagrilar[0]).data?.[0]?.event_name === 'AppDownloadClick', 'yol customData\'yı Meta\'ya geçirir');
sahteKur();
const y2 = await POST(istek({ eventName: 'AppDownloadClick', eventSourceUrl: 'https://www.clubbeans.com/' }) as never);
ok(y2.status === 400 && cagrilar.length === 0, 'eventId yoksa 400, Meta\'ya istek yok', String(y2.status));

console.log('\n== İstemci: trackDownloadClick + onay kapısı ==');
yerel.set('clubbeans-consent-v2', 'granted'); sahteKur(); fbq.length = 0;
const id = trackDownloadClick('android', 'indir');
await new Promise((t) => setTimeout(t, 0));
ok(typeof id === 'string' && fbq.length === 1 && esit(fbq[0], ['trackCustom', 'AppDownloadClick', { platform: 'android', source: 'indir', content_category: 'app-download' }, { eventID: id }]), 'onaylı: piksel AppDownloadClick', JSON.stringify(fbq));
const c = cagrilar[0];
ok(cagrilar.length === 1 && c.url === '/api/meta-capi' && c.init?.method === 'POST' && c.init?.keepalive === true, 'onaylı: tek POST /api/meta-capi, keepalive', JSON.stringify(cagrilar.map((x) => x.url)));
const g2 = govde(c);
ok(g2.eventName === 'AppDownloadClick' && g2.eventId === id, 'piksel ve sunucu aynı kimlik', `${g2.eventId} / ${id}`);
ok(esit(g2.customData, { platform: 'android', source: 'indir', content_category: 'app-download' }) && g2.eventSourceUrl === 'https://www.clubbeans.com/indir', 'customData + sayfa adresi');

for (const [ad, deger] of [['Hayır (fbq tanımlı = geri alınan onay)', 'denied'], ['karar verilmemiş', null]] as const) {
  if (deger) yerel.set('clubbeans-consent-v2', deger); else yerel.delete('clubbeans-consent-v2');
  sahteKur(); fbq.length = 0;
  const yok = trackDownloadClick('ios', 'hero');
  await new Promise((t) => setTimeout(t, 0));
  ok(yok === null && fbq.length === 0 && cagrilar.length === 0, `${ad}: ne piksel ne sunucu olayı`, JSON.stringify({ yok, fbq: fbq.length, istek: cagrilar.length }));
}
yerel.set('clubbeans-consent-v2', 'denied'); sahteKur();
await sendCapi({ eventName: 'AppDownloadClick', eventId: 'evt-3', customData: CD });
ok(cagrilar.length === 0, 'sendCapi kendi onay satırıyla da durur (doğrudan çağrı)');

console.log('\n== Ağ ==');
ok(kacak.length === 0, 'sahte fetch dışında hiçbir istek yok', kacak.join(', '));

delete process.env.META_CAPI_ACCESS_TOKEN;
delete process.env.NEXT_PUBLIC_FB_PIXEL_ID;
console.log(fail ? `\n❌ ${fail} BAŞARISIZ\n` : '\n✅ GEÇTİ\n');
process.exit(fail ? 1 : 0);
