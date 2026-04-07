// Minimal Express server that proxies prompts to Claude.
// Run: ANTHROPIC_API_KEY=sk-... npm run server
import http from 'node:http';

const PORT = process.env.PORT || 8787;
const KEY = process.env.ANTHROPIC_API_KEY;

const server = http.createServer(async (req, res) => {
  if (req.method === 'POST' && req.url === '/api/claude') {
    let body = '';
    for await (const chunk of req) body += chunk;
    const { prompt, system } = JSON.parse(body || '{}');

    if (!KEY) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ text: '[no ANTHROPIC_API_KEY set — returning stub] ' + prompt.slice(0, 80) }));
      return;
    }
    try {
      const r = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-api-key': KEY,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1024,
          system: system ?? 'You are an expert e-commerce copywriter and Shopify designer.',
          messages: [{ role: 'user', content: prompt }],
        }),
      });
      const data = await r.json();
      const text = data?.content?.[0]?.text ?? '';
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ text }));
    } catch (e) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: String(e) }));
    }
    return;
  }
  res.writeHead(404); res.end();
});

server.listen(PORT, () => console.log(`Claude proxy on http://localhost:${PORT}`));
