import { useState } from 'react';
import { useStore } from '../store/useStore';
import UpgradeModal from '../components/UpgradeModal';
import { fitFontSize } from '../lib/pretext';

export default function Preview() {
  const { currentProject, plan } = useStore();
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [showUpgrade, setShowUpgrade] = useState(false);

  if (!currentProject) return <div className="text-neutral-500">No project yet — start in the Builder.</div>;

  const headline = currentProject.copy.headline ?? `Welcome to ${currentProject.identity.storeName}`;
  const sub = currentProject.copy.sub ?? 'A better way to shop, designed around you.';
  const about = currentProject.copy.about ?? '';
  const accent = currentProject.identity.palette[2] ?? '#E11D48';

  const containerWidth = device === 'desktop' ? 900 : 360;
  const heroFontSize = fitFontSize(headline, containerWidth - 64, 32, 80);

  function handlePublish() {
    if (plan === 'free') { setShowUpgrade(true); return; }
    alert('Publishing to Shopify…');
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <nav className="text-sm text-neutral-500">Builder / Preview</nav>
          <h1 className="text-2xl font-semibold mt-1">{currentProject.identity.storeName}</h1>
        </div>
        <div className="flex gap-2">
          <div className="bg-white rounded-xl p-1 flex">
            {(['desktop','mobile'] as const).map((d) => (
              <button key={d} onClick={() => setDevice(d)}
                className={`px-3 py-1.5 rounded-lg text-sm ${device === d ? 'bg-obsidian text-white' : 'text-neutral-600'}`}>{d}</button>
            ))}
          </div>
          <button onClick={handlePublish}
            className="bg-obsidian text-white px-4 py-2 rounded-xl hover:-translate-y-[2px] transition">
            {plan === 'free' ? 'Publish (Pro)' : 'Publish to Shopify'}
          </button>
        </div>
      </div>

      {plan === 'free' && (
        <div className="glass p-3 mt-4 text-sm text-amber-700 border border-amber-200">
          You're on Free — preview only. Upgrade to Pro to publish to your Shopify store.
        </div>
      )}

      <div className="mt-6 flex justify-center">
        <div
          className="bg-white rounded-2xl shadow-glass overflow-hidden"
          style={{ width: containerWidth, transition: 'width .3s ease' }}
        >
          {/* Announcement bar */}
          <div className="text-white text-xs text-center py-2" style={{ background: accent }}>
            Free shipping over $50 · 30-day returns
          </div>
          {/* Nav */}
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <div className="font-semibold">{currentProject.identity.storeName || 'Storely'}</div>
            <div className="flex gap-4 text-sm text-neutral-600">
              <span>Shop</span><span>About</span><span>Cart</span>
            </div>
          </div>
          {/* Hero */}
          <section className="px-8 py-14 text-center">
            <h2 style={{ fontSize: heroFontSize, lineHeight: 1.05 }} className="font-semibold tracking-tight">
              {headline}
            </h2>
            <p className="mt-4 text-neutral-600 max-w-xl mx-auto">{sub}</p>
            <button className="mt-6 bg-obsidian text-white px-6 py-3 rounded-xl">Shop now</button>
            {/* Social proof ribbon */}
            <div className="mt-8 text-xs uppercase tracking-wide text-neutral-500">
              ★★★★★ 4.9 · Trusted by 12,000+ customers
            </div>
          </section>
          {/* Feature grid */}
          <section className="grid grid-cols-3 gap-3 px-6 pb-8">
            {['Free shipping','30-day returns','Secure checkout'].map((f) => (
              <div key={f} className="bg-base rounded-xl p-3 text-xs text-center text-neutral-600">{f}</div>
            ))}
          </section>
          {/* About */}
          {about && (
            <section className="px-8 py-8 border-t">
              <h3 className="text-xl font-semibold">Our story</h3>
              <p className="text-neutral-600 mt-2 text-sm">{about}</p>
            </section>
          )}
          {/* Footer */}
          <footer className="px-8 py-6 border-t bg-base text-xs text-neutral-500 flex justify-between">
            <span>© {currentProject.identity.storeName}</span>
            <span>Newsletter →</span>
          </footer>
        </div>
      </div>

      <UpgradeModal open={showUpgrade} onClose={() => setShowUpgrade(false)} feature="Shopify Publishing" />
    </div>
  );
}
