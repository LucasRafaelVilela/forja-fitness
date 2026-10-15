// Full page audit via CDP: console errors, 404s, image load, scroll width.
import WebSocket from "ws";

const WS = process.argv[2];
if (!WS) {
  console.error("Usage: node page-audit.mjs <wsUrl>");
  process.exit(1);
}

const ws = new WebSocket(WS, { perMessageDeflate: false });
let id = 0;
const pending = new Map();
const events = { console: [], network: [] };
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
    return;
  }
  if (msg.method === "Runtime.consoleAPICalled") {
    events.console.push({
      type: msg.params.type,
      text: msg.params.args.map((a) => a.value ?? a.description ?? "").join(" "),
    });
  } else if (msg.method === "Runtime.exceptionThrown") {
    events.console.push({
      type: "exception",
      text: msg.params.exceptionDetails?.text + " " + (msg.params.exceptionDetails?.exception?.description || ""),
    });
  } else if (msg.method === "Network.responseReceived") {
    const r = msg.params.response;
    if (r.status >= 400) {
      events.network.push({ status: r.status, url: r.url });
    }
  }
});

ws.on("open", async () => {
  await cmd("Runtime.enable");
  await cmd("Network.enable");
  await cmd("Page.enable");
  await cmd("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await cmd("Page.navigate", { url: "http://127.0.0.1:4173/" });
  await new Promise((r) => setTimeout(r, 4000));

  const stats = await cmd("Runtime.evaluate", {
    expression: `(() => {
      const imgs = Array.from(document.images).map(i => ({
        src: i.currentSrc || i.src,
        complete: i.complete,
        naturalWidth: i.naturalWidth,
      }));
      return JSON.stringify({
        images: imgs,
        failedImages: imgs.filter(i => !i.complete || i.naturalWidth === 0),
        bodyHeight: document.body.scrollHeight,
        sectionCount: document.querySelectorAll('section').length,
        linkCount: document.querySelectorAll('a[href]').length,
        anchorMissing: Array.from(document.querySelectorAll('a[href^="#"]'))
          .map(a => a.getAttribute('href'))
          .filter(href => href && href !== '#' && !document.querySelector(href)),
      });
    })()`,
    returnByValue: true,
  });

  console.log(JSON.stringify({
    stats: JSON.parse(stats.result?.value || "{}"),
    console: events.console,
    network: events.network,
  }, null, 2));
  ws.close();
  process.exit(0);
});

ws.on("error", (e) => {
  console.error("WS error:", e.message);
  process.exit(1);
});
