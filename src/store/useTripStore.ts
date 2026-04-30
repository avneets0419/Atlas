import { create } from 'zustand';
import { Destination, Mood } from '../data/destinations';
import { ThemeMode } from '../theme/colors';

interface TripStore {
  // Theme
  themeMode: ThemeMode | null;
  setThemeMode: (mode: ThemeMode | null) => void;
  toggleTheme: () => void;

  // Onboarding
  selectedMood: Mood | null;
  setSelectedMood: (mood: Mood) => void;
  hasOnboarded: boolean;
  setHasOnboarded: (v: boolean) => void;

  // Swipe state
  savedDestinations: Destination[];
  skippedIds: string[];
  saveDestination: (dest: Destination) => void;
  skipDestination: (id: string) => void;
  unsaveDestination: (id: string) => void;
  isSaved: (id: string) => boolean;

  // Active trip (for detail screen)
  activeDestination: Destination | null;
  setActiveDestination: (dest: Destination | null) => void;
}

export const useTripStore = create<TripStore>((set, get) => ({
  // Theme
  themeMode: null, // null = follow system
  setThemeMode: (mode) => set({ themeMode: mode }),
  toggleTheme: () => {
    const current = get().themeMode;
    const system = 'dark'; // fallback
    if (current === null) set({ themeMode: 'light' });
    else if (current === 'light') set({ themeMode: 'dark' });
    else set({ themeMode: null });
  },

  // Onboarding
  selectedMood: null,
  setSelectedMood: (mood) => set({ selectedMood: mood }),
  hasOnboarded: false,
  setHasOnboarded: (v) => set({ hasOnboarded: v }),

  // Swipe
  savedDestinations: [],
  skippedIds: [],
  saveDestination: (dest) =>
    set((state) => ({
      savedDestinations: state.savedDestinations.find((d) => d.id === dest.id)
        ? state.savedDestinations
        : [...state.savedDestinations, dest],
    })),
  skipDestination: (id) =>
    set((state) => ({
      skippedIds: [...state.skippedIds, id],
    })),
  unsaveDestination: (id) =>
    set((state) => ({
      savedDestinations: state.savedDestinations.filter((d) => d.id !== id),
    })),
  isSaved: (id) => get().savedDestinations.some((d) => d.id === id),

  // Active destination
  activeDestination: null,
  setActiveDestination: (dest) => set({ activeDestination: dest }),
}));