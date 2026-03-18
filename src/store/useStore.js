import { create } from 'zustand'

export const useStore = create((set) => ({
  activeSection: 'hero',
  selectedProject: null,
  loaded: false,

  setActiveSection: (s) => set({ activeSection: s }),
  openProject: (p) => set({ selectedProject: p }),
  closeProject: () => set({ selectedProject: null }),
  setLoaded: () => set({ loaded: true }),
}))
