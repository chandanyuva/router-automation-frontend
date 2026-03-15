import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from './components/AuthProvider'
import { SocketProvider } from './components/SocketProvider';
import './index.css'
import App from './App.tsx'

// 1. Create a new QueryClient instance
const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* 2. Wrap the entire app with QueryClientProvider to enable React Query */}
    <QueryClientProvider client={queryClient}>
      {/* 3. Wrap with AuthProvider so login state is available everywhere */}
      <AuthProvider>
        <SocketProvider>
          <App />
        </SocketProvider>
      </AuthProvider>
    </QueryClientProvider>
  </StrictMode>,
)