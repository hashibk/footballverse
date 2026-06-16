"use client";

import { create } from "zustand";

type FootballStore = {
  recentSearches: string[];
  favorites: string[];
  addRecentSearch: (query: string) => void;
  toggleFavorite: (id: string) => void;
};

export const useFootballStore = create<FootballStore>((set) => ({
  recentSearches: [],
  favorites: [],
  addRecentSearch: (query) =>
    set((state) => ({
      recentSearches: [query, ...state.recentSearches.filter((item) => item !== query)].slice(0, 6)
    })),
  toggleFavorite: (id) =>
    set((state) => ({
      favorites: state.favorites.includes(id)
        ? state.favorites.filter((item) => item !== id)
        : [...state.favorites, id]
    }))
}));
