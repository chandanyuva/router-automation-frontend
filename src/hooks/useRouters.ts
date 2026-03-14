import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/axios';

// Define the shape of the data we expect to send to the backend
interface AddRouterData {
  manufacturer: string;
  model: string;
  switch_node_id: number;
  position_in_switch: number;
}


// Add Router
export const useAddRouter = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: AddRouterData) => {
      return api.post('/routers', data);
    },
    onSuccess: (_, variables) => {
      // Invalidate specifically the routers for the switch we just added to
      queryClient.invalidateQueries({ queryKey: ['routers', variables.switch_node_id] });
    },
  });
};

// Update Router Hook
export const useUpdateRouter = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: any }) => {
      return api.put(`/routers/${id}`, data);
    },
    onSuccess: (_, variables) => {
      // Invalidate both the specific router and the general routers list
      queryClient.invalidateQueries({ queryKey: ['router', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['routers'] });
    },
  });
};

// Delete Router Hook
export const useDeleteRouter = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: number) => {
      return api.delete(`/routers/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['routers'] });
    },
  });
};

// Toggle Router Power Hook
export const useToggleRouterPower = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, action }: { id: number; action: 'on' | 'off' }) => {
      return api.post(`/routers/${id}/power`, { action });
    },
    onSuccess: (_, variables) => {
      // Invalidate the specific router and the general list to update the UI
      queryClient.invalidateQueries({ queryKey: ['router', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['routers'] });
    },
  });
};