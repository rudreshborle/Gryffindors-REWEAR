import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import {
  Users,
  Package,
  TrendingUp,
  Shield,
  Trash2,
  Edit,
  CheckCircle,
  XCircle,
  Crown,
  Coins,
  RefreshCw,
  AlertTriangle,
} from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { PageLoader } from '../components/LoadingSpinner';

interface Stats {
  users: {
    total: number;
    admins: number;
    regular: number;
    total_points: number;
  };
  items: {
    total: number;
    available: number;
    unavailable: number;
  };
  top_users: Array<{
    id: number;
    username: string;
    email: string;
    points: number;
    is_admin: boolean;
  }>;
  recent_items: Array<{
    id: number;
    title: string;
    category: string;
    available: boolean;
    uploader_id: number;
  }>;
}

interface UserData {
  id: number;
  username: string;
  email: string;
  points: number;
  is_admin: boolean;
  items_count: number;
}

interface ItemData {
  id: number;
  title: string;
  description: string;
  category: string;
  type: string;
  size: string;
  condition: string;
  available: boolean;
  uploader_id: number;
  uploader_username: string;
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<Stats | null>(null);
  const [users, setUsers] = useState<UserData[]>([]);
  const [items, setItems] = useState<ItemData[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'items'>('overview');

  useEffect(() => {
    if (!user?.is_admin) {
      toast.error('Access denied', { description: 'Admin privileges required' });
      navigate('/dashboard');
      return;
    }
    fetchData();
  }, [user, navigate]);

  const fetchData = async () => {
    try {
      const [statsRes, usersRes, itemsRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/users?limit=100'),
        api.get('/admin/items?limit=100'),
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data.users);
      setItems(itemsRes.data.items);
    } catch (err: any) {
      toast.error('Failed to load admin data', {
        description: err.response?.data?.detail || 'Please try again',
      });
    } finally {
      setLoading(false);
    }
  };

  const toggleAdminStatus = async (userId: number) => {
    try {
      await api.put(`/admin/users/${userId}/admin`);
      toast.success('User status updated');
      fetchData();
    } catch (err: any) {
      toast.error('Failed to update user', {
        description: err.response?.data?.detail || 'Please try again',
      });
    }
  };

  const adjustPoints = async (userId: number, adjustment: number) => {
    try {
      await api.put(`/admin/users/${userId}/points?points=${adjustment}`);
      toast.success(`Points ${adjustment > 0 ? 'added' : 'removed'}`);
      fetchData();
    } catch (err: any) {
      toast.error('Failed to adjust points', {
        description: err.response?.data?.detail || 'Please try again',
      });
    }
  };

  const deleteUser = async (userId: number, username: string) => {
    if (!confirm(`Delete user "${username}"? This will also delete all their items.`)) return;
    
    try {
      await api.delete(`/admin/users/${userId}`);
      toast.success('User deleted successfully');
      fetchData();
    } catch (err: any) {
      toast.error('Failed to delete user', {
        description: err.response?.data?.detail || 'Please try again',
      });
    }
  };

  const deleteItem = async (itemId: number, title: string) => {
    if (!confirm(`Delete item "${title}"?`)) return;
    
    try {
      await api.delete(`/admin/items/${itemId}`);
      toast.success('Item deleted successfully');
      fetchData();
    } catch (err: any) {
      toast.error('Failed to delete item', {
        description: err.response?.data?.detail || 'Please try again',
      });
    }
  };

  const toggleItemAvailability = async (itemId: number) => {
    try {
      await api.put(`/admin/items/${itemId}/availability`);
      toast.success('Item availability updated');
      fetchData();
    } catch (err: any) {
      toast.error('Failed to update item', {
        description: err.response?.data?.detail || 'Please try again',
      });
    }
  };

  if (loading) return <PageLoader />;
  if (!stats) return null;

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-stone-900" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
                Admin Dashboard
              </h1>
              <p className="text-stone-500 text-sm">Manage users, items, and platform settings</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-stone-200">
          {[
            { id: 'overview', label: 'Overview', icon: TrendingUp },
            { id: 'users', label: 'Users', icon: Users },
            { id: 'items', label: 'Items', icon: Package },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 font-medium text-sm transition-all border-b-2 ${
                activeTab === id
                  ? 'border-purple-500 text-purple-600'
                  : 'border-transparent text-stone-500 hover:text-stone-700'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
                <div className="text-stone-900 mb-1" style={{ fontSize: '2rem', fontWeight: 800 }}>
                  {stats.users.total}
                </div>
                <div className="text-stone-500 text-sm">Total Users</div>
                <div className="text-xs text-stone-400 mt-2">
                  {stats.users.admins} admins, {stats.users.regular} regular
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center">
                    <Package className="w-5 h-5 text-emerald-600" />
                  </div>
                </div>
                <div className="text-stone-900 mb-1" style={{ fontSize: '2rem', fontWeight: 800 }}>
                  {stats.items.total}
                </div>
                <div className="text-stone-500 text-sm">Total Items</div>
                <div className="text-xs text-stone-400 mt-2">
                  {stats.items.available} available, {stats.items.unavailable} taken
                </div>
              </div>

              <div className="bg-gradient-to-br from-amber-400 to-amber-500 rounded-2xl p-6 text-white shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <Coins className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="text-white mb-1" style={{ fontSize: '2rem', fontWeight: 800 }}>
                  {stats.users.total_points}
                </div>
                <div className="text-amber-100 text-sm">Total Points in Economy</div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-purple-600" />
                  </div>
                </div>
                <div className="text-stone-900 mb-1" style={{ fontSize: '2rem', fontWeight: 800 }}>
                  {((stats.items.unavailable / stats.items.total) * 100).toFixed(0)}%
                </div>
                <div className="text-stone-500 text-sm">Items Exchanged</div>
              </div>
            </div>

            {/* Top Users */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
              <h2 className="text-stone-900 mb-4" style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                Top Users by Points
              </h2>
              <div className="space-y-3">
                {stats.top_users.map((u, idx) => (
                  <div
                    key={u.id}
                    className="flex items-center justify-between p-3 bg-stone-50 rounded-xl"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center text-amber-700 font-bold text-sm">
                        #{idx + 1}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-stone-800 font-semibold">{u.username}</span>
                          {u.is_admin && <Crown className="w-4 h-4 text-amber-500" />}
                        </div>
                        <span className="text-stone-400 text-xs">{u.email}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Coins className="w-4 h-4 text-amber-500" />
                      <span className="text-stone-900 font-bold">{u.points}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Items */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
              <h2 className="text-stone-900 mb-4" style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                Recent Items
              </h2>
              <div className="space-y-3">
                {stats.recent_items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 bg-stone-50 rounded-xl"
                  >
                    <div>
                      <div className="text-stone-800 font-semibold">{item.title}</div>
                      <div className="text-stone-400 text-xs">
                        {item.category} • User #{item.uploader_id}
                      </div>
                    </div>
                    {item.available ? (
                      <span className="flex items-center gap-1 text-emerald-600 text-xs font-medium">
                        <CheckCircle className="w-4 h-4" />
                        Available
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-stone-400 text-xs font-medium">
                        <XCircle className="w-4 h-4" />
                        Taken
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
            <div className="p-6 border-b border-stone-100 flex items-center justify-between">
              <h2 className="text-stone-900" style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                All Users ({users.length})
              </h2>
              <button
                onClick={fetchData}
                className="flex items-center gap-2 text-purple-600 hover:text-purple-700 text-sm font-medium"
              >
                <RefreshCw className="w-4 h-4" />
                Refresh
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-stone-50 border-b border-stone-100">
                  <tr>
                    <th className="text-left px-6 py-3 text-xs font-medium text-stone-500 uppercase">
                      User
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-medium text-stone-500 uppercase">
                      Email
                    </th>
                    <th className="text-center px-6 py-3 text-xs font-medium text-stone-500 uppercase">
                      Points
                    </th>
                    <th className="text-center px-6 py-3 text-xs font-medium text-stone-500 uppercase">
                      Items
                    </th>
                    <th className="text-center px-6 py-3 text-xs font-medium text-stone-500 uppercase">
                      Role
                    </th>
                    <th className="text-center px-6 py-3 text-xs font-medium text-stone-500 uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-stone-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-stone-800">{u.username}</span>
                          {u.is_admin && <Crown className="w-4 h-4 text-amber-500" />}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-stone-600 text-sm">{u.email}</td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center gap-1 text-amber-600 font-semibold">
                          <Coins className="w-4 h-4" />
                          {u.points}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center text-stone-600">{u.items_count}</td>
                      <td className="px-6 py-4 text-center">
                        {u.is_admin ? (
                          <span className="inline-flex items-center gap-1 bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-medium">
                            <Shield className="w-3 h-3" />
                            Admin
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 bg-stone-100 text-stone-600 px-2 py-1 rounded-full text-xs font-medium">
                            User
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => adjustPoints(u.id, 50)}
                            className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                            title="Add 50 points"
                          >
                            <Coins className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => toggleAdminStatus(u.id)}
                            className="p-1.5 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                            title={u.is_admin ? 'Remove admin' : 'Make admin'}
                            disabled={u.id === user?.id}
                          >
                            <Shield className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteUser(u.id, u.username)}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete user"
                            disabled={u.id === user?.id}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Items Tab */}
        {activeTab === 'items' && (
          <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
            <div className="p-6 border-b border-stone-100 flex items-center justify-between">
              <h2 className="text-stone-900" style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                All Items ({items.length})
              </h2>
              <button
                onClick={fetchData}
                className="flex items-center gap-2 text-purple-600 hover:text-purple-700 text-sm font-medium"
              >
                <RefreshCw className="w-4 h-4" />
                Refresh
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-stone-50 border-b border-stone-100">
                  <tr>
                    <th className="text-left px-6 py-3 text-xs font-medium text-stone-500 uppercase">
                      Item
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-medium text-stone-500 uppercase">
                      Category
                    </th>
                    <th className="text-center px-6 py-3 text-xs font-medium text-stone-500 uppercase">
                      Type
                    </th>
                    <th className="text-center px-6 py-3 text-xs font-medium text-stone-500 uppercase">
                      Size
                    </th>
                    <th className="text-center px-6 py-3 text-xs font-medium text-stone-500 uppercase">
                      Condition
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-medium text-stone-500 uppercase">
                      Owner
                    </th>
                    <th className="text-center px-6 py-3 text-xs font-medium text-stone-500 uppercase">
                      Status
                    </th>
                    <th className="text-center px-6 py-3 text-xs font-medium text-stone-500 uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {items.map((item) => (
                    <tr key={item.id} className="hover:bg-stone-50">
                      <td className="px-6 py-4">
                        <div className="font-semibold text-stone-800">{item.title}</div>
                        <div className="text-stone-400 text-xs truncate max-w-xs">
                          {item.description}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-stone-600 text-sm">{item.category}</td>
                      <td className="px-6 py-4 text-center text-stone-600 text-sm">{item.type}</td>
                      <td className="px-6 py-4 text-center text-stone-600 text-sm">{item.size}</td>
                      <td className="px-6 py-4 text-center text-stone-600 text-sm">
                        {item.condition}
                      </td>
                      <td className="px-6 py-4 text-stone-600 text-sm">
                        {item.uploader_username || `User #${item.uploader_id}`}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {item.available ? (
                          <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full text-xs font-medium">
                            <CheckCircle className="w-3 h-3" />
                            Available
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 bg-stone-100 text-stone-600 px-2 py-1 rounded-full text-xs font-medium">
                            <XCircle className="w-3 h-3" />
                            Taken
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => toggleItemAvailability(item.id)}
                            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Toggle availability"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteItem(item.id, item.title)}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
