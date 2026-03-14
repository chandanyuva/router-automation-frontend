import { useAuth } from '../hooks/useAuth';
import { useSwitches,useDeleteSwitch,useToggleAllPower } from '../hooks/useSwitches';

interface Props {
  selectedId: number | null;
  onSelect: (id: number) => void;
}

export default function SwitchList({ selectedId, onSelect }: Props) {
  const { data: switches, isLoading, error } = useSwitches();
  const { user } = useAuth();
  const deleteSwitchMutation = useDeleteSwitch();
  const toggleAllMutation = useToggleAllPower();

  if (isLoading) return <div>Loading switches...</div>;
  if (error) return <div>Error loading switches</div>;

  const handlePowerAll = async (e: React.MouseEvent, id: number, action: 'on' | 'off') => {
  e.stopPropagation(); // Don't select the switch
  try {
    await toggleAllMutation.mutateAsync({ id, action });
  } catch (err: any) {
    alert(err.response?.data?.error || `Failed to turn ${action} routers`);
  }
};

  const handleDelete = async (e: React.MouseEvent, id: number, ip: string) => {
  // Stop the click from bubbling up and "selecting" the switch
  e.stopPropagation(); 
  
  if (window.confirm(`WARNING: Are you sure you want to delete switch ${ip}? You cannot delete a switch if it has routers attached to it.`)) {
    try {
      await deleteSwitchMutation.mutateAsync(id);
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to delete switch');
    }
  }
};

    return (
    <ul className="space-y-3">
      {switches?.map(sw => (
        <li 
          key={sw.id}
          onClick={() => onSelect(sw.id)}
          className={`p-3 rounded-lg border cursor-pointer transition-colors ${
            selectedId === sw.id 
              ? 'border-blue-500 bg-blue-50' 
              : 'border-gray-200 bg-white hover:border-blue-300'
          }`}
        >
          {/* Top Section: Info */}
          <div className="mb-3">
            <div className="font-bold text-lg text-gray-800">{sw.switch_node_ip}</div>
            <div className="text-xs text-gray-500 font-mono tracking-wider">{sw.switch_node_mac}</div>
          </div>
          
          {/* Bottom Section: Actions */}
          <div className="flex justify-between items-center border-t border-gray-100 pt-2 mt-2">
            
            {/* Power Controls */}
            <div className="flex items-center space-x-1">
              <span className="text-xs text-gray-400 mr-1 uppercase font-bold tracking-wider">Power All</span>
              <button 
                onClick={(e) => handlePowerAll(e, sw.id, 'on')}
                disabled={toggleAllMutation.isPending}
                className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded hover:bg-green-200 font-medium disabled:opacity-50"
                title="Turn all routers ON"
              >
                ON
              </button>
              <button 
                onClick={(e) => handlePowerAll(e, sw.id, 'off')}
                disabled={toggleAllMutation.isPending}
                className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded hover:bg-red-200 font-medium disabled:opacity-50"
                title="Turn all routers OFF"
              >
                OFF
              </button>
            </div>

            {/* Admin Delete Button */}
            {user?.role === 'admin' && (
              <button 
                onClick={(e) => handleDelete(e, sw.id, sw.switch_node_ip)}
                disabled={deleteSwitchMutation.isPending}
                className="text-xs text-red-500 hover:text-red-700 hover:bg-red-50 px-2 py-1 rounded transition-colors disabled:opacity-50"
              >
                Delete
              </button>
            )}

          </div>
        </li>
      ))}
    </ul>
  );
}