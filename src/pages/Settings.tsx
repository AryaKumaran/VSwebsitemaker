import { useStore } from '../store/useStore';

export default function Settings() {
  const { plan, credits } = useStore();
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-semibold tracking-tight">Settings</h1>
      <div className="glass p-6 mt-6 space-y-3">
        <Row label="Plan" value={plan.toUpperCase()} />
        <Row label="AI credits remaining" value={String(credits)} />
        <Row label="Email" value="you@example.com" />
      </div>
    </div>
  );
}
function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-white/60 last:border-0 pb-2">
      <span className="text-neutral-500">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
