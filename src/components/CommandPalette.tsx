import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { measureText } from '../lib/pretext';

const actions = [
  { label: 'Go to Dashboard', path: '/' },
  { label: 'Create new store', path: '/builder' },
  { label: 'Open AI Tools', path: '/ai-tools' },
  { label: 'View Templates', path: '/templates' },
  { label: 'Open Analytics', path: '/analytics' },
  { label: 'Upgrade plan', path: '/upgrade' },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const nav = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const results = actions.filter((a) => a.label.toLowerCase().includes(q.toLowerCase()));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/30 z-50 flex items-start justify-center pt-24"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass w-[560px] max-w-[92vw] p-2"
          >
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search actions, stores, AI tools…"
              className="w-full px-4 py-3 bg-transparent outline-none text-base"
            />
            <ul className="max-h-72 overflow-auto">
              {results.map((r) => {
                const m = measureText(r.label, { font: '14px Inter' });
                return (
                  <li key={r.path}>
                    <button
                      onClick={() => { setOpen(false); nav(r.path); }}
                      className="w-full text-left px-4 py-2 rounded-lg hover:bg-white/70"
                      style={{ minWidth: m.width + 16 }}
                    >
                      {r.label}
                    </button>
                  </li>
                );
              })}
              {results.length === 0 && (
                <li className="px-4 py-6 text-center text-neutral-500 text-sm">No matches</li>
              )}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
