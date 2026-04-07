import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function UpgradeModal({ open, onClose, feature }: { open: boolean; onClose: () => void; feature: string }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
          onClick={onClose}
          role="dialog" aria-modal="true"
        >
          <motion.div
            initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="glass max-w-md w-full p-8"
          >
            <h2 className="text-2xl font-semibold tracking-tight">Unlock {feature}</h2>
            <p className="mt-3 text-neutral-600">
              You're on the Free plan. Upgrade to Pro to publish directly to Shopify, run the SEO Auditor,
              get the Conversion Analyst, and 500 AI generations every month.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-neutral-700">
              <li>• Direct Shopify publishing</li>
              <li>• All 6 premium templates</li>
              <li>• AI SEO + Conversion tools</li>
              <li>• Brand Voice Guide PDF</li>
            </ul>
            <div className="mt-6 flex gap-3">
              <Link to="/upgrade" className="flex-1 text-center bg-obsidian text-white py-3 rounded-xl font-medium hover:-translate-y-[2px] transition">
                See plans
              </Link>
              <button onClick={onClose} className="px-4 py-3 rounded-xl text-neutral-600 hover:bg-white/60">
                Later
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
