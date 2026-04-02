import { create } from "zustand";

export const useStore = create((set) => ({
  transactions: [],

  addTransaction: (transaction) =>
    set((state) => ({
      transactions: [...state.transactions, transaction],
    })),

  clearTransactions: () => set({ transactions: [] }),
}));