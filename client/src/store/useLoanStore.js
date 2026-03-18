import { create } from 'zustand';
import api from '../api/axios';

export const useLoanStore = create((set, get) => ({
  loans: [],
  isLoading: false,
  error: null,

  fetchLoans: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get('/loans');
      set({ loans: response.data, isLoading: false });
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to fetch loans', isLoading: false });
    }
  },

  addLoan: async (loanData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.post('/loans', loanData);
      set({ loans: [response.data, ...get().loans], isLoading: false });
      return response.data;
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to add loan', isLoading: false });
      throw error;
    }
  },

  updateLoan: async (id, loanData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.put(`/loans/${id}`, loanData);
      set({ 
        loans: get().loans.map(loan => loan.id === id ? response.data : loan),
        isLoading: false 
      });
      return response.data;
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to update loan', isLoading: false });
      throw error;
    }
  },

  deleteLoan: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await api.delete(`/loans/${id}`);
      set({ 
        loans: get().loans.filter(loan => loan.id !== id),
        isLoading: false 
      });
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to delete loan', isLoading: false });
      throw error;
    }
  }
}));
