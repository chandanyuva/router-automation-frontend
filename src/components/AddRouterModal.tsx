import { useState } from 'react';
import { useAddRouter } from '../hooks/useRouters';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  // We MUST know which switch is currently selected so we can attach the router to it
  selectedSwitchId: number | null; 
}

export default function AddRouterModal({ isOpen, onClose, selectedSwitchId }: Props) {
  const [manufacturer, setManufacturer] = useState('');
  const [model, setModel] = useState('');
  // Position is a number, we default to 0 (the first relay on the switch)
  const [position, setPosition] = useState<number>(0); 
  
  const addRouterMutation = useAddRouter();

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedSwitchId) {
      alert("Error: No switch selected.");
      return;
    }

    try {
      await addRouterMutation.mutateAsync({ 
        manufacturer,
        model,
        switch_node_id: selectedSwitchId,
        position_in_switch: position
      });
      
      // Reset form and close
      setManufacturer('');
      setModel('');
      setPosition(0);
      onClose();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to add router');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-96">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Add New Router</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">✕</button>
        </div>

        {/* Safety Warning */}
        {!selectedSwitchId && (
          <div className="bg-red-100 text-red-700 p-2 rounded mb-4 text-sm">
            Please select a switch from the list first!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Manufacturer</label>
            <input 
              type="text" 
              placeholder="e.g. TP-Link"
              value={manufacturer} 
              onChange={e => setManufacturer(e.target.value)} 
              className="w-full p-2 border rounded" 
              required 
              disabled={!selectedSwitchId}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Model</label>
            <input 
              type="text" 
              placeholder="e.g. Archer AX50"
              value={model} 
              onChange={e => setModel(e.target.value)} 
              className="w-full p-2 border rounded" 
              required 
              disabled={!selectedSwitchId}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Switch Relay Position (0-9)</label>
            <input 
              type="number" 
              min="0"
              max="9"
              value={position} 
              onChange={e => setPosition(parseInt(e.target.value))} 
              className="w-full p-2 border rounded" 
              required 
              disabled={!selectedSwitchId}
            />
          </div>
          <button 
            type="submit" 
            disabled={addRouterMutation.isPending || !selectedSwitchId}
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 disabled:opacity-50"
          >
            {addRouterMutation.isPending ? 'Adding...' : 'Add Router'}
          </button>
        </form>
      </div>
    </div>
  );
}