import { useWifiStatus, useDisconnectWifi } from '../hooks/useWifi';

export default function WifiStatusIndicator() {
  const { data: status, isLoading } = useWifiStatus();
  const disconnectMutation = useDisconnectWifi();

  if (isLoading) {
    return <div className="text-sm text-gray-400">Checking Wi-Fi...</div>;
  }

  // If the backend returns connected: true
  if (status?.connected && status.details) {
    return (
      <div className="flex items-center space-x-3 bg-gray-700 rounded-full px-3 py-1">
        {/* Pulsing Green Dot */}
        <div className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
        </div>
        
        {/* Network Info */}
        <div className="flex flex-col">
          <span className="text-sm font-bold text-white leading-tight">
            {status.details.ssid}
          </span>
          <span className="text-xs text-gray-300 leading-tight">
            {status.details.signal} • {status.details.band}
          </span>
        </div>

        {/* Disconnect Button */}
        <button 
          onClick={() => disconnectMutation.mutate()}
          disabled={disconnectMutation.isPending}
          className="ml-2 text-xs bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded transition-colors disabled:opacity-50"
          title="Disconnect from Wi-Fi"
        >
          {disconnectMutation.isPending ? '...' : 'Disconnect'}
        </button>
      </div>
    );
  }

  // If disconnected
  return (
    <div className="flex items-center space-x-2 bg-gray-700 rounded-full px-3 py-1">
      <div className="h-3 w-3 rounded-full bg-red-500"></div>
      <span className="text-sm font-medium text-gray-300">Disconnected</span>
    </div>
  );
}