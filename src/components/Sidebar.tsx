import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const items = [
  { to: '/', label: 'Dashboard' },
  { to: '/stores', label: 'My Stores' },
  { to: '/builder', label: 'New Store' },
  { to: '/ai-tools', label: 'AI Tools' },
  { to: '/templates', label: 'Templates' },
  { to: '/analytics', label: 'Analytics' },
  { to: '/settings', label: 'Settings' },
  { to: '/upgrade', label: 'Upgrade' },
];

export default function Sidebar() {
  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="hidden md:flex w-60 shrink-0 p-4"
    >
      <div className="glass w-full p-4 flex flex-col gap-1">
        <div className="px-3 py-4">
          <div className="text-xl font-semibold tracking-tight">Storely<span className="text-neutral-400">.ai</span></div>
          <div className="text-xs text-neutral-500 mt-1">AI Shopify Builder</div>
        </div>
        {items.map((it) => (
          <NavLink
            key={it.to}
            to={it.to}
            end={it.to === '/'}
            className={({ isActive }) =>
              `px-3 py-2 rounded-lg text-sm transition-all hover:-translate-y-[2px] hover:bg-white/60 ${
                isActive ? 'bg-white text-obsidian font-medium' : 'text-neutral-600'
              }`
            }
          >
            {it.label}
          </NavLink>
        ))}
      </div>
    </motion.aside>
  );
}
