// Real-time CDP test driver. Drives the already-running headless Chrome
// (started with --remote-debugging-port=9222) in REAL time — no virtual
// time budget — so timers, timeouts and progress can be measured honestly.
// Usage: node test/cdp-run.js <url> [timeoutMs]
const url = process.argv[2];
const timeoutMs = parseInt(process.argv[3] || '150000', 10);

async function main() {
  const list = await (await fetch('http://localhost:9222/json/list')).json();
  const page = list.find(function (t) { return t.type === 'page'; });
  if (!page) throw new Error('no page target found on :9222');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  const send = (method, params) => new Promise((resolve, reject) => {
    const mid = ++id;
    pending.set(mid, { resolve, reject });
    ws.send(JSON.stringify({ id: mid, method, params: params || {} }));
  });
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id).resolve(msg.result || {});
      pending.delete(msg.id);
    }
  };
  ws.onerror = (e) => { console.error('WS ERROR', e.message || e); process.exit(1); };
  await new Promise((r) => { ws.onopen = r; });
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Page.navigate', { url });
  const t0 = Date.now();
  let done = false;
  while (Date.now() - t0 < timeoutMs) {
    try {
      const r = await send('Runtime.evaluate', { expression: 'document.title', returnByValue: true });
      if (r && r.result && r.result.value === 'DONE') { done = true; break; }
    } catch (e) { /* retry */ }
    await new Promise((r2) => setTimeout(r2, 500));
  }
  if (!done) {
    console.log('TIMEOUT: page did not reach DONE within ' + timeoutMs + 'ms');
    process.exit(2);
  }
  const out = await send('Runtime.evaluate', {
    expression: 'document.getElementById("out").textContent', returnByValue: true
  });
  console.log(out && out.result ? out.result.value : 'NO OUTPUT');
  process.exit(0);
}
main().catch((e) => { console.error('CDP ERROR', e); process.exit(1); });
