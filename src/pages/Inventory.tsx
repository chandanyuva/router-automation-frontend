import { useState } from 'react';
import { useAuth, } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import WifiStatusIndicator from '../components/WifiStatusIndicator';
import SwitchList from '../components/SwitchList';
import RouterList from '../components/RouterList';
import RouterDetail from '../components/RouterDetail';
import WifiScanWidget from '../components/WifiScanWidget';
import AddSwitchModal from '../components/AddSwitchModal';
import AddRouterModal from '../components/AddRouterModal';
import LiveLogsTerminal from '../components/LiveLogsTerminal';
import { useWifiSocketListener } from '../hooks/useWifi';

export default function Inventory() {
  useWifiSocketListener();                                                                              
  const { logout ,user } = useAuth();
  const navigate = useNavigate();
  // State to track user selection
  const [selectedSwitchId, setSelectedSwitchId] = useState<number | null>(null);
  const [selectedRouterId, setSelectedRouterId] = useState<number | null>(null);
  const [isAddSwitchOpen, setIsAddSwitchOpen] = useState(false);
  const [isAddRouterOpen, setIsAddRouterOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen">                                                        
      {/* Header */}
      <header className="bg-gray-800 text-white p-4 flex justify-between items-center">
        {/* Left: Title */}
        <div className="flex-1">
          <h1 className="text-xl font-bold">Router Automation Inventory</h1>
        </div>

        {/* Center: Live Wi-Fi Status */}
        <div className="flex-1 flex justify-center">
          <WifiStatusIndicator />
        </div>

        {/* Right: Actions */}
        <div className="flex-1 flex justify-end space-x-4">
          {user?.role === 'admin' && (
            <button 
              onClick={() => navigate('/admin')} 
              className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700 transition-colors"
            >
              Admin Settings
            </button>
          )}
          <button 
            onClick={async () => { await logout(); navigate('/login'); }} 
            className="bg-red-500 px-4 py-2 rounded hover:bg-red-600 transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main 3-Column Layout */}
      <main className="flex-1 flex overflow-hidden">
        
             {/* Column 1: Switches */}
     <div className="w-1/4 border-r p-4 overflow-y-auto bg-gray-50">
       <div className="flex justify-between items-center mb-4">
         <h2 className="font-bold">Switches</h2>
         {user?.role === 'admin' && (
           <button 
             onClick={() => setIsAddSwitchOpen(true)}
             className="text-sm bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200"
           >
             + Add
           </button>
         )}
       </div>
       <SwitchList 
         selectedId={selectedSwitchId} 
         onSelect={setSelectedSwitchId} 
       />
     </div>

      {/* Column 2: Routers */}
     <div className="w-1/4 border-r p-4 overflow-y-auto bg-white">
       <div className="flex justify-between items-center mb-4">
         <h2 className="font-bold">Routers</h2>
         {/* Only show Add button if user is Admin AND a switch is actually selected */}
         {user?.role === 'admin' && selectedSwitchId && (
           <button 
             onClick={() => setIsAddRouterOpen(true)}
             className="text-sm bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200"
           >
             + Add
           </button>
         )}
       </div>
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
      
      {/* Modals */}
      <AddSwitchModal 
        isOpen={isAddSwitchOpen} 
        onClose={() => setIsAddSwitchOpen(false)} 
      />
      <AddRouterModal 
        isOpen={isAddRouterOpen} 
        onClose={() => setIsAddRouterOpen(false)}
        selectedSwitchId={selectedSwitchId} // Pass down the selected switch!
      />

      {/* Floating Scan Widget */}
      <WifiScanWidget />
      {/* Floating Terminal */}
      <LiveLogsTerminal />
    </div>
  );
}