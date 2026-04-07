import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';

export default function Stores() {
  const { projects } = useStore();
  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-semibold tracking-tight">My Stores</h1>
      {projects.length === 0 ? (
        <div className="glass p-10 mt-6 text-center">
          <div className="text-5xl">🛍️</div>
          <h2 className="mt-4 text-xl font-semibold">No stores yet</h2>
          <p className="text-neutral-500 mt-1">Spin up your first AI-built Shopify store in minutes.</p>
          <Link to="/builder" className="inline-block mt-5 bg-obsidian text-white px-5 py-3 rounded-xl">Create a store</Link>
        </div>
      ) : (
        <ul className="grid md:grid-cols-2 gap-4 mt-6">
          {projects.map((p) => (
            <li key={p.id} className="glass p-5">
              <div className="font-medium">{p.identity.storeName}</div>
              <div className="text-sm text-neutral-500">{p.identity.niche} · {p.template}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
