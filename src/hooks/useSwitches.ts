import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/axios';
import { Switch } from '../types';

export const useSwitches = () => {
  return useQuery({
    queryKey: ['switches'], // Unique ID for this data
    queryFn: async () => {
      const res = await api.get<{ switches: Switch[] }>('/switches');
      return res.data.switches;
    },
  });
};

// Add Switch Hook
export const useAddSwitch = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { switch_node_ip: string; switch_node_mac: string }) => {
      return api.post('/switches', data);
    },
    onSuccess: () => {
      // Invalidate the cache to automatically refresh the switch list
      queryClient.invalidateQueries({ queryKey: ['switches'] });
    },
  });
};

// Delete Switch Hook
export const useDeleteSwitch = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: number) => {
      return api.delete(`/switches/${id}`);
    },
    onSuccess: () => {
      // Invalidate the switches list to instantly remove the deleted switch from the UI
      queryClient.invalidateQueries({ queryKey: ['switches'] });
    },
  });
};

// Toggle All Power Hook
export const useToggleAllPower = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, action }: { id: number; action: 'on' | 'off' }) => {
      return api.post(`/switches/${id}/power-all`, { action });
    },
    onSuccess: () => {
      // Invalidate routers because their power status just changed!
      queryClient.invalidateQueries({ queryKey: ['routers'] });
    },
  });
};