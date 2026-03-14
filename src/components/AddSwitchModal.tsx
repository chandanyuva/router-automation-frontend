import { useState } from 'react';
import { useAddSwitch } from '../hooks/useSwitches';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddSwitchModal({ isOpen, onClose }: Props) {
  const [ip, setIp] = useState('');
  const [mac, setMac] = useState('');
  const addSwitchMutation = useAddSwitch();

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addSwitchMutation.mutateAsync({ 
        switch_node_ip: ip, 
        switch_node_mac: mac 
      });
      // Reset form and close
      setIp('');
      setMac('');
      onClose();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to add switch');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-96">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Add New Switch</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">IP Address</label>
            <input 
              type="text" 
              placeholder="e.g. 192.168.1.177"
              value={ip} 
              onChange={e => setIp(e.target.value)} 
              className="w-full p-2 border rounded" 
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">MAC Address</label>
            <input 
              type="text" 
              placeholder="e.g. 00:1A:2B:3C:4D:5E"
              value={mac} 
              onChange={e => setMac(e.target.value)} 
              className="w-full p-2 border rounded uppercase" 
              required 
            />
          </div>
          <button 
            type="submit" 
            disabled={addSwitchMutation.isPending}
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 disabled:opacity-50"
          >
            {addSwitchMutation.isPending ? 'Adding...' : 'Add Switch'}
          </button>
        </form>
      </div>
    </div>
  );
}