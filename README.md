# Gate × KuCoin × Bitget Transfer Scanner

Spot difference, sirf jahan withdrawal aur deposit khula ho. Public data, API key nahi chahiye.

## GitHub Pages
1. GitHub par naya public repo banao, ye files upload karo.
2. Settings → Pages → Deploy from a branch → main / (root) → Save.
3. Link: https://USERNAME.github.io/REPO/

## Agar "Failed to fetch" error aaye (CORS)
1. dash.cloudflare.com → Workers & Pages → Create Worker.
2. worker.js ka code paste karke Deploy karo.
3. Worker URL scanner ke "Proxy URL" box mein daalo.

## Dhyan dein
- Net % = gross - fees. Apne account ki actual fees daalo.
- Funding, slippage, order book depth, withdrawal fee/time shamil nahi hai.
- Same ticker do exchange par alag coin ho sakta hai. Contract address check karo.
