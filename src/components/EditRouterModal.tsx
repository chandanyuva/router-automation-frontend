import { useState, useEffect } from 'react';
import { useUpdateRouter } from '../hooks/useRouters';
import type { Router } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  router: Router | undefined;
}

export default function EditRouterModal({ isOpen, onClose, router }: Props) {
  const updateRouterMutation = useUpdateRouter();
  
  // Initialize state directly from the prop
  const [formData, setFormData] = useState<any>({
    manufacturer: router?.manufacturer || '',
    model: router?.model || '',
    serial_number: router?.serial_number || '',
    wireless_ssid_24ghz: router?.wireless_ssid_24ghz || '',
    wireless_ssid_5ghz: router?.wireless_ssid_5ghz || '',
    wireless_ssid_6ghz: router?.wireless_ssid_6ghz || '',
    wireless_password: router?.wireless_password || '',
    admin_page_url: router?.admin_page_url || '',
  });

  if (!isOpen || !router) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateRouterMutation.mutateAsync({ id: router.id, data: formData });
      onClose();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to update router');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-[32rem] max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Edit Router Details</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Manufacturer</label>
              <input name="manufacturer" value={formData.manufacturer} onChange={handleChange} className="w-full p-2 border rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Model</label>
              <input name="model" value={formData.model} onChange={handleChange} className="w-full p-2 border rounded" />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Serial Number</label>
            <input name="serial_number" value={formData.serial_number} onChange={handleChange} className="w-full p-2 border rounded" />
          </div>

          <div className="border-t pt-4">
            <h3 className="font-bold mb-2">Wi-Fi Settings</h3>
            <div className="space-y-2">
              <input name="wireless_ssid_24ghz" placeholder="2.4GHz SSID" value={formData.wireless_ssid_24ghz} onChange={handleChange} className="w-full p-2 border rounded" />
              <input name="wireless_ssid_5ghz" placeholder="5GHz SSID" value={formData.wireless_ssid_5ghz} onChange={handleChange} className="w-full p-2 border rounded" />
              <input name="wireless_ssid_6ghz" placeholder="6GHz SSID" value={formData.wireless_ssid_6ghz} onChange={handleChange} className="w-full p-2 border rounded" />
              <input type="text" name="wireless_password" placeholder="Wi-Fi Password" value={formData.wireless_password} onChange={handleChange} className="w-full p-2 border rounded" />
            </div>
          </div>

          <div className="border-t pt-4">
            <h3 className="font-bold mb-2">Admin Panel Settings</h3>
            <input name="admin_page_url" placeholder="e.g. http://192.168.0.1" value={formData.admin_page_url} onChange={handleChange} className="w-full p-2 border rounded" />
          </div>

          <button 
            type="submit" 
            disabled={updateRouterMutation.isPending}
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 disabled:opacity-50 mt-4"
          >
            {updateRouterMutation.isPending ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
}