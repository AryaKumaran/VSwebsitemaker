import { useState } from 'react';
import { claudeGenerate } from '../lib/claude';
import { useStore } from '../store/useStore';
import UpgradeModal from '../components/UpgradeModal';

const tools = [
  { id: 'copy', name: 'AI Copywriter', desc: 'Regenerate any text with tone controls', free: true },
  { id: 'product', name: 'Product Optimizer', desc: 'SEO title, bullets & description from a product name', free: true },
  { id: 'seo', name: 'SEO Auditor', desc: 'Score 0–100 with prioritized fixes', free: false },
  { id: 'conv', name: 'Conversion Analyst', desc: 'Find low-converting patterns', free: false },
  { id: 'voice', name: 'Brand Voice Trainer', desc: 'PDF Brand Voice Guide', free: false },
];

export default function AITools() {
  const { plan, consumeCredit } = useStore();
  const [active, setActive] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [busy, setBusy] = useState(false);
  const [upgrade, setUpgrade] = useState<string | null>(null);

  async function run() {
    if (!consumeCredit(2)) return alert('Out of credits.');
    setBusy(true);
    const prompt = active === 'product'
      ? `Write a Shopify product listing for: ${input}. Include SEO title, meta, 5 bullets, long description, tags.`
      : active === 'seo'
        ? `Audit this store and return JSON {score, issues[]}: ${input}`
        : `Rewrite in a more persuasive tone: ${input}`;
    setOutput(await claudeGenerate(prompt));
    setBusy(false);
  }

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-semibold tracking-tight">AI Tools</h1>
      <div className="grid md:grid-cols-3 gap-4 mt-6">
        {tools.map((t) => {
          const locked = !t.free && plan === 'free';
          return (
            <button key={t.id}
              onClick={() => locked ? setUpgrade(t.name) : setActive(t.id)}
              className="glass p-5 text-left hover:-translate-y-[2px] transition relative">
              <div className="font-medium">{t.name}</div>
              <div className="text-sm text-neutral-500 mt-1">{t.desc}</div>
              {locked && <span className="absolute top-3 right-3 text-[10px] uppercase bg-obsidian text-white rounded-full px-2 py-0.5">Pro</span>}
            </button>
          );
        })}
      </div>

      {active && (
        <div className="glass p-6 mt-6">
          <h2 className="font-semibold">{tools.find((t) => t.id === active)?.name}</h2>
          <textarea value={input} onChange={(e) => setInput(e.target.value)}
            placeholder="Paste your text or product name…"
            className="mt-3 w-full bg-white/70 rounded-xl p-3 min-h-[120px]" />
          <button onClick={run} disabled={busy} className="mt-3 bg-obsidian text-white px-4 py-2 rounded-xl disabled:opacity-50">
            {busy ? 'Working…' : 'Run'}
          </button>
          {output && <pre className="mt-4 whitespace-pre-wrap text-sm bg-white/70 p-3 rounded-xl">{output}</pre>}
        </div>
      )}

      <UpgradeModal open={!!upgrade} onClose={() => setUpgrade(null)} feature={upgrade ?? ''} />
    </div>
  );
}
