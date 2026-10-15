// Connect to a headless Chrome via CDP, evaluate scrollWidth per viewport.
import WebSocket from "ws";

const WS = process.argv[2];
if (!WS) {
  console.error("Usage: node overflow-check.mjs <wsUrl>");
  process.exit(1);
}

const ws = new WebSocket(WS, { perMessageDeflate: false });
let id = 0;
const pending = new Map();
function cmd(method, params = {}) {
  return new Promise((resolve) => {
    const _id = ++id;
    pending.set(_id, resolve);
    ws.send(JSON.stringify({ id: _id, method, params }));
  });
}

ws.on("message", (data) => {
  const msg = JSON.parse(data.toString());
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg.result || msg.error);
    pending.delete(msg.id);
  }
});

ws.on("open", async () => {
  const viewports = [
    { w: 375, h: 812 },
    { w: 390, h: 844 },
    { w: 768, h: 1024 },
    { w: 1440, h: 900 },
  ];
  const results = [];
  for (const vp of viewports) {
    await cmd("Emulation.setDeviceMetricsOverride", {
      width: vp.w,
      height: vp.h,
      deviceScaleFactor: 1,
      mobile: vp.w < 700,
    });
    await cmd("Page.navigate", { url: "http://127.0.0.1:4173/" });
    await new Promise((r) => setTimeout(r, 1500));
    const r = await cmd("Runtime.evaluate", {
      expression: `(() => {
        const dw = document.documentElement.scrollWidth;
        const cw = document.documentElement.clientWidth;
        const bodyScroll = document.body.scrollWidth;
        const violators = [];
        document.querySelectorAll('*').forEach(el => {
          const r = el.getBoundingClientRect();
          if (r.right > cw + 1 && r.width > 0) {
            violators.push({
              tag: el.tagName,
              cls: (el.className || '').toString().slice(0, 60),
              right: Math.round(r.right),
              width: Math.round(r.width),
              text: (el.textContent || '').trim().slice(0, 40),
            });
          }
        });
        return JSON.stringify({
          scrollWidth: dw,
          clientWidth: cw,
          bodyScroll,
          overflowBy: dw - cw,
          violators: violators.slice(0, 6),
        });
      })()`,
      returnByValue: true,
    });
    const value = r.result?.value;
    results.push({ vp: `${vp.w}x${vp.h}`, data: JSON.parse(value) });
  }
  console.log(JSON.stringify(results, null, 2));
  ws.close();
  process.exit(0);
});

ws.on("error", (e) => {
  console.error("WS error:", e.message);
  process.exit(1);
});
