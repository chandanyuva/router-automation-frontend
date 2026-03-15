import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/axios';
import type { WifiStatus } from '../types';
import { useSocket } from '../hooks/useSocket';
import { useEffect } from 'react';

export const useWifiStatus = () => {
  return useQuery({
    queryKey: ['wifiStatus'],
    queryFn: async () => {
      const res = await api.get<{ data: WifiStatus }>('/wifi/status');
      return res.data.data;
    },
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

export const useWifiSocketListener = () => {
  const { socket } = useSocket();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!socket) return;

    const handleWifiStatus = (status: WifiStatus) => {
      // Overwrite the React Query cache instantly when the backend pushes data
      queryClient.setQueryData(['wifiStatus'], status);
    };

    socket.on('wifi-status', handleWifiStatus);

    return () => {
      socket.off('wifi-status', handleWifiStatus);
    };
  }, [socket, queryClient]);
};