import { execFileSync, execSync, spawn } from 'node:child_process';
import fs from 'node:fs';
const URL0 = JSON.parse(fs.readFileSync(new URL('./plan.json', import.meta.url))).filter(t => !t.part || t.part === +process.argv[2]);
const lg = console.log, t0 = Date.now(); console.log = (...a) => lg(((Date.now() - t0) / 1000).toFixed(0) + 's', ...a);
fs.mkdirSync('shots', { recursive: true });
const sh = c => execSync(c, { encoding: 'utf8' }).trim(), sleep = t => new Promise(r => setTimeout(r, t));
const devs = JSON.parse(sh('xcrun simctl list devices available -j')).devices;
const rt = Object.keys(devs).filter(k => /iOS/.test(k) && devs[k].some(d => /^iPhone/.test(d.name))).sort((a, b) => a.localeCompare(b, 'en', { numeric: true })).pop();
const dev = devs[rt].find(d => /^iPhone 1\d( Pro)?$/.test(d.name)) || devs[rt].find(d => /^iPhone/.test(d.name));
console.log('DEVICE', rt, dev.name); sh(`xcrun simctl boot ${dev.udid} || true`); sh(`xcrun simctl bootstatus ${dev.udid} -b`);
sh('open -a Simulator || true'); sh(`xcrun simctl openurl ${dev.udid} https://example.com || true`); await sleep(5000);
const drv = spawn('/usr/bin/safaridriver', ['-p', '4567', '--diagnose'], { stdio: 'inherit' }); drv.on('exit', (c, g) => console.log('DRIVER EXIT', c, g)); await sleep(4000);
console.log('DEBUG listen', sh('lsof -nP -iTCP -sTCP:LISTEN | grep -i safari || true'), 'curl', sh('curl -sS -m 5 http://127.0.0.1:4567/status 2>&1 || true'), sh('curl -sS -m 5 http://localhost:4567/status 2>&1 || true'));
const call = async (m, p, b) => { const j = JSON.parse(execFileSync('curl', ['-sS', '-m', '60', '-X', m, '-H', 'content-type: application/json', ...(b ? ['-d', JSON.stringify(b)] : []), 'http://localhost:4567' + p], { encoding: 'utf8', maxBuffer: 5e7 })); if (j.value?.error) throw Error(JSON.stringify(j.value).slice(0, 500)); return j.value; };
let s; for (let i = 0; i < 4 && !s; i++) try { s = await call('POST', '/session', { capabilities: { alwaysMatch: { browserName: 'Safari', platformName: 'iOS', 'safari:useSimulator': true, 'safari:deviceUDID': dev.udid } } }); } catch (e) { console.log('session', e.message); await sleep(8000); }
console.log('BROWSER', s.capabilities.browserVersion, s.capabilities['safari:platformVersion'] || '');
const S = '/session/' + s.sessionId, js = (script, ...args) => call('POST', S + '/execute/sync', { script, args });
const shot = n => sh(`xcrun simctl io ${dev.udid} screenshot --type=png shots/${n}.png 2>&1`);
const swipe = (from, to, ms) => call('POST', S + '/actions', { actions: [{ type: 'pointer', id: 'f', parameters: { pointerType: 'touch' }, actions: [{ type: 'pointerMove', duration: 0, x: 200, y: from }, { type: 'pointerDown', button: 0 }, { type: 'pointerMove', duration: ms, x: 200, y: to }, { type: 'pointerUp', button: 0 }] }] });
const st = () => js(`const w=document.querySelector(arguments[0]),c=getComputedStyle(w),a=w.getAnimations()[0];return [Math.round(scrollY),'op '+c.opacity,c.transform,a&&a.playState,a&&a.timeline&&String(a.timeline.currentTime)].join(' | ')`, sel);
let sel;
for (const t of URL0) for (const kind of t.kinds) {
  if (Date.now() - t0 > 9 * 6e4) { console.log('OUT OF TIME before', t.name, kind); continue; }
  sel = t.sel; const name = t.name + '-' + kind;
  try {
    await call('POST', S + '/url', { url: t.url }); await sleep(3500);
    const y = () => js('return scrollY'), go = v => js("scrollTo({top:arguments[0],behavior:'instant'})", v);
    console.log('CASE', name, 'start', await st()); shot(name + '-1start');
    let mode = 'swipe';
    for (let i = 0; i < 4; i++) { try { await swipe(560, 160, 90); } catch (e) { mode = 'script: ' + e.message; break; } await sleep(700); }
    console.log('  after swipes', mode, await st()); 
    for (let v = await y(); v < 9000; v += 500) { await go(v); await sleep(40); } await go(1e6); await sleep(900);
    if (kind !== 'none') {
      await js("document.querySelector('[data-ck-open]').click()"); await sleep(1500); shot(name + '-2card');
      if (kind === 'choose') { await js("document.querySelector('.ckq [data-ck=choose]').click()"); await sleep(400); }
      await js("document.querySelector('.ckq [data-ck='+arguments[0]+']').click()", kind === 'choose' ? 'yes' : kind); await sleep(1500);
    }
    console.log('  bottom', await st());
    for (let v = await y(); v > 1500; v -= 500) { await go(v); await sleep(40); }
    for (let i = 0; i < 12 && await y() > 0; i++) { if (mode === 'swipe') await swipe(200, 600, 90); else await go(Math.max(0, await y() - 150)); await sleep(500); if (i === 1) shot(name + '-3way'); }
    await sleep(1500); shot(name + '-4top'); console.log('  TOP', await st());
    await sleep(2500); shot(name + '-5later');
  } catch (e) { console.log('  FAILED', name, e.message); }
}
await call('DELETE', S).catch(() => {}); process.exit(0);
