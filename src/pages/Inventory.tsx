import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import SwitchList from '../components/SwitchList';
import RouterList from '../components/RouterList';
import RouterDetail from '../components/RouterDetail';
import WifiScanWidget from '../components/WifiScanWidget';

export default function Inventory() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  // State to track user selection
  const [selectedSwitchId, setSelectedSwitchId] = useState<number | null>(null);
  const [selectedRouterId, setSelectedRouterId] = useState<number | null>(null);

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <header className="bg-gray-800 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Router Automation Inventory</h1>
        <button onClick={async () => { await logout(); navigate('/login'); }} className="bg-red-500 px-4 py-2 rounded">
          Logout
        </button>
      </header>

      {/* Main 3-Column Layout */}
      <main className="flex-1 flex overflow-hidden">
        
        {/* Column 1: Switches */}
        <div className="w-1/4 border-r p-4 overflow-y-auto bg-gray-50">
          <h2 className="font-bold mb-4">Switches</h2>
          <SwitchList 
            selectedId={selectedSwitchId} 
            onSelect={setSelectedSwitchId} 
          />
        </div>

        {/* Column 2: Routers */}
        <div className="w-1/4 border-r p-4 overflow-y-auto bg-white">
          <h2 className="font-bold mb-4">Routers</h2>
          <RouterList 
            switchId={selectedSwitchId} 
            selectedId={selectedRouterId}
            onSelect={setSelectedRouterId} 
          />
        </div>

        {/* Column 3: Details */}
        <div className="w-1/2 p-4 overflow-y-auto">
          <RouterDetail routerId={selectedRouterId} />
        </div>

      </main>

      {/* Floating Scan Widget */}
      <WifiScanWidget />
    </div>
  );
}