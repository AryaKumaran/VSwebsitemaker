import { useStore } from '../store/useStore';
import UpgradeModal from '../components/UpgradeModal';
import { useState } from 'react';

export default function Analytics() {
  const { plan } = useStore();
  const [open, setOpen] = useState(plan === 'free');

  if (plan === 'free') {
    return (
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-semibold tracking-tight">Analytics</h1>
        <div className="glass p-10 mt-6 text-center">
          <div className="text-5xl">📊</div>
          <h2 className="mt-3 text-xl font-semibold">Analytics is a Pro feature</h2>
          <p className="text-neutral-500 mt-1">Track traffic, conversion, and AI-recommended A/B tests.</p>
          <button onClick={() => setOpen(true)} className="mt-5 bg-obsidian text-white px-5 py-3 rounded-xl">See Pro plan</button>
        </div>
        <UpgradeModal open={open} onClose={() => setOpen(false)} feature="Analytics Dashboard" />
      </div>
    );
  }

  const stats = [
    { l: 'Visits', v: '12,840' }, { l: 'Conversion', v: '3.2%' },
    { l: 'Bounce', v: '41%' }, { l: 'Avg session', v: '2:14' },
  ];
  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-semibold tracking-tight">Analytics</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {stats.map((s) => (
          <div key={s.l} className="glass p-5">
            <div className="text-xs uppercase text-neutral-500">{s.l}</div>
            <div className="text-2xl font-semibold mt-1">{s.v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
