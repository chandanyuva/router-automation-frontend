import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';
import type { WifiNetwork } from '../types';

export default function WifiScanWidget() {
  const [isOpen, setIsOpen] = useState(false);

  const { data: scanResults, refetch } = useQuery({
    queryKey: ['wifiScan'],
    queryFn: async () => {
      const res = await api.get('/wifi/scan');
      return res.data.ssids;
    }
  });

  return (
    <>
      {/* Floating Button */}
      <button 
        onClick={() => { setIsOpen(true); refetch(); }}
        className="fixed bottom-4 right-4 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700"
      >
        📶 Scan WiFi
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-96 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Nearby Networks</h2>
              <button onClick={() => setIsOpen(false)} className="text-gray-500">✕</button>
            </div>
            
            <ul className="space-y-2">
              {scanResults?.map((network: WifiNetwork) => (
                <li key={network.ssid} className="p-2 border rounded">
                  <div className="font-bold">{network.ssid}</div>
                  <div className="text-sm text-gray-600">
                    {network.signal} | {network.band} | {network.authentication}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}