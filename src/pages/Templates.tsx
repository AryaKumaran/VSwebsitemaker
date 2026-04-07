import { useStore } from '../store/useStore';

const TEMPLATES = [
  { name: 'Minimal', free: true }, { name: 'Bold', free: true },
  { name: 'Editorial', free: false }, { name: 'Luxury', free: false },
  { name: 'Playful', free: false }, { name: 'Tech', free: false },
];

export default function Templates() {
  const { plan } = useStore();
  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-semibold tracking-tight">Templates</h1>
      <p className="text-neutral-500 mt-2">Six premium designs with conversion-ready section variants.</p>
      <div className="grid md:grid-cols-3 gap-4 mt-6">
        {TEMPLATES.map((t) => {
          const locked = plan === 'free' && !t.free;
          return (
            <div key={t.name} className="glass p-5 relative">
              <div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-neutral-100 to-neutral-200" />
              <div className="mt-3 font-medium">{t.name}</div>
              <div className="text-xs text-neutral-500">Hero · Social proof · Feature grid · Footer</div>
              {locked && <span className="absolute top-3 right-3 text-[10px] uppercase bg-obsidian text-white rounded-full px-2 py-0.5">Pro</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
