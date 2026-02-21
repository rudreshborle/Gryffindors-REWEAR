import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { toast } from 'sonner';
import {
  ArrowLeft,
  Ruler,
  Tag,
  Repeat2,
  Coins,
  User,
  CheckCircle,
  XCircle,
  Loader2,
  ShirtIcon,
} from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { Item } from '../components/ItemCard';
import { PageLoader } from '../components/LoadingSpinner';

export default function ItemDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, token, refreshUser } = useAuth();
  const [item, setItem] = useState<Item | null>(null);
  const [loading, setLoading] = useState(true);
  const [swapLoading, setSwapLoading] = useState<'swap' | 'redeem' | null>(null);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const res = await api.get(`/items/items/${id}`);
        setItem(res.data);
      } catch {
        toast.error('Item not found');
        navigate('/browse');
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchItem();
  }, [id, navigate]);

  const handleAction = async (actionType: 'swap' | 'redeem') => {
    if (!token) {
      toast.info('Please log in first', { description: 'You need an account to swap or redeem items.' });
      navigate('/login');
      return;
    }
    if (!user || !item) return;

    setSwapLoading(actionType);
    try {
      const response = await api.post(`/items/items/${id}/swap`, {
        user_id: user.id,
        item_id: item.id,
        type: actionType,
      });
      
      // Refresh user to get updated points
      await refreshUser();
      
      if (actionType === 'redeem') {
        const pointsSpent = response.data.points_spent || 50;
        const pointsRemaining = response.data.points_remaining || 0;
        toast.success('Item redeemed! 🎉', {
          description: `You spent ${pointsSpent} points. ${pointsRemaining} points remaining.`,
        });
      } else {
        toast.success('Swap requested!', {
          description: 'Your swap request has been sent to the owner.',
        });
      }
      
      // Refresh item availability
      const res = await api.get(`/items/items/${id}`);
      setItem(res.data);
    } catch (err: any) {
      const msg = err.response?.data?.detail ?? 'Action failed. Please try again.';
      toast.error('Action failed', { description: msg });
    } finally {
      setSwapLoading(null);
    }
  };

  if (loading) return <PageLoader />;
  if (!item) return null;

  const conditionColors: Record<string, string> = {
    New: 'bg-emerald-100 text-emerald-700',
    'Like New': 'bg-teal-100 text-teal-700',
    Good: 'bg-blue-100 text-blue-700',
    Fair: 'bg-amber-100 text-amber-700',
  };
  const conditionClass = conditionColors[item.condition] ?? 'bg-stone-100 text-stone-600';

  const isOwnItem = user && item.uploader_id === user.id;

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-stone-500 hover:text-stone-700 text-sm mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Browse
        </button>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-stone-100 shadow-lg">
              {item.image_url ? (
                <img
                  src={item.image_url}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <ShirtIcon className="w-24 h-24 text-stone-300" />
                </div>
              )}
            </div>
            {/* Availability overlay */}
            <div className="absolute top-4 right-4">
              {item.available ? (
                <span className="flex items-center gap-1.5 bg-emerald-500 text-white text-sm font-semibold px-3 py-1.5 rounded-full shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                  Available
                </span>
              ) : (
                <span className="flex items-center gap-1.5 bg-stone-500 text-white text-sm font-semibold px-3 py-1.5 rounded-full shadow-lg">
                  <XCircle className="w-4 h-4" />
                  Taken
                </span>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-emerald-50 text-emerald-700 text-xs font-medium px-2.5 py-1 rounded-full">
                  {item.category}
                </span>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${conditionClass}`}>
                  {item.condition}
                </span>
              </div>
              <h1 className="text-stone-900 mb-2" style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1.2 }}>
                {item.title}
              </h1>
              {item.description && (
                <p className="text-stone-500 leading-relaxed">{item.description}</p>
              )}
            </div>

            {/* Details grid */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Size', value: item.size, icon: Ruler },
                { label: 'Type', value: item.type, icon: Tag },
                { label: 'Condition', value: item.condition, icon: CheckCircle },
                { label: 'Category', value: item.category, icon: ShirtIcon },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="bg-[#F5F5F0] rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-3.5 h-3.5 text-stone-400" />
                    <span className="text-stone-400 text-xs">{label}</span>
                  </div>
                  <span className="text-stone-800 text-sm font-semibold">{value}</span>
                </div>
              ))}
            </div>

            {/* Tags */}
            {item.tags && item.tags.length > 0 && (
              <div>
                <p className="text-stone-400 text-xs mb-2">Tags</p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Uploader */}
            <div className="flex items-center gap-3 bg-[#F5F5F0] rounded-xl p-4">
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-stone-400 text-xs">Listed by</p>
                <p className="text-stone-800 text-sm font-semibold">User #{item.uploader_id}</p>
              </div>
            </div>

            {/* Actions */}
            {isOwnItem ? (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <p className="text-amber-700 text-sm font-medium">This is your listing.</p>
                <p className="text-amber-600 text-xs mt-1">You cannot swap or redeem your own item.</p>
              </div>
            ) : item.available ? (
              <div className="space-y-3">
                {/* Points info */}
                {user && (
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Coins className="w-4 h-4 text-amber-600" />
                      <span className="text-amber-700 text-sm font-medium">Your Points:</span>
                    </div>
                    <span className="text-amber-800 text-lg font-bold">{user.points}</span>
                  </div>
                )}
                
                <button
                  onClick={() => handleAction('swap')}
                  disabled={!!swapLoading}
                  className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-300 text-white py-3.5 rounded-xl font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-emerald-100"
                >
                  {swapLoading === 'swap' ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Repeat2 className="w-5 h-5" />
                  )}
                  {swapLoading === 'swap' ? 'Requesting swap...' : 'Request Swap'}
                </button>
                
                <button
                  onClick={() => handleAction('redeem')}
                  disabled={!!swapLoading || (user && user.points < 50)}
                  className="w-full flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-500 disabled:bg-amber-200 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-amber-100"
                >
                  {swapLoading === 'redeem' ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Coins className="w-5 h-5" />
                  )}
                  {swapLoading === 'redeem' ? 'Redeeming...' : 'Redeem with 50 Points'}
                </button>
                
                {user && user.points < 50 && (
                  <p className="text-red-500 text-xs text-center">
                    You need 50 points to redeem. Upload more items to earn points!
                  </p>
                )}
                
                <p className="text-stone-400 text-xs text-center">
                  {!token && (
                    <>
                      <Link to="/login" className="text-emerald-600 hover:underline">Sign in</Link> to swap or redeem
                    </>
                  )}
                </p>
              </div>
            ) : (
              <div className="bg-stone-100 rounded-xl p-4 text-center">
                <XCircle className="w-8 h-8 text-stone-400 mx-auto mb-2" />
                <p className="text-stone-600 text-sm font-semibold">This item is no longer available</p>
                <Link
                  to="/browse"
                  className="text-emerald-600 hover:text-emerald-700 text-sm mt-2 inline-block"
                >
                  Browse other items →
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
