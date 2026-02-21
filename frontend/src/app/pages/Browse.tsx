import React, { useState, useEffect, useMemo } from 'react';
import { Search, SlidersHorizontal, X, ShirtIcon } from 'lucide-react';
import { ItemCard, Item } from '../components/ItemCard';
import { PageLoader } from '../components/LoadingSpinner';
import api from '../api/axios';

// Fallback seed items (shown when backend has no data)
const SEED_ITEMS: Item[] = [
  {
    id: 101,
    title: 'Floral Summer Dress',
    description: 'Beautiful floral pattern dress, perfect for summer outings.',
    category: 'Dresses',
    type: 'Women',
    size: 'M',
    condition: 'Like New',
    tags: ['floral', 'summer', 'casual'],
    image_url: 'https://images.unsplash.com/photo-1763987275895-72f645d0acbc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    available: true,
    uploader_id: 0,
  },
  {
    id: 102,
    title: 'Classic Denim Jacket',
    description: 'Timeless denim jacket in excellent condition. Great layering piece.',
    category: 'Outerwear',
    type: 'Men',
    size: 'L',
    condition: 'Good',
    tags: ['denim', 'casual', 'vintage'],
    image_url: 'https://images.unsplash.com/photo-1638461070991-c4d664429cdd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    available: true,
    uploader_id: 0,
  },
  {
    id: 103,
    title: 'Linen Casual Blouse',
    description: 'Lightweight linen blouse, breathable and stylish for any occasion.',
    category: 'Tops',
    type: 'Women',
    size: 'S',
    condition: 'New',
    tags: ['linen', 'summer', 'breathable'],
    image_url: 'https://images.unsplash.com/photo-1767687700430-d1b2997ae598?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    available: true,
    uploader_id: 0,
  },
  {
    id: 104,
    title: 'Kids Colorful Hoodie',
    description: 'Fun and colorful hoodie for kids, barely worn and in great shape.',
    category: 'Tops',
    type: 'Kids',
    size: 'S',
    condition: 'Like New',
    tags: ['kids', 'colorful', 'cozy'],
    image_url: 'https://images.unsplash.com/photo-1557503800-1bdcd9acdc67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    available: true,
    uploader_id: 0,
  },
  {
    id: 105,
    title: 'Leather Shoulder Bag',
    description: 'Genuine leather bag in cognac brown, spacious and well-maintained.',
    category: 'Accessories',
    type: 'Women',
    size: 'XL',
    condition: 'Good',
    tags: ['leather', 'bag', 'accessories'],
    image_url: 'https://images.unsplash.com/photo-1575201046471-082b5c1a1e79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    available: true,
    uploader_id: 0,
  },
  {
    id: 106,
    title: 'Wool Winter Coat',
    description: 'Warm and stylish wool coat. Perfect for chilly days. Mid-length.',
    category: 'Outerwear',
    type: 'Women',
    size: 'M',
    condition: 'Good',
    tags: ['winter', 'wool', 'coat'],
    image_url: 'https://images.unsplash.com/photo-1764012495592-4a2e38acb12d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    available: true,
    uploader_id: 0,
  },
  {
    id: 107,
    title: 'Sustainable Linen Set',
    description: 'Eco-friendly linen co-ord set, neutral tones. Worn twice.',
    category: 'Tops',
    type: 'Unisex',
    size: 'M',
    condition: 'Like New',
    tags: ['sustainable', 'linen', 'minimal'],
    image_url: 'https://images.unsplash.com/photo-1709710279941-fa6c9b4b60f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    available: false,
    uploader_id: 0,
  },
  {
    id: 108,
    title: 'Boho Maxi Skirt',
    description: 'Flowy bohemian maxi skirt with earth tones and embroidery detail.',
    category: 'Bottoms',
    type: 'Women',
    size: 'S',
    condition: 'Fair',
    tags: ['boho', 'maxi', 'earthy'],
    image_url: 'https://images.unsplash.com/photo-1620777888789-0ee95b57a277?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    available: true,
    uploader_id: 0,
  },
];

const CATEGORIES = ['All', 'Tops', 'Bottoms', 'Dresses', 'Outerwear', 'Accessories'];
const SIZES = ['All', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];
const CONDITIONS = ['All', 'New', 'Like New', 'Good', 'Fair'];
const TYPES = ['All', 'Men', 'Women', 'Kids', 'Unisex'];

