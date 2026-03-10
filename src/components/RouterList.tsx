import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';
import { Router } from '../types';

interface Props {
  switchId: number | null;
  selectedId: number | null;
  onSelect: (id: number) => void;
}

export default function RouterList({ switchId, selectedId, onSelect }: Props) {
  // Only fetch if a switch is selected
  const { data: routers, isLoading } = useQuery({
    queryKey: ['routers', switchId], // Include switchId in key so it refetches when switch changes
    queryFn: async () => {
      if (!switchId) return [];
      const res = await api.get(`/routers?switch_node_id=${switchId}`);
      return res.data.routers as Router[];
    },
    enabled: !!switchId // Don't run query if switchId is null
  });

  if (!switchId) return <div className="text-gray-500">Select a switch</div>;
  if (isLoading) return <div>Loading routers...</div>;

  return (
    <ul>
      {routers?.map(router => (
        <li 
          key={router.id}
          onClick={() => onSelect(router.id)}
          className={`p-3 mb-2 rounded cursor-pointer border ${
            selectedId === router.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
          }`}
        >
          <div className="font-bold">{router.manufacturer} {router.model}</div>
          <div className="text-sm text-gray-600">
            {router.wireless_ssid_24ghz || 'No 2.4G'} | {router.wireless_ssid_5ghz || 'No 5G'}
          </div>
          <div className={`text-xs mt-1 ${router.power_status === 'on' ? 'text-green-600' : 'text-red-600'}`}>
            Power: {router.power_status.toUpperCase()}
          </div>
        </li>
      ))}
    </ul>
  );
}