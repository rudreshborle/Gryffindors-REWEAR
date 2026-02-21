import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { Coins, Package, Mail, User, ShieldCheck, Upload, ArrowRight, TrendingUp } from 'lucide-react';
import { ItemCard, Item } from '../components/ItemCard';
import { PageLoader } from '../components/LoadingSpinner';
import api from '../api/axios';
import { toast } from 'sonner';

export default function Profile() {
  const { user, refreshUser } = useAuth();
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        await refreshUser();
        const res = await api.get('/items/items/');
        const all: Item[] = Array.isArray(res.data) ? res.data : [];
        const mine = user ? all.filter((i) => i.uploader_id === user.id) : [];
        setItems(mine);
      } catch {
        setItems([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) return <PageLoader />;
  if (!user) return null;

  const initials = user.username.slice(0, 2).toUpperCase();
  const availableItems = items.filter((i) => i.available);

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Profile card */}
        <div className="bg-white rounded-3xl shadow-sm border border-stone-100 overflow-hidden mb-8">
          {/* Banner */}
          <div className="h-28 bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500" />

          <div className="px-6 pb-6">
            {/* Avatar */}
            <div className="-mt-12 mb-4 flex items-end justify-between">
              <div className="w-20 h-20 bg-emerald-100 border-4 border-white rounded-2xl flex items-center justify-center shadow-md">
                <span className="text-emerald-700 font-bold" style={{ fontSize: '1.5rem' }}>
                  {initials}
                </span>
              </div>
              {user.is_admin && (
                <span className="flex items-center gap-1.5 bg-stone-100 text-stone-600 px-3 py-1.5 rounded-full text-xs font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Admin
                </span>
              )}
            </div>

            {/* Info */}
            <h1 className="text-stone-900 mb-1" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
              {user.username}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-stone-500 text-sm">
              <span className="flex items-center gap-1.5">
                <Mail className="w-4 h-4" />
                {user.email}
              </span>
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4" />
                Member
              </span>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {/* Points */}
          <div className="bg-gradient-to-br from-amber-400 to-amber-500 text-white rounded-2xl p-5 shadow-md shadow-amber-100">
            <div className="flex items-center gap-2 mb-2">
              <Coins className="w-5 h-5 text-amber-100" />
              <span className="text-amber-100 text-xs font-medium">Points Balance</span>
            </div>
            <div className="text-white" style={{ fontSize: '2rem', fontWeight: 800 }}>
              {user.points ?? 0}
            </div>
            <div className="text-amber-100 text-xs mt-0.5">Available to spend</div>
          </div>

          {/* Items */}
          <div className="bg-white rounded-2xl p-5 border border-stone-100 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Package className="w-5 h-5 text-emerald-500" />
              <span className="text-stone-400 text-xs font-medium">Items Listed</span>
            </div>
            <div className="text-stone-900" style={{ fontSize: '2rem', fontWeight: 800 }}>
              {items.length}
            </div>
            <div className="text-stone-400 text-xs mt-0.5">{availableItems.length} available</div>
          </div>

          {/* Swap rate */}
          <div className="bg-white rounded-2xl p-5 border border-stone-100 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-blue-500" />
              <span className="text-stone-400 text-xs font-medium">Taken Items</span>
            </div>
            <div className="text-stone-900" style={{ fontSize: '2rem', fontWeight: 800 }}>
              {items.filter((i) => !i.available).length}
            </div>
            <div className="text-stone-400 text-xs mt-0.5">Successfully swapped</div>
          </div>
        </div>

        {/* Listed items */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-stone-900" style={{ fontSize: '1.25rem', fontWeight: 600 }}>
              My Listed Items
            </h2>
            <Link
              to="/upload"
              className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all"
            >
              <Upload className="w-4 h-4" />
              Add New
            </Link>
          </div>

          {items.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {items.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-dashed border-stone-200 p-14 text-center">
              <div className="w-14 h-14 bg-stone-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Upload className="w-7 h-7 text-stone-300" />
              </div>
              <h3 className="text-stone-700 mb-2" style={{ fontWeight: 600 }}>
                No items listed yet
              </h3>
              <p className="text-stone-400 text-sm mb-5 max-w-xs mx-auto">
                Start sharing your unused clothes and earn points with every listing.
              </p>
              <Link
                to="/upload"
                className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-semibold transition-all text-sm"
              >
                <Upload className="w-4 h-4" />
                List Your First Item
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
