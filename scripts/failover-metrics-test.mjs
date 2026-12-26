// 공식 링크 대체 주소 집계 시험. 공식 주소와 터널은 요청 가로채기로 흉내 내고, 게임 화면은 실제 운영 서버(8790)에서 받아 온다.
// 실행: node scripts/failover-metrics-test.mjs   (PostHog 로 가는 요청은 가로채서 실제로는 보내지 않는다)
import { chromium } from '/Users/kim-youngho/orca/projects/snowman-town/node_modules/playwright-core/index.mjs';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const WS = createRequire('/Users/kim-youngho/orca/projects/snowman-town/package.json')('ws');
const dir = new URL('../', import.meta.url).pathname;
const GIF = Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', 'base64');
const T = ['a', 'b', 'c'].map((x) => `https://${x}-test.trycloudflare.com`);
const LOCAL = 'http://127.0.0.1:8790';
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
let fails = 0;
const check = (ok, msg) => { console.log(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) fails++; };

async function run(name, behavior, { real = false, waitMs = 9000 } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await ctx.addInitScript(() => {
    Math.random = () => 0.99; // 섞기 없이 a, b, c 순서 고정
    Object.defineProperty(navigator, 'webdriver', { get: () => false });
  });
  const events = [];
  await ctx.route('**/*', async (route) => {
    const req = route.request();
    const u = new URL(req.url());
    if (u.host === 'us.i.posthog.com' || u.host.endsWith('posthog.com')) {
      try { const b = JSON.parse(req.postData() || '{}'); if (b.event === 'snowman_official_entry_v1' || b.event === 'snowman_official_probe_v1') { const ex = events.find((e) => e.id === b.distinct_id && e.stage === b.properties.stage); if (ex) Object.assign(ex, b.properties); else events.push({ id: b.distinct_id, ...b.properties }); } } catch {}
      return route.fulfill({ status: 200, body: '{}' });
    }
    if (u.host === 'hv6kyh.github.io') {
      if (u.pathname.endsWith('/target.json')) return route.fulfill({ contentType: 'application/json', body: JSON.stringify({ url: T[0], urls: T }) });
      return route.fulfill({ contentType: 'text/html', body: readFileSync(dir + 'index.html') });
    }
    if (u.host.endsWith('.trycloudflare.com')) {
      const base = `https://${u.host}`;
      if (u.pathname === '/probe.gif') {
        const b = behavior[base];
        if (b === 'dead') return route.abort();
        if (b === 'hang') return;
        return route.fulfill({ contentType: 'image/gif', body: GIF });
      }
      if (!real) return route.fulfill({ contentType: 'text/html', body: '<title>game</title>' });
      try {
        const r = await route.fetch({ url: LOCAL + u.pathname + u.search });
        return route.fulfill({ response: r });
      } catch { return route.abort(); }
    }
    return route.continue();
  });
  const page = await ctx.newPage();
  if (real) {
    // 터널 주소의 웹소켓은 실제 운영 서버(8790)로 이어 준다
    await page.routeWebSocket(/\/ws/, (ws) => {
      const s = new WS('ws://127.0.0.1:8790/ws');
      const pend = [];
      ws.onMessage((m) => (s.readyState === 1 ? s.send(m) : pend.push(m)));
      s.on('open', () => pend.splice(0).forEach((m) => s.send(m)));
      s.on('message', (m, bin) => ws.send(bin ? m : m.toString()));
      s.on('close', () => ws.close());
    });
  }
  await page.goto('https://hv6kyh.github.io/snowman/?utm_source=qa_failover_t1d530d80', { waitUntil: 'commit' }).catch(() => {});
  await page.waitForTimeout(waitMs);
  if (real) {
    // 게임 입장 화면에서 실제로 입장 버튼을 눌러 입장까지 간다
    await page.evaluate(() => document.getElementById('enter').click()).catch((e) => console.log('   enter click failed:', e.message.slice(0, 80)));
    await page.waitForTimeout(8000);
  }
  const url = page.url();
  const stages = events.map((e) => e.stage);
  console.log(`-- ${name}: url=${new URL(url).host} stages=${stages.join(',')}`);
  console.log('   ', JSON.stringify(events.find((e) => e.stage === 'routed') || events.find((e) => e.stage === 'all_failed') || {}));
  await ctx.close();
  return { events, url };
}

// 1 정상: 첫 주소가 바로 응답
let r = await run('normal', {});
let rt = r.events.find((e) => e.stage === 'routed');
check(rt && rt.fallback === false && rt.probe_pos === 1 && rt.route === 'a-test.trycloudflare.com', 'normal: routed to first address, fallback=false');
check(r.events.every((e) => e.id === r.events[0].id), 'normal: one entry id');

// 2 대체: 첫 주소 먹통, 둘째 응답. 게임까지 실제로 입장해 같은 입장 번호로 ready/join/online 이 오는지
r = await run('fallback + real game', { [T[0]]: 'hang' }, { real: true, waitMs: 8000 });
rt = r.events.find((e) => e.stage === 'routed');
check(rt && rt.fallback === true && rt.probe_pos === 2 && rt.route === 'b-test.trycloudflare.com' && rt.probed === 2, 'fallback: routed to 2nd, fallback=true, probe_pos=2');
const gameStages = r.events.filter((e) => ['ready', 'join', 'online'].includes(e.stage)).map((e) => e.stage);
check(['ready', 'join', 'online'].every((g) => gameStages.includes(g)) && r.events.every((e) => e.id === r.events[0].id), `fallback: game stages joined by same id (${gameStages.join(',')})`);

// 3 첫 주소 즉시 실패
r = await run('first dead', { [T[0]]: 'dead' });
rt = r.events.find((e) => e.stage === 'routed');
check(rt && rt.fallback === true && rt.probe_pos === 2, 'first dead: fallback=true');

// 4 모두 실패
r = await run('all dead', Object.fromEntries(T.map((t) => [t, 'dead'])), { waitMs: 4000 });
const af = r.events.filter((e) => e.stage === 'all_failed');
check(af.length === 1 && af[0].probed === 3 && !r.events.some((e) => e.stage === 'routed'), 'all dead: one all_failed event, no routed, probed=3');
await browser.close();
console.log(fails ? `FAILURES ${fails}` : 'ALL PASS');
process.exit(fails ? 1 : 0);
