/**
 * @governing_law PLATFORM_ANAYASASI (paylaşım bağlantısı önizlemesi)
 * Bekçi (sprint baglanti-zinciri-acil-2026-12-11 H2): Next 16'da dinamik segmentin `params`'ı bir Promise'tir.
 * opengraph-image / twitter-image / page dosyası `params.x`'i await etmeden okursa değer undefined olur, veri çekimi null
 * döner ve sayfa ya da önizleme görseli HER bağlantıda "bulunamadı" basar. tsc bunu yakalamaz (metadata görseli
 * props'u tip denetiminden geçmiyor). Canlı vaka 2026-12-11: açık etkinliklerin WhatsApp/Instagram kartı "Etkinlik bulunamadı".
 * Çalıştır: node scripts/ogParams.test.mts   ·   Arıza enjeksiyonu: node scripts/ogParams.test.mts --oz-sinama
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const KOK = 'app';
const IZLENEN = /^(opengraph-image|twitter-image|page|layout|route)\.(tsx|ts)$/;

/** Dinamik segment ([x]) altındaki izlenen dosyalar. */
function dosyalar(dizin: string, dinamik: boolean, acc: string[] = []): string[] {
  for (const ad of readdirSync(dizin)) {
    const yol = join(dizin, ad);
    if (statSync(yol).isDirectory()) dosyalar(yol, dinamik || ad.startsWith('['), acc);
    else if (dinamik && IZLENEN.test(ad)) acc.push(yol);
  }
  return acc;
}

/** Kaynak params'ı kullanıyor ama Promise olarak beklemiyorsa ihlal metni döner. */
export function ihlal(kaynak: string): string | null {
  const yorumsuz = kaynak.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
  if (!/\bparams\b/.test(yorumsuz)) return null;
  if (/\bparams\.[A-Za-z_]/.test(yorumsuz)) return 'params.x await edilmeden okunuyor';
  if (!/await\s+params\b|use\(\s*params\s*\)/.test(yorumsuz)) return 'params await edilmiyor';
  if (/params\s*:\s*\{/.test(yorumsuz)) return 'params tipi Promise değil';
  return null;
}

let fail = 0;
const ok = (c: boolean, m: string) => {
  if (!c) {
    console.log('  ✗', m);
    fail++;
  } else console.log('  ✓', m);
};

// Öz sınama: bekçi bozuk kalıbı kırmızı, doğru kalıbı yeşil görmeli (iki yönlü).
ok(ihlal('export default async function Image({ params }: { params: { id: string } }) { f(params.id) }') !== null, 'bozuk kalıp yakalanır');
ok(ihlal('export default async function Image({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; }') === null, 'doğru kalıp geçer');
ok(ihlal('// params.id yorumda\nexport const x = 1;') === null, 'yorumdaki params sayılmaz');

const liste = dosyalar(KOK, false);
ok(liste.length >= 8, `dinamik segment dosyası bulundu (${liste.length})`);
const ornek = process.argv.includes('--oz-sinama') ? ['__ENJEKSIYON__'] : [];
for (const f of [...liste, ...ornek]) {
  const kaynak = f === '__ENJEKSIYON__' ? 'function I({ params }: { params: { id: string } }) { return params.id; }' : readFileSync(f, 'utf8');
  const sorun = ihlal(kaynak);
  ok(sorun === null, `${f}${sorun ? ` — ${sorun}` : ''}`);
}

if (fail) {
  console.log(`\n✗ ${fail} sorun`);
  process.exit(1);
}
console.log("\n✓ tüm dinamik segment dosyaları params'ı bekliyor");
