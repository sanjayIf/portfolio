import { create } from 'zustand'

export const useStore = create((set) => ({
  activeSection: 'hero',
  setActiveSection: (s) => set({ activeSection: s }),
}))
