import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, isLoading } = useAuth();

  // While we are checking if the user is logged in, show nothing (or a spinner)
  if (isLoading) return <div>Loading...</div>;

  // If not logged in, kick them to the Login page
  if (!user) return <Navigate to="/login" replace />;

  // Otherwise, show the child component (Dashboard)
  return children;
}