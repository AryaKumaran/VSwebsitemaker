import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { claudeGenerate } from '../lib/claude';
import { fitsWithinConstraints } from '../lib/pretext';

const steps = ['Identity', 'Blueprint', 'Content', 'Design', 'Preview'];

const TEMPLATES = ['Minimal', 'Bold', 'Editorial', 'Luxury', 'Playful', 'Tech'];

export default function Builder() {
  const nav = useNavigate();
  const { upsertProject, consumeCredit, plan } = useStore();
  const [step, setStep] = useState(0);
  const [identity, setIdentity] = useState({
    storeName: '', niche: '', audience: '', tone: 'minimal', palette: ['#1D1D1F', '#F5F5F7', '#E11D48'],
  });
  const [pages, setPages] = useState(['Home', 'Products', 'Collections', 'About', 'FAQ', 'Contact']);
  const [copy, setCopy] = useState<Record<string, string>>({});
  const [template, setTemplate] = useState('Minimal');
  const [busy, setBusy] = useState(false);

  const isLockedTemplate = plan === 'free' && !['Minimal', 'Bold'].includes(template);

  async function generateCopy() {
    if (!consumeCredit(3)) return alert('Out of AI credits — upgrade to continue.');
    setBusy(true);
    const headline = await claudeGenerate(`Write a benefit-led hero headline for a ${identity.niche} store called ${identity.storeName}. Tone: ${identity.tone}. Max 60 chars.`);
    const sub = await claudeGenerate(`Write a supporting subheadline for ${identity.storeName} addressing the core pain point of ${identity.audience}. Max 120 chars.`);
    const about = await claudeGenerate(`Write a short About Us paragraph for ${identity.storeName}, ${identity.niche}, tone ${identity.tone}.`);
    // Validate via pretext: ensure headline fits hero zone
    const ok = fitsWithinConstraints(headline, { font: '64px Inter', maxWidth: 900, maxLines: 2 });
    const finalHeadline = ok ? headline : (await claudeGenerate(`Shorter version (max 40 chars): ${headline}`));
    setCopy({ headline: finalHeadline, sub, about });
    setBusy(false);
  }

  function finish() {
    const project = {
      id: crypto.randomUUID(),
      identity, pages, copy, template,
      createdAt: Date.now(),
    };
    upsertProject(project);
    nav('/builder/preview');
  }

  return (
    <div className="max-w-4xl mx-auto">
      <nav className="text-sm text-neutral-500" aria-label="Breadcrumb">Builder / {steps[step]}</nav>
      <h1 className="text-3xl font-semibold tracking-tight mt-1">Build your store</h1>

      <ol className="flex gap-2 mt-6" aria-label="Progress">
        {steps.map((s, i) => (
          <li key={s} className={`flex-1 h-1.5 rounded-full ${i <= step ? 'bg-obsidian' : 'bg-neutral-200'}`} />
        ))}
      </ol>

      <motion.div key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="glass p-6 md:p-8 mt-6">
        {step === 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Business identity</h2>
            <Input label="Store name" value={identity.storeName} onChange={(v) => setIdentity({ ...identity, storeName: v })} />
            <Input label="Niche / industry" value={identity.niche} onChange={(v) => setIdentity({ ...identity, niche: v })} />
            <Input label="Target audience" value={identity.audience} onChange={(v) => setIdentity({ ...identity, audience: v })} />
            <div>
              <label className="text-sm text-neutral-600">Tone of voice</label>
              <select value={identity.tone} onChange={(e) => setIdentity({ ...identity, tone: e.target.value })}
                className="mt-1 w-full bg-white/70 border border-white rounded-xl px-3 py-2.5">
                {['luxury','playful','minimal','editorial','technical','friendly'].map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm text-neutral-600">Brand palette</label>
              <div className="flex gap-2 mt-2">
                {identity.palette.map((c, i) => (
                  <input key={i} type="color" value={c}
                    onChange={(e) => {
                      const p = [...identity.palette]; p[i] = e.target.value; setIdentity({ ...identity, palette: p });
                    }}
                    className="w-12 h-12 rounded-lg border" aria-label={`Palette color ${i+1}`} />
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 className="text-xl font-semibold">Store blueprint</h2>
            <p className="text-sm text-neutral-500 mt-1">Pages Claude recommends for {identity.niche || 'your niche'}.</p>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {pages.map((p) => (
                <li key={p} className="flex items-center justify-between bg-white/70 rounded-xl px-3 py-2">
                  <span>{p}</span>
                  <button onClick={() => setPages(pages.filter((x) => x !== p))} className="text-xs text-neutral-500 hover:text-red-600">remove</button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-xl font-semibold">Content generation</h2>
            <p className="text-sm text-neutral-500 mt-1">Claude writes hero, subhead, and About — measured by pretext to fit your hero zone.</p>
            <button onClick={generateCopy} disabled={busy}
              className="mt-4 bg-obsidian text-white px-4 py-2.5 rounded-xl disabled:opacity-50">
              {busy ? 'Generating…' : 'Generate copy'}
            </button>
            {copy.headline && (
              <div className="mt-5 space-y-3">
                <Field label="Headline" value={copy.headline} />
                <Field label="Subheadline" value={copy.sub} />
                <Field label="About" value={copy.about} />
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-xl font-semibold">Design</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-4">
              {TEMPLATES.map((t) => {
                const locked = plan === 'free' && !['Minimal', 'Bold'].includes(t);
                return (
                  <button key={t} onClick={() => setTemplate(t)}
                    className={`relative text-left p-4 rounded-xl border transition hover:-translate-y-[2px] ${template === t ? 'border-obsidian bg-white' : 'border-transparent bg-white/60'}`}>
                    <div className="font-medium">{t}</div>
                    <div className="text-xs text-neutral-500 mt-1">Premium template</div>
                    {locked && <span className="absolute top-2 right-2 text-[10px] uppercase bg-obsidian text-white rounded-full px-2 py-0.5">Pro</span>}
                  </button>
                );
              })}
            </div>
            {isLockedTemplate && <p className="text-xs text-amber-600 mt-3">This template requires Pro. Upgrade to use it.</p>}
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 className="text-xl font-semibold">Ready to preview</h2>
            <p className="text-neutral-600 mt-2">We'll render a live preview of <strong>{identity.storeName || 'your store'}</strong>.</p>
            <button onClick={finish} className="mt-5 bg-obsidian text-white px-5 py-3 rounded-xl">Open preview</button>
          </div>
        )}

        <div className="flex justify-between mt-8">
          <button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}
            className="px-4 py-2.5 rounded-xl text-neutral-600 disabled:opacity-30">Back</button>
          {step < steps.length - 1 && (
            <button onClick={() => setStep(step + 1)} className="bg-obsidian text-white px-5 py-2.5 rounded-xl">Next</button>
          )}
        </div>
      </motion.div>
    </div>
  );
}

function Input({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="text-sm text-neutral-600">{label}</label>
      <input value={value} onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full bg-white/70 border border-white rounded-xl px-3 py-2.5" />
    </div>
  );
}
function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white/70 rounded-xl p-3">
      <div className="text-xs uppercase tracking-wide text-neutral-500">{label}</div>
      <div className="mt-1">{value}</div>
    </div>
  );
}
