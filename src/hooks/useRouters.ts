import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/axios';

// Define the shape of the data we expect to send to the backend
interface AddRouterData {
  manufacturer: string;
  model: string;
  switch_node_id: number;
  position_in_switch: number;
}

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