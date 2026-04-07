import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';

export default function Dashboard() {
  const { plan, credits, projects } = useStore();
  const cards = [
    { label: 'Plan', value: plan.toUpperCase() },
    { label: 'AI credits', value: credits },
    { label: 'Stores', value: projects.length },
    { label: 'Renews in', value: '28 days' },
  ];
  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Welcome back</h1>
          <p className="text-neutral-500 mt-2">Build a Shopify store the smart way. Press <kbd className="px-1.5 py-0.5 rounded bg-white border text-xs">⌘K</kbd> for quick actions.</p>
        </div>
        <Link to="/builder" className="bg-obsidian text-white px-5 py-3 rounded-xl font-medium hover:-translate-y-[2px] transition">+ New store</Link>
      </div>
      <motion.div
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8"
        initial="hidden" animate="show"
        variants={{ show: { transition: { staggerChildren: 0.06 } } }}
      >
        {cards.map((c) => (
          <motion.div
            key={c.label}
            variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
            className="glass p-5"
          >
            <div className="text-xs uppercase tracking-wide text-neutral-500">{c.label}</div>
            <div className="text-2xl font-semibold mt-1">{c.value}</div>
          </motion.div>
        ))}
      </motion.div>

      <div className="glass p-6 mt-8">
        <h2 className="text-lg font-semibold">Get started</h2>
        <ol className="mt-3 space-y-2 text-sm text-neutral-700 list-decimal list-inside">
          <li>Create your first store from the Builder</li>
          <li>Let Claude generate brand, blueprint, and copy</li>
          <li>Pick a template and preview live</li>
          <li>Upgrade to Pro to publish to Shopify</li>
        </ol>
      </div>
    </div>
  );
}
