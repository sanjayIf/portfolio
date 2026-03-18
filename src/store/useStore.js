import { create } from 'zustand'

export const useStore = create((set) => ({
  activeSection: 'hero',
  selectedProject: null,
  loaded: false,

  setActiveSection: (section) => set({ activeSection: section }),
  setSelectedProject: (project) => set({ selectedProject: project }),
  clearSelectedProject: () => set({ selectedProject: null }),
  setLoaded: () => set({ loaded: true }),
}))
