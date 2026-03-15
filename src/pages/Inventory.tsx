import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import SwitchList from '../components/SwitchList';
import RouterList from '../components/RouterList';
import RouterDetail from '../components/RouterDetail';
import AddSwitchModal from '../components/AddSwitchModal';
import AddRouterModal from '../components/AddRouterModal';
import { useWifiSocketListener } from '../hooks/useWifi';

export default function Inventory() {
  const { user } = useAuth();
  
  useWifiSocketListener();                                                                              
  // State to track user selection
  const [selectedSwitchId, setSelectedSwitchId] = useState<number | null>(null);
  const [selectedRouterId, setSelectedRouterId] = useState<number | null>(null);
  const [isAddSwitchOpen, setIsAddSwitchOpen] = useState(false);
  const [isAddRouterOpen, setIsAddRouterOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen">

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
    </div>
  );
}