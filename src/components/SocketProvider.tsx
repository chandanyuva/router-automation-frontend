import { useEffect, useState, useMemo, type ReactNode } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuth } from '../hooks/useAuth';
import { SocketContext } from '../context/SocketContext';

export const SocketProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [isConnected, setIsConnected] = useState(false);

  // 1. Initialize the socket instance ONLY if a user exists.
  // useMemo ensures we don't create a new instance on every render.
  const socket = useMemo<Socket | null>(() => {
    if (!user) return null;
    
    return io('http://localhost:3000', {
      withCredentials: true,
      autoConnect: false, // Don't connect immediately, let useEffect handle it
    });
  }, [user]);

  useEffect(() => {
    // 2. If there is no socket, exit early
    if (!socket) return;

    // 3. Define event listeners
    const onConnect = () => setIsConnected(true);
    const onDisconnect = () => setIsConnected(false);

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);

    // 4. Actually open the connection
    socket.connect();

    // 5. Cleanup when component unmounts OR user changes
    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.disconnect();
    };
  }, [socket]); // This effect only re-runs if the socket instance itself changes

  return (
    <SocketContext.Provider value={{ socket, isConnected }}>
      {children}
    </SocketContext.Provider>
  );
};