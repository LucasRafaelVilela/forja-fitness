import WebSocket from "ws";
const WS = process.argv[2];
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
  await cmd("Emulation.setDeviceMetricsOverride", {
    width: 1440, height: 900, deviceScaleFactor: 1, mobile: false,
  });
  await cmd("Page.navigate", { url: "http://127.0.0.1:4173/" });
  await new Promise(r => setTimeout(r, 2500));
  // Smooth incremental scroll to trigger lazy loads
  const h = await cmd("Runtime.evaluate", { expression: "document.body.scrollHeight", returnByValue: true });
  const height = h.result.value;
  const step = 400;
  for (let y = 0; y < height; y += step) {
    await cmd("Runtime.evaluate", { expression: `window.scrollTo(0, ${y})` });
    await new Promise(r => setTimeout(r, 180));
  }
  await new Promise(r => setTimeout(r, 1500));
  const r = await cmd("Runtime.evaluate", {
    expression: `JSON.stringify(Array.from(document.images).map(i => ({ src: i.src.split('/').pop(), complete: i.complete, w: i.naturalWidth })))`,
    returnByValue: true,
  });
  console.log(r.result.value);
  ws.close();
  process.exit(0);
});
