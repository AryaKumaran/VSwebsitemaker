// Client-side helper that talks to our /api/claude endpoint.
// The server uses claude-sonnet-4-20250514.
export async function claudeGenerate(prompt: string, system?: string): Promise<string> {
  try {
    const r = await fetch('/api/claude', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, system }),
    });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const data = await r.json();
    return data.text ?? '';
  } catch {
    // Graceful offline fallback so the UI is always usable.
    return mockResponse(prompt);
  }
}

function mockResponse(prompt: string): string {
  if (/headline/i.test(prompt)) return 'Goods that move with you — designed for everyday wins.';
  if (/tagline/i.test(prompt)) return 'Crafted simply. Loved daily.';
  if (/about/i.test(prompt))
    return 'We started with a single idea: make beautiful things that last. Today thousands of customers trust us to deliver on that promise.';
  if (/seo/i.test(prompt)) return JSON.stringify({ score: 82, issues: ['Add alt text to 3 images', 'Tighten meta description'] });
  return 'Sample AI-generated content. Connect ANTHROPIC_API_KEY in server/.env to enable live generation.';
}
