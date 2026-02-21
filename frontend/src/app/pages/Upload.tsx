import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { Upload as UploadIcon, Image, Tag, ArrowRight, CheckCircle2 } from 'lucide-react';
import api from '../api/axios';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';

interface UploadForm {
  title: string;
  description: string;
  category: string;
  type: string;
  size: string;
  condition: string;
  tags: string;
  image_url: string;
}

const CATEGORIES = ['Tops', 'Bottoms', 'Dresses', 'Outerwear', 'Accessories'];
const TYPES = ['Men', 'Women', 'Kids', 'Unisex'];
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const CONDITIONS = ['New', 'Like New', 'Good', 'Fair'];

export default function Upload() {
  const navigate = useNavigate();
  const { refreshUser } = useAuth();
  const [form, setForm] = useState<UploadForm>({
    title: '',
    description: '',
    category: '',
    type: '',
    size: '',
    condition: '',
    tags: '',
    image_url: '',
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<UploadForm>>({});

  const set = (key: keyof UploadForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [key]: e.target.value });

  const validate = () => {
    const errs: Partial<UploadForm> = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    if (!form.category) errs.category = 'Category is required';
    if (!form.type) errs.type = 'Type is required';
    if (!form.size) errs.size = 'Size is required';
    if (!form.condition) errs.condition = 'Condition is required';
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      toast.error('Please fill in all required fields');
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      const payload = {
        ...form,
        tags: form.tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      };
      await api.post('/items/items/', payload);
      await refreshUser(); // Refresh user to get updated points
      toast.success('Item listed successfully! 🎉', {
        description: 'You earned 50 points! Your item is now visible to the community.',
      });
      navigate('/dashboard');
    } catch (err: any) {
      const msg = err.response?.data?.detail ?? 'Failed to upload item. Please try again.';
      toast.error('Upload failed', { description: msg });
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field: keyof UploadForm) =>
    `w-full px-4 py-2.5 rounded-xl border text-sm bg-stone-50 focus:bg-white outline-none transition-all ${
      errors[field]
        ? 'border-red-300 focus:border-red-400'
        : 'border-stone-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100'
    }`;

  const SelectButtons = ({
    options,
    value,
    field,
    onChange,
  }: {
    options: string[];
    value: string;
    field: keyof UploadForm;
    onChange: (v: string) => void;
  }) => (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => {
            onChange(opt);
            setErrors({ ...errors, [field]: undefined });
          }}
          className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-150 ${
            value === opt
              ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm'
              : 'bg-white text-stone-600 border-stone-200 hover:border-emerald-300 hover:text-emerald-600'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="mb-8">
          <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center mb-4 shadow-sm">
            <UploadIcon className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-stone-900 mb-1" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
            List an Item
          </h1>
          <p className="text-stone-500 text-sm">
            Share your unused clothes and earn points towards your next find.
          </p>
        </div>

        {/* Points info */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
          <div>
            <p className="text-amber-800 text-sm font-semibold">Earn points for listing</p>
            <p className="text-amber-600 text-xs mt-0.5">
              Every item you list earns you 50 points that you can spend on other items.
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic info */}
          <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 space-y-5">
            <h2 className="text-stone-800" style={{ fontWeight: 600 }}>
              Basic Information
            </h2>

            <div>
              <label className="block text-stone-700 text-sm mb-1.5">
                Title <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Blue Floral Summer Dress"
                value={form.title}
                onChange={set('title')}
                className={inputClass('title')}
              />
              {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
            </div>

            <div>
              <label className="block text-stone-700 text-sm mb-1.5">Description</label>
              <textarea
                placeholder="Describe the item — fabric, style, why you're listing it..."
                value={form.description}
                onChange={set('description')}
                rows={3}
                className={`${inputClass('description')} resize-none`}
              />
            </div>

            <div>
              <label className="block text-stone-700 text-sm mb-1.5">
                <span className="flex items-center gap-1.5">
                  <Image className="w-4 h-4" />
                  Image URL
                </span>
              </label>
              <input
                type="url"
                placeholder="https://..."
                value={form.image_url}
                onChange={set('image_url')}
                className={inputClass('image_url')}
              />
              {form.image_url && (
                <div className="mt-2 w-20 h-20 rounded-xl overflow-hidden border border-stone-200">
                  <img
                    src={form.image_url}
                    alt="Preview"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 space-y-5">
            <h2 className="text-stone-800" style={{ fontWeight: 600 }}>
              Item Details
            </h2>

            {/* Category */}
            <div>
              <label className="block text-stone-700 text-sm mb-2">
                Category <span className="text-red-400">*</span>
              </label>
              <SelectButtons
                options={CATEGORIES}
                value={form.category}
                field="category"
                onChange={(v) => setForm({ ...form, category: v })}
              />
              {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
            </div>

            {/* Type */}
            <div>
              <label className="block text-stone-700 text-sm mb-2">
                Type <span className="text-red-400">*</span>
              </label>
              <SelectButtons
                options={TYPES}
                value={form.type}
                field="type"
                onChange={(v) => setForm({ ...form, type: v })}
              />
              {errors.type && <p className="text-red-500 text-xs mt-1">{errors.type}</p>}
            </div>

            {/* Size */}
            <div>
              <label className="block text-stone-700 text-sm mb-2">
                Size <span className="text-red-400">*</span>
              </label>
              <SelectButtons
                options={SIZES}
                value={form.size}
                field="size"
                onChange={(v) => setForm({ ...form, size: v })}
              />
              {errors.size && <p className="text-red-500 text-xs mt-1">{errors.size}</p>}
            </div>

            {/* Condition */}
            <div>
              <label className="block text-stone-700 text-sm mb-2">
                Condition <span className="text-red-400">*</span>
              </label>
              <SelectButtons
                options={CONDITIONS}
                value={form.condition}
                field="condition"
                onChange={(v) => setForm({ ...form, condition: v })}
              />
              {errors.condition && (
                <p className="text-red-500 text-xs mt-1">{errors.condition}</p>
              )}
            </div>

            {/* Tags */}
            <div>
              <label className="block text-stone-700 text-sm mb-1.5">
                <span className="flex items-center gap-1.5">
                  <Tag className="w-4 h-4" />
                  Tags
                  <span className="text-stone-400 font-normal">(comma-separated)</span>
                </span>
              </label>
              <input
                type="text"
                placeholder="e.g. casual, summer, floral"
                value={form.tags}
                onChange={set('tags')}
                className={inputClass('tags')}
              />
              {form.tags && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {form.tags
                    .split(',')
                    .map((t) => t.trim())
                    .filter(Boolean)
                    .map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-emerald-50 text-emerald-600 px-2.5 py-1 rounded-full border border-emerald-100"
                      >
                        #{tag}
                      </span>
                    ))}
                </div>
              )}
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-300 text-white py-4 rounded-xl font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-emerald-100 text-base"
          >
            {loading ? (
              <>
                <LoadingSpinner size="sm" />
                Uploading...
              </>
            ) : (
              <>
                <UploadIcon className="w-5 h-5" />
                List Item & Earn Points
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
