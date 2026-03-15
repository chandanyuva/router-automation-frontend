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

  // 1. Global Keyboard Shortcut (Ctrl + \)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Listen for Ctrl + \
      if (e.ctrlKey && e.key === '\\') {
        e.preventDefault(); 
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
      // If the terminal was just opened, we want to scroll instantly ('auto' behavior)
      // If a new log just arrived while it was already open, we want 'smooth' behavior.
      
      // We can use a simple trick: if we delay it by 1ms, it allows the DOM to render 
      // the new logs first before scrolling.
      setTimeout(() => {
        bottomRef.current?.scrollIntoView({ 
          behavior: 'auto' // Change this from 'smooth' to 'auto' for instant snapping
        });
      }, 0);
    }
  }, [logs, isOpen]);

  // Render nothing if closed, BUT we can render a small toggle button
  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 left-4 bg-gray-800 text-green-400 p-3 rounded-full shadow-lg hover:bg-gray-700 opacity-50 hover:opacity-100 transition-opacity z-50 font-mono text-sm border border-gray-600"
        title="Open Terminal (Ctrl + \)"
      >
        &gt;_
      </button>
    );
  }

  return (
    // Changed classes here: inset-4 (full screen with 1rem gap on all sides)
     <div className="fixed inset-4 bg-black/80 backdrop-blur-sm rounded-lg shadow-2xl border border-gray-700 flex flex-col z-50 overflow-hidden text-sm">
      
      {/* Terminal Header */}
      <div className="flex justify-between items-center bg-gray-800 px-4 py-2 border-b border-gray-700">
        <div className="flex items-center space-x-2">
          <span className="text-gray-400 font-mono text-xs">root@router-automation:~</span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-gray-500 text-xs">Ctrl + \ to toggle</span>
          <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white px-2 py-1 rounded hover:bg-gray-700">✕</button>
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
                ${log.type === 'error' ? 'text-red-400 font-bold' : ''}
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