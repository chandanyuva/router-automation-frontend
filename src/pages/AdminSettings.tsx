import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUsers, useRegisterUser, useUpdateUserRole, useDeleteUser } from '../hooks/useUsers';
import { useAuth } from '../hooks/useAuth';

export default function AdminSettings() {
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  
  const { data: users, isLoading } = useUsers();
  const registerMutation = useRegisterUser();
  const updateRoleMutation = useUpdateUserRole();
  const deleteMutation = useDeleteUser();

  // Registration Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'admin' | 'user'>('user');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await registerMutation.mutateAsync({ email, password, role });
      setEmail('');
      setPassword('');
      alert('User created successfully');
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to create user');
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      await deleteMutation.mutateAsync(id);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8 bg-white p-4 rounded shadow">
        <h1 className="text-2xl font-bold">Admin Settings</h1>
        <button 
          onClick={() => navigate('/')} 
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          Back to Inventory
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Registration Form */}
        <div className="bg-white p-6 rounded shadow col-span-1 h-fit">
          <h2 className="text-xl font-bold mb-4">Register New User</h2>
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input 
                type="email" 
                value={email} 
                onChange={e => setEmail(e.target.value)} 
                className="w-full p-2 border rounded" 
                required 
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <input 
                type="password" 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                className="w-full p-2 border rounded" 
                required 
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Role</label>
              <select 
                value={role} 
                onChange={e => setRole(e.target.value as any)} 
                className="w-full p-2 border rounded"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <button 
              type="submit" 
              disabled={registerMutation.isPending}
              className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 disabled:opacity-50"
            >
              {registerMutation.isPending ? 'Creating...' : 'Create User'}
            </button>
          </form>
        </div>

        {/* User List Table */}
        <div className="bg-white p-6 rounded shadow col-span-2">
          <h2 className="text-xl font-bold mb-4">Manage Users</h2>
          {isLoading ? (
            <p>Loading users...</p>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="p-3">ID</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users?.map(u => (
                  <tr key={u.id} className="border-b">
                    <td className="p-3">{u.id}</td>
                    <td className="p-3">{u.email}</td>
                    <td className="p-3">
                      <select 
                        value={u.role}
                        disabled={u.id === currentUser?.id} // Don't let admin change their own role here
                        onChange={(e) => updateRoleMutation.mutate({ id: u.id, role: e.target.value as any })}
                        className="p-1 border rounded"
                      >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td className="p-3">
                      <button 
                        disabled={u.id === currentUser?.id} // Don't let admin delete themselves
                        onClick={() => handleDelete(u.id)}
                        className="text-red-500 hover:text-red-700 disabled:opacity-50"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}