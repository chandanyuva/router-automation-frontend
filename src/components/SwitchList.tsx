import { useAuth } from '../hooks/useAuth';
import { useSwitches } from '../hooks/useSwitches';
import { useDeleteSwitch } from '../hooks/useSwitches';

interface Props {
  selectedId: number | null;
  onSelect: (id: number) => void;
}

export default function SwitchList({ selectedId, onSelect }: Props) {
  const { data: switches, isLoading, error } = useSwitches();
  const { user } = useAuth();
  const deleteSwitchMutation = useDeleteSwitch();

  if (isLoading) return <div>Loading switches...</div>;
  if (error) return <div>Error loading switches</div>;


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
    <ul>
      {switches?.map(sw => (
             <li 
       key={sw.id}
       onClick={() => onSelect(sw.id)}
       className={`p-3 mb-2 rounded cursor-pointer flex justify-between items-center ${
         selectedId === sw.id ? 'bg-blue-500 text-white' : 'bg-gray-200 hover:bg-gray-300'
       }`}
     >
       <div>
         <div className="font-bold">{sw.switch_node_ip}</div>
         <div className="text-sm opacity-80">{sw.switch_node_mac}</div>
       </div>
       
       {user?.role === 'admin' && (
         <button 
           onClick={(e) => handleDelete(e, sw.id, sw.switch_node_ip)}
           disabled={deleteSwitchMutation.isPending}
           className={`text-sm px-2 py-1 rounded ${
             selectedId === sw.id 
               ? 'bg-red-400 text-white hover:bg-red-500' // Styling if switch is currently selected (blue bg)
               : 'bg-red-100 text-red-700 hover:bg-red-200' // Styling if switch is not selected (gray bg)
           }`}
         >
           Delete
         </button>
       )}
     </li>
      ))}
    </ul>
  );
}