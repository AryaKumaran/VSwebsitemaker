import { create } from 'zustand';

export type Plan = 'free' | 'pro' | 'agency';

export interface BrandIdentity {
  storeName: string;
  niche: string;
  audience: string;
  tone: string;
  palette: string[];
}

export interface StoreProject {
  id: string;
  identity: BrandIdentity;
  pages: string[];
  copy: Record<string, string>;
  template: string;
  createdAt: number;
}

interface AppState {
  plan: Plan;
  credits: number;
  projects: StoreProject[];
  currentProject: StoreProject | null;
  setPlan: (p: Plan) => void;
  consumeCredit: (n?: number) => boolean;
  upsertProject: (p: StoreProject) => void;
  setCurrent: (p: StoreProject | null) => void;
}

const PLAN_CREDITS: Record<Plan, number> = { free: 20, pro: 500, agency: 99999 };

export const useStore = create<AppState>((set, get) => ({
  plan: 'free',
  credits: PLAN_CREDITS.free,
  projects: [],
  currentProject: null,
  setPlan: (p) => set({ plan: p, credits: PLAN_CREDITS[p] }),
  consumeCredit: (n = 1) => {
    const c = get().credits;
    if (c < n) return false;
    set({ credits: c - n });
    return true;
  },
  upsertProject: (p) =>
    set((s) => {
      const idx = s.projects.findIndex((x) => x.id === p.id);
      const next = [...s.projects];
      if (idx >= 0) next[idx] = p; else next.push(p);
      return { projects: next, currentProject: p };
    }),
  setCurrent: (p) => set({ currentProject: p }),
}));
