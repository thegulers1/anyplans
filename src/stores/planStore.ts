import { create } from 'zustand';
import { Plan } from '../types';

interface PlanState {
  todayPlan: Plan | null;
  planHistory: Plan[];
  isGenerating: boolean;

  setTodayPlan: (plan: Plan | null) => void;
  setPlanHistory: (plans: Plan[]) => void;
  setGenerating: (isGenerating: boolean) => void;
}

export const usePlanStore = create<PlanState>((set) => ({
  todayPlan: null,
  planHistory: [],
  isGenerating: false,

  setTodayPlan: (plan) => set({ todayPlan: plan }),
  setPlanHistory: (plans) => set({ planHistory: plans }),
  setGenerating: (isGenerating) => set({ isGenerating }),
}));
