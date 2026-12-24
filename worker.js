// Cloudflare Worker: CORS proxy, sirf WEEX aur BingX ke public API ke liye
const ALLOW = ['api-spot.weex.com', 'api-contract.weex.com', 'open-api.bingx.com',
  'api.gateio.ws', 'api.kucoin.com', 'api.bitget.com',
  'api.huobi.pro', 'data-api.binance.vision', 'api.mexc.com', 'www.okx.com',
  'api.bybit.com', 'api.crypto.com'];
export default {
  async fetch(req) {
    const cors = { 'Access-Control-Allow-Origin': '*' };
    let u;
    try { u = new URL(new URL(req.url).searchParams.get('url')); }
    catch { return new Response('url missing', { status: 400, headers: cors }); }
    if (u.protocol !== 'https:' || !ALLOW.includes(u.hostname))
      return new Response('blocked', { status: 403, headers: cors });
    const r = await fetch(u, { headers: { 'User-Agent': 'scanner' } });
    return new Response(r.body, {
      status: r.status,
      headers: { ...cors, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
    });
  }
};