export default function Browse() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [size, setSize] = useState('All');
  const [condition, setCondition] = useState('All');
  const [type, setType] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await api.get('/items/items/');
        const data: Item[] = Array.isArray(res.data) ? res.data : [];
        setItems(data.length > 0 ? data : SEED_ITEMS);
      } catch {
        setItems(SEED_ITEMS);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchSearch =
        !search ||
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.description?.toLowerCase().includes(search.toLowerCase()) ||
        item.tags?.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      const matchCategory = category === 'All' || item.category === category;
      const matchSize = size === 'All' || item.size === size;
      const matchCondition = condition === 'All' || item.condition === condition;
      const matchType = type === 'All' || item.type === type;
      return matchSearch && matchCategory && matchSize && matchCondition && matchType;
    });
  }, [items, search, category, size, condition, type]);

  const hasFilters = category !== 'All' || size !== 'All' || condition !== 'All' || type !== 'All' || search;

  const clearFilters = () => {
    setSearch('');
    setCategory('All');
    setSize('All');
    setCondition('All');
    setType('All');
  };

  if (loading) return <PageLoader />;

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-stone-900 mb-1" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
            Browse Clothing
          </h1>
          <p className="text-stone-500 text-sm">
            {items.length} items available · Find your next favourite piece
          </p>
        </div>

        {/* Search + Filter bar */}
        <div className="flex gap-3 mb-5">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              placeholder="Search by title, tag, description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 bg-white text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-all"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border font-medium text-sm transition-all ${
              showFilters || (hasFilters && !search)
                ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline">Filters</span>
            {hasFilters && (
              <span className="w-5 h-5 bg-emerald-500 text-white text-xs rounded-full flex items-center justify-center">
                {[category !== 'All', size !== 'All', condition !== 'All', type !== 'All'].filter(Boolean).length}
              </span>
            )}
          </button>
        </div>

        {/* Filters panel */}
        {showFilters && (
          <div className="bg-white rounded-2xl border border-stone-200 p-5 mb-6 shadow-sm">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Category */}
              <div>
                <label className="block text-stone-600 text-xs font-medium mb-2">Category</label>
                <div className="flex flex-wrap gap-1.5">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c}
                      onClick={() => setCategory(c)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                        category === c
                          ? 'bg-emerald-500 text-white'
                          : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Type */}
              <div>
                <label className="block text-stone-600 text-xs font-medium mb-2">Type</label>
                <div className="flex flex-wrap gap-1.5">
                  {TYPES.map((t) => (
                    <button
                      key={t}
                      onClick={() => setType(t)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                        type === t
                          ? 'bg-emerald-500 text-white'
                          : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div>
                <label className="block text-stone-600 text-xs font-medium mb-2">Size</label>
                <div className="flex flex-wrap gap-1.5">
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                        size === s
                          ? 'bg-emerald-500 text-white'
                          : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Condition */}
              <div>
                <label className="block text-stone-600 text-xs font-medium mb-2">Condition</label>
                <div className="flex flex-wrap gap-1.5">
                  {CONDITIONS.map((c) => (
                    <button
                      key={c}
                      onClick={() => setCondition(c)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                        condition === c
                          ? 'bg-emerald-500 text-white'
                          : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {hasFilters && (
              <button
                onClick={clearFilters}
                className="mt-4 flex items-center gap-1.5 text-xs text-red-500 hover:text-red-600 font-medium"
              >
                <X className="w-3.5 h-3.5" />
                Clear all filters
              </button>
            )}
          </div>
        )}

        {/* Results count */}
        {hasFilters && (
          <div className="flex items-center justify-between mb-4">
            <p className="text-stone-500 text-sm">
              <span className="font-semibold text-stone-700">{filtered.length}</span> results found
            </p>
            <button onClick={clearFilters} className="text-emerald-600 text-xs hover:text-emerald-700 font-medium">
              Clear filters
            </button>
          </div>
        )}

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShirtIcon className="w-10 h-10 text-stone-300" />
            </div>
            {items.length === 0 ? (
              <>
                <h3 className="text-stone-700 mb-2" style={{ fontWeight: 600 }}>
                  No items listed yet
                </h3>
                <p className="text-stone-400 text-sm max-w-xs mx-auto">
                  Be the first to upload! List your unused clothes and start earning points.
                </p>
              </>
            ) : (
              <>
                <h3 className="text-stone-700 mb-2" style={{ fontWeight: 600 }}>
                  No items match your filters
                </h3>
                <p className="text-stone-400 text-sm mb-4">Try adjusting or clearing your filters.</p>
                <button
                  onClick={clearFilters}
                  className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm"
                >
                  Clear all filters
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
