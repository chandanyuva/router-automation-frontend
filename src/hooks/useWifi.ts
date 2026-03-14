import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/axios';
import type { WifiStatus } from '../types';

export const useWifiStatus = () => {
  return useQuery({
    queryKey: ['wifiStatus'],
    queryFn: async () => {
      const res = await api.get<{ data: WifiStatus }>('/wifi/status');
      return res.data.data;
    },
    // The magic here: This tells React Query to automatically fetch the status 
    // every 5 seconds, keeping your UI in perfectly live sync with the backend!
    refetchInterval: 5000, 
  });
};

export const useDisconnectWifi = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async () => {
      return api.post('/wifi/disconnect');
    },
    onSuccess: () => {
      // Force an immediate refetch of the status to update the UI instantly
      queryClient.invalidateQueries({ queryKey: ['wifiStatus'] });
    },
  });
};