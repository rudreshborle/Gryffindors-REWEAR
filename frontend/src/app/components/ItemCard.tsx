import React from 'react';
import { Link } from 'react-router';
import { Tag, Ruler, Star } from 'lucide-react';

export interface Item {
  id: number;
  title: string;
  description?: string;
  category: string;
  type: string;
  size: string;
  condition: string;
  tags?: string[];
  image_url?: string;
  available: boolean;
  uploader_id?: number;
}

interface ItemCardProps {
  item: Item;
}

const conditionColors: Record<string, string> = {
  New: 'bg-emerald-100 text-emerald-700',
  'Like New': 'bg-teal-100 text-teal-700',
  Good: 'bg-blue-100 text-blue-700',
  Fair: 'bg-amber-100 text-amber-700',
};

export function ItemCard({ item }: ItemCardProps) {
  const conditionClass = conditionColors[item.condition] ?? 'bg-stone-100 text-stone-600';

  return (
    <Link to={`/item/${item.id}`} className="block group">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100 hover:shadow-lg hover:scale-[1.02] transition-all duration-200">
        {/* Image */}
        <div className="relative aspect-[4/5] bg-stone-100 overflow-hidden">
          {item.image_url ? (
            <img
              src={item.image_url}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg className="w-16 h-16 text-stone-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}

          {/* Availability badge */}
          <div className="absolute top-3 right-3">
            {item.available ? (
              <span className="flex items-center gap-1 bg-emerald-500 text-white text-xs font-semibold px-2 py-1 rounded-full shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                Available
              </span>
            ) : (
              <span className="bg-stone-400 text-white text-xs font-semibold px-2 py-1 rounded-full shadow-sm">
                Taken
              </span>
            )}
          </div>

          {/* Category pill */}
          <div className="absolute top-3 left-3">
            <span className="bg-white/90 backdrop-blur-sm text-stone-700 text-xs font-medium px-2 py-1 rounded-full shadow-sm">
              {item.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-stone-900 truncate mb-2" style={{ fontWeight: 600, fontSize: '0.95rem' }}>
            {item.title}
          </h3>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-stone-500">
              <Ruler className="w-3.5 h-3.5" />
              <span className="text-xs">{item.size}</span>
            </div>
            <div className="flex items-center gap-1.5 text-stone-500">
              <Tag className="w-3.5 h-3.5" />
              <span className="text-xs">{item.type}</span>
            </div>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${conditionClass}`}>
              {item.condition}
            </span>
          </div>

          {item.tags && item.tags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {item.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="text-xs text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
