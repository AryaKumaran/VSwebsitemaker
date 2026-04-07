import { useStore, Plan } from '../store/useStore';
import { motion } from 'framer-motion';

const tiers: { id: Plan; name: string; price: string; features: string[]; cta: string }[] = [
  { id: 'free', name: 'Free', price: '$0', cta: 'Current',
    features: ['1 store', '20 AI generations/mo', '2 templates', 'Preview only — no Shopify publish'] },
  { id: 'pro', name: 'Pro', price: '$29', cta: 'Upgrade',
    features: ['5 stores', '500 AI generations/mo', 'All 6 templates', 'SEO + Conversion AI', 'Direct Shopify publish'] },
  { id: 'agency', name: 'Agency', price: '$79', cta: 'Go Agency',
    features: ['Unlimited stores', 'Unlimited AI', 'Custom templates', 'White-label export', 'Priority processing'] },
];

export default function Upgrade() {
  const { plan, setPlan } = useStore();
  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-semibold tracking-tight">Choose your plan</h1>
      <p className="text-neutral-500 mt-2">Cancel anytime. All plans include the AI Copywriter and live preview.</p>
      <div className="grid md:grid-cols-3 gap-4 mt-8">
        {tiers.map((t, i) => (
          <motion.div key={t.id}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
            className={`glass p-6 ${plan === t.id ? 'ring-2 ring-obsidian' : ''}`}>
            <div className="text-sm text-neutral-500">{t.name}</div>
            <div className="text-3xl font-semibold mt-1">{t.price}<span className="text-base text-neutral-500">/mo</span></div>
            <ul className="mt-4 space-y-2 text-sm">
              {t.features.map((f) => <li key={f}>· {f}</li>)}
            </ul>
            <button onClick={() => setPlan(t.id)}
              disabled={plan === t.id}
              className="w-full mt-6 bg-obsidian text-white py-3 rounded-xl disabled:opacity-50">
              {plan === t.id ? 'Current plan' : t.cta}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
