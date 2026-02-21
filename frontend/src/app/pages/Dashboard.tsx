import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { Coins, Package, Upload, ArrowRight, TrendingUp, Sparkles, RefreshCw } from 'lucide-react';
import { ItemCard, Item } from '../components/ItemCard';
import { PageLoader } from '../components/LoadingSpinner';
import api from '../api/axios';
import { toast } from 'sonner';

const SEED_IMAGES = [
  'https://images.unsplash.com/photo-1767687700430-d1b2997ae598?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  'https://images.unsplash.com/photo-1638461070991-c4d664429cdd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  'https://images.unsplash.com/photo-1763987275895-72f645d0acbc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
];

export default function Dashboard() {
  const { user, refreshUser } = useAuth();
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        await refreshUser();
        // Try to fetch user's items — adapt endpoint if needed
        // For now we fetch all items and show a subset
        const res = await api.get('/items/items/');
        const allItems: Item[] = Array.isArray(res.data) ? res.data : [];
        // Filter to uploader's items if possible
        const mine = user ? allItems.filter((i) => i.uploader_id === user.id) : [];
        setItems(mine.slice(0, 6));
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

  const pointsGoal = 500;
  const pointsProgress = Math.min(((user?.points ?? 0) / pointsGoal) * 100, 100);

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Welcome header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span className="text-stone-500 text-sm">Welcome back</span>
            </div>
            <h1 className="text-stone-900" style={{ fontSize: '2rem', fontWeight: 700 }}>
              Hey, {user?.username}! 👋
            </h1>
            <p className="text-stone-500 mt-1 text-sm">
              Ready to give your clothes a second life today?
            </p>
          </div>
          <Link
            to="/upload"
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-semibold transition-all duration-200 hover:shadow-lg self-start sm:self-auto"
          >
            <Upload className="w-4 h-4" />
            List a New Item
          </Link>
        </div>

        {/* Stats cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {/* Points card */}
          <div className="bg-gradient-to-br from-amber-400 to-amber-500 rounded-2xl p-6 text-white shadow-lg shadow-amber-100 col-span-full sm:col-span-1">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <Coins className="w-5 h-5 text-white" />
              </div>
              <span className="text-amber-100 text-xs font-medium">Your Balance</span>
            </div>
            <div className="text-white mb-1" style={{ fontSize: '2.25rem', fontWeight: 800 }}>
              {user?.points ?? 0}
            </div>
            <div className="text-amber-100 text-sm mb-3">Points available</div>
            <div className="w-full bg-white/20 rounded-full h-1.5">
              <div
                className="bg-white rounded-full h-1.5 transition-all duration-500"
                style={{ width: `${pointsProgress}%` }}
              />
            </div>
            <div className="text-amber-100 text-xs mt-1">{user?.points ?? 0} / {pointsGoal} toward next reward</div>
          </div>

          {/* Items listed */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center">
                <Package className="w-5 h-5 text-emerald-600" />
              </div>
              <TrendingUp className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-stone-900 mb-1" style={{ fontSize: '2.25rem', fontWeight: 800 }}>
              {items.length}
            </div>
            <div className="text-stone-500 text-sm">Items listed</div>
            <div className="mt-3 text-xs text-emerald-600 font-medium">
              {items.length === 0 ? 'Start listing to earn points!' : `${items.filter((i) => i.available).length} available`}
            </div>
          </div>

          {/* Quick tip */}
          <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
            <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
              <RefreshCw className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="text-stone-800 text-sm font-semibold mb-1">Earn more points</div>
            <div className="text-stone-500 text-xs leading-relaxed">
              Each item you upload earns you points. More listings = more swapping power!
            </div>
            <Link
              to="/upload"
              className="inline-flex items-center gap-1 text-emerald-600 text-xs font-semibold mt-3 hover:text-emerald-700"
            >
              Upload now <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

        {/* My Items */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-stone-900" style={{ fontSize: '1.25rem', fontWeight: 600 }}>
              My Listed Items
            </h2>
            <Link
              to="/browse"
              className="text-emerald-600 hover:text-emerald-700 text-sm font-semibold flex items-center gap-1"
            >
              Browse all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {items.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {items.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-dashed border-stone-200 p-16 text-center">
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-emerald-300" />
              </div>
              <h3 className="text-stone-700 mb-2" style={{ fontWeight: 600 }}>
                No items listed yet
              </h3>
              <p className="text-stone-400 text-sm mb-6 max-w-xs mx-auto">
                Upload your first item and start earning points to swap for things you love.
              </p>
              <Link
                to="/upload"
                className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-semibold transition-all duration-200"
              >
                <Upload className="w-4 h-4" />
                Upload Your First Item
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
