import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/axios';
import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useDeleteRouter,useToggleRouterPower  } from '../hooks/useRouters';
import EditRouterModal from './EditRouterModal';


interface Props {
  routerId: number | null;
}

export default function RouterDetail({ routerId }: Props) {
  const togglePowerMutation = useToggleRouterPower();

  const parseSecurityTypes = (input: string | string[] | null): string[] => {
    if (!input) return [];
    if (Array.isArray(input)) return input;
    // Handle comma-separated string like "WPA2-PSK,WPA3-SAE"
    return input.split(',').map(s => s.trim());
  };

  const queryClient = useQueryClient();
  const { user } = useAuth();
  const deleteRouterMutation = useDeleteRouter();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedBand, setSelectedBand] = useState<'2.4' | '5' | '6'>('5');

  // Fetch single router details
  const { data: router, isLoading } = useQuery({
    queryKey: ['router', routerId],
    queryFn: async () => {
      if (!routerId) return null;
      const res = await api.get(`/routers/${routerId}`);
      return res.data.router;
    },
    enabled: !!routerId
  });

  // Fetch scan results from global cache
  const { data: scanResults } = useQuery({
    queryKey: ['wifiScan'],
    queryFn: async () => {
      const res = await api.get('/wifi/scan');
      return res.data.ssids;
    }
  });

  // Connect Mutation
  const connectMutation = useMutation({
    mutationFn: async ({ ssid, securityType }: { ssid: string; securityType: string }) => {
      return api.post('/wifi/connect', { 
        ssid, 
        password: router?.wireless_password,
        securityType 
      });
    },
    onSuccess: () => {
      alert('Connected successfully!');
      queryClient.invalidateQueries({ queryKey: ['wifiStatus'] });
    }
  });

  if (!routerId) return <div className="text-gray-500">Select a router</div>;
  if (isLoading) return <div>Loading details...</div>;

  // LOGIC: Determine which bands are available based on scan results
  const bands = [
    { key: '2.4', label: '2.4 GHz', dbSsid: router.wireless_ssid_24ghz },
    { key: '5', label: '5 GHz', dbSsid: router.wireless_ssid_5ghz },
    { key: '6', label: '6 GHz', dbSsid: router.wireless_ssid_6ghz },
  ];

  const handleDelete = async () => {
  if (window.confirm(`Are you sure you want to delete the ${router.manufacturer} ${router.model}?`)) {
    try {
      await deleteRouterMutation.mutateAsync(router.id);
      // You might want to pass a callback to clear selectedRouterId in the parent here, 
      // but invalidating the query will at least remove it from the list.
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to delete router');
    }
  }
};

  return (
    <div className="space-y-6">
      {/* Router Info Card */}
      <div className="bg-white p-4 rounded shadow flex justify-between items-start">
        <div>
          <h2 className="text-xl font-bold">{router.manufacturer} {router.model}</h2>
          <p className="text-gray-600">Serial: {router.serial_number}</p>
          <p className="text-gray-600">Position: {router.position_in_switch}</p>
        </div>
        
        {/* POWER BUTTON */}
        <div className="flex items-center space-x-3">
         <span className="font-bold">Power:</span>
         <button
           onClick={() => togglePowerMutation.mutate({ 
             id: router.id, 
             action: router.power_status === 'on' ? 'off' : 'on' 
           })}
           disabled={togglePowerMutation.isPending}
           className={`px-4 py-1 rounded font-bold text-white transition-colors ${
             router.power_status === 'on' 
               ? 'bg-green-500 hover:bg-green-600' 
               : 'bg-red-500 hover:bg-red-600'
           } disabled:opacity-50`}
         >
           {togglePowerMutation.isPending 
             ? 'Toggling...' 
             : router.power_status.toUpperCase()}
         </button>
       </div>

        {user?.role === 'admin' && (
          <div className="flex space-x-2">
            <button onClick={() => setIsEditModalOpen(true)} className="text-sm bg-yellow-100 text-yellow-700 px-2 py-1 rounded hover:bg-yellow-200">
              Edit
            </button>
            <button onClick={handleDelete} disabled={deleteRouterMutation.isPending} className="text-sm bg-red-100 text-red-700 px-2 py-1 rounded hover:bg-red-200">
              Delete
            </button>
          </div>
        )}
      </div>

      {/* Band Selection */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-bold mb-3">Select Band</h3>
        <div className="flex gap-2">
          {bands.map(band => {
            // Check if this band is actually reachable (found in scan)
            const isReachable = scanResults?.some((n: any) => n.ssid === band.dbSsid);
            const isSelected = selectedBand === band.key;

            return (
              <button
                key={band.key}
                disabled={!isReachable}
                onClick={() => setSelectedBand(band.key as any)}
                className={`px-4 py-2 rounded ${
                  !isReachable ? 'bg-gray-100 text-gray-400 cursor-not-allowed' :
                  isSelected ? 'bg-blue-500 text-white' : 'bg-gray-200 hover:bg-gray-300'
                }`}
              >
                {band.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Security & Connect */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-bold mb-3">Security</h3>
        <select className="w-full p-2 border rounded mb-4">
          {parseSecurityTypes(router.security_types).map((type: string) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>

        <button 
          onClick={() => {
            const targetSsid = selectedBand === '2.4' ? router.wireless_ssid_24ghz : 
                               selectedBand === '5' ? router.wireless_ssid_5ghz : 
                               router.wireless_ssid_6ghz;
            
            if (targetSsid) {
              connectMutation.mutate({ ssid: targetSsid, securityType: 'WPA2' });
            }
          }}
          className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
        >
          Connect to {selectedBand} GHz
        </button>
      </div>
      <EditRouterModal 
        key={router.id}
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
        router={router} 
      />
    </div>
  );
}