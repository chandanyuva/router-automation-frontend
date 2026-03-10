import { useQuery } from '@tanstack/react-query';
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