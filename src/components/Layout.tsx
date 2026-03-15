import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import WifiStatusIndicator from './WifiStatusIndicator';
import WifiScanWidget from './WifiScanWidget';
import LiveLogsTerminal from './LiveLogsTerminal';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Persistent Header */}
      <header className="bg-gray-800 text-white p-4 flex justify-between items-center shadow-md z-10">
        
        {/* Left: Title & Navigation */}
        <div className="flex items-center space-x-8 flex-1">
          <Link to="/" className="text-xl font-bold hover:text-gray-300 transition-colors">
            Router Automation
          </Link>
          
          <nav className="hidden md:flex space-x-4">
            <Link 
              to="/" 
              className={`hover:text-white transition-colors ${location.pathname === '/' ? 'text-white font-semibold border-b-2 border-blue-400' : 'text-gray-400'}`}
            >
              Inventory
            </Link>
            {user?.role === 'admin' && (
              <Link 
                to="/admin" 
                className={`hover:text-white transition-colors ${location.pathname === '/admin' ? 'text-white font-semibold border-b-2 border-blue-400' : 'text-gray-400'}`}
              >
                Admin Settings
              </Link>
            )}
          </nav>
        </div>

        {/* Center: Live Wi-Fi Status */}
        <div className="flex-1 flex justify-center">
          <WifiStatusIndicator />
        </div>

        {/* Right: User Actions */}
        <div className="flex-1 flex justify-end items-center space-x-4">
          <div className="text-sm text-gray-300 hidden sm:block">
            {user?.email} <span className="text-xs bg-gray-700 px-2 py-0.5 rounded ml-2">{user?.role}</span>
          </div>
          <button 
            onClick={handleLogout} 
            className="bg-red-500 px-4 py-1.5 rounded hover:bg-red-600 transition-colors text-sm font-medium"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Dynamic Page Content (Inventory or AdminSettings) */}
      <div className="flex-1 overflow-hidden relative">
        <Outlet />
      </div>

      {/* Global Widgets */}
      <WifiScanWidget />
      <LiveLogsTerminal />
    </div>
  );
}