import { useState, useEffect, useRef } from 'react';
import { useSocket } from '../hooks/useSocket';

interface Log {
  id: number;
  timestamp: string;
  type: 'info' | 'warn' | 'error';
  message: string;
}

export default function LiveLogsTerminal() {
  const { socket } = useSocket();
  const [isOpen, setIsOpen] = useState(false);
  const [logs, setLogs] = useState<Log[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);

  // 1. Global Keyboard Shortcut (Ctrl+T)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key.toLowerCase() === 't') {
        e.preventDefault(); // Prevent opening a new browser tab
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // 2. Listen for Socket Events
  useEffect(() => {
    if (!socket) return;

    const handleNewLog = (log: Log) => {
      setLogs((prev) => [...prev, log].slice(-100)); // Keep only last 100 logs
    };

    socket.on('live-log', handleNewLog);
    return () => { socket.off('live-log', handleNewLog); };
  }, [socket]);

  // 3. Auto-scroll to bottom
  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, isOpen]);

  // Render nothing if closed, BUT we can render a small toggle button
  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 left-4 bg-gray-800 text-green-400 p-3 rounded-full shadow-lg hover:bg-gray-700 opacity-50 hover:opacity-100 transition-opacity z-50 font-mono text-sm border border-gray-600"
        title="Open Terminal (Ctrl+T)"
      >
        &gt;_
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 left-4 w-[600px] h-[400px] bg-gray-900/90 backdrop-blur-md rounded-lg shadow-2xl border border-gray-700 flex flex-col z-50 overflow-hidden text-sm">
      
      {/* Terminal Header */}
      <div className="flex justify-between items-center bg-gray-800 px-4 py-2 border-b border-gray-700 cursor-move">
        <div className="flex items-center space-x-2">
          <span className="text-gray-400 font-mono text-xs">root@router-automation:~</span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-gray-500 text-xs">Ctrl+T to toggle</span>
          <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">✕</button>
        </div>
      </div>

      {/* Log Window */}
      <div className="flex-1 p-4 overflow-y-auto font-mono text-gray-300 space-y-1">
        {logs.length === 0 ? (
          <div className="text-gray-600 italic">Waiting for hardware events...</div>
        ) : (
          logs.map((log) => (
            <div key={log.id} className="leading-tight">
              <span className="text-gray-500 mr-2">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
              <span className={`
                ${log.type === 'error' ? 'text-red-400' : ''}
                ${log.type === 'warn' ? 'text-yellow-400' : ''}
                ${log.type === 'info' ? 'text-green-400' : ''}
              `}>
                {log.message}
              </span>
            </div>
          ))
        )}
        {/* Invisible div to scroll to */}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}