import React from 'react';
import { Link } from 'react-router';
import { Leaf, ArrowRight, Repeat2, Coins, Sprout, Star, CheckCircle2, Upload, Search, RefreshCw } from 'lucide-react';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1620777888789-0ee95b57a277?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbW9kZWwlMjBjbG90aGluZyUyMHN0b3JlfGVufDF8fHx8MTc3MTU5MDUzMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral';

const SAMPLE_ITEMS = [
  {
    id: 1,
    title: 'Floral Summer Dress',
    size: 'M',
    condition: 'Like New',
    image: 'https://images.unsplash.com/photo-1763987275895-72f645d0acbc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  },
  {
    id: 2,
    title: 'Classic Denim Jacket',
    size: 'L',
    condition: 'Good',
    image: 'https://images.unsplash.com/photo-1638461070991-c4d664429cdd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  },
  {
    id: 3,
    title: 'Linen Casual Top',
    size: 'S',
    condition: 'New',
    image: 'https://images.unsplash.com/photo-1767687700430-d1b2997ae598?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  },
];

const STATS = [
  { value: '12,000+', label: 'Items Swapped' },
  { value: '4,500+', label: 'Active Members' },
  { value: '28 tons', label: 'CO₂ Saved' },
  { value: '98%', label: 'Happy Swappers' },
];

const FEATURES = [
  {
    icon: Sprout,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    title: 'Sustainable Fashion',
    description: 'Every swap keeps clothing out of landfills and reduces textile waste. Fashion with a conscience.',
  },
  {
    icon: Repeat2,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    title: 'Direct Swaps',
    description: 'Find someone whose style matches yours and trade item-for-item. Simple, fair, and fast.',
  },
  {
    icon: Coins,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    title: 'Points System',
    description: 'Earn points by listing your clothes. Spend them on items you love — no swap partner needed.',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    icon: Upload,
    title: 'List Your Items',
    description: 'Photograph your unused clothes and upload them in minutes. Earn points just for listing.',
  },
  {
    step: '02',
    icon: Search,
    title: 'Browse & Choose',
    description: 'Discover thousands of pre-loved pieces. Filter by size, category, and condition.',
  },
  {
    step: '03',
    icon: RefreshCw,
    title: 'Swap or Redeem',
    description: 'Request a direct swap or use your points. Your new wardrobe is waiting.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Maya Chen',
    avatar: 'MC',
    role: 'Member since 2023',
    quote: "I've refreshed my entire wardrobe without spending a penny. ReWear is seriously life-changing!",
    stars: 5,
  },
  {
    name: 'Theo Adeyemi',
    avatar: 'TA',
    role: 'Member since 2022',
    quote: 'The points system is brilliant. I listed 5 old shirts and used the points to get a beautiful coat.',
    stars: 5,
  },
  {
    name: 'Sofia Patel',
    avatar: 'SP',
    role: 'Member since 2024',
    quote: "Love that I'm reducing waste AND finding unique pieces I couldn't find in regular stores.",
    stars: 5,
  },
];

export default function Landing() {
  return (
    <div className="bg-[#FAFAF9]">
      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-[#FAFAF9] to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-full text-sm font-medium">
                <Leaf className="w-4 h-4" />
                Sustainable Fashion Exchange
              </div>
              <h1 className="text-stone-900 leading-[1.15]" style={{ fontSize: '3.5rem', fontWeight: 800 }}>
                Give clothes{' '}
                <span className="text-emerald-500">a second life.</span>
                <br />
                Swap, earn, rewear.
              </h1>
              <p className="text-stone-500 leading-relaxed max-w-lg" style={{ fontSize: '1.125rem' }}>
                Join thousands of conscious fashion lovers exchanging pre-loved clothing. Trade
                directly or earn points — your wardrobe, your way.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/register"
                  className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-emerald-200 hover:scale-[1.02]"
                >
                  Start Swapping
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/browse"
                  className="flex items-center gap-2 bg-white hover:bg-stone-50 text-stone-700 border border-stone-200 px-6 py-3 rounded-xl font-semibold transition-all duration-200 hover:shadow-md"
                >
                  Browse Items
                </Link>
              </div>
              <div className="flex items-center gap-6 pt-2">
                {[
                  { value: '4,500+', label: 'Members' },
                  { value: '12K+', label: 'Swaps' },
                  { value: '100%', label: 'Free' },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="text-stone-900" style={{ fontWeight: 700, fontSize: '1.25rem' }}>
                      {s.value}
                    </div>
                    <div className="text-stone-400 text-xs">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero image grid */}
            <div className="relative hidden lg:block">
              <div className="relative h-[540px]">
                <div className="absolute top-0 right-0 w-72 h-96 rounded-3xl overflow-hidden shadow-2xl">
                  <img src={HERO_IMAGE} alt="Fashion" className="w-full h-full object-cover" />
                </div>
                <div className="absolute bottom-8 left-0 w-56 h-72 rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                  <img src={SAMPLE_ITEMS[0].image} alt="Item" className="w-full h-full object-cover" />
                </div>
                <div className="absolute top-32 left-16 w-44 h-44 rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                  <img src={SAMPLE_ITEMS[1].image} alt="Item" className="w-full h-full object-cover" />
                </div>
                {/* Floating badge */}
                <div className="absolute bottom-40 right-8 bg-white rounded-xl shadow-lg p-3 border border-stone-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center">
                      <Coins className="w-4 h-4 text-amber-600" />
                    </div>
                    <div>
                      <div className="text-xs text-stone-400">Points earned</div>
                      <div className="text-sm font-bold text-stone-800">+250 pts</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative blobs */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-100 rounded-full opacity-40 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-amber-100 rounded-full opacity-40 blur-3xl pointer-events-none" />
      </section>

      {/* ─── STATS ─── */}
      <section className="bg-emerald-500 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="text-white" style={{ fontSize: '2rem', fontWeight: 800 }}>
                  {stat.value}
                </div>
                <div className="text-emerald-100 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-stone-900" style={{ fontSize: '1.75rem', fontWeight: 600 }}>
              Why choose ReWear?
            </h2>
            <p className="text-stone-500 mt-3 max-w-xl mx-auto leading-relaxed">
              We make circular fashion effortless. List, swap, and discover — all in one place.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-2xl p-8 shadow-sm border border-stone-100 hover:shadow-lg hover:scale-[1.02] transition-all duration-200"
              >
                <div className={`w-12 h-12 ${f.bg} rounded-xl flex items-center justify-center mb-5`}>
                  <f.icon className={`w-6 h-6 ${f.color}`} />
                </div>
                <h3 className="text-stone-900 mb-3" style={{ fontWeight: 600 }}>
                  {f.title}
                </h3>
                <p className="text-stone-500 leading-relaxed text-sm">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-stone-900" style={{ fontSize: '1.75rem', fontWeight: 600 }}>
              How it works
            </h2>
            <p className="text-stone-500 mt-3 leading-relaxed">
              Three simple steps to refresh your wardrobe sustainably.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting line (desktop) */}
            <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-0.5 bg-emerald-200" />
            {HOW_IT_WORKS.map((step, i) => (
              <div key={step.step} className="relative text-center">
                <div className="relative inline-flex mb-6">
                  <div className="w-20 h-20 bg-white rounded-2xl shadow-md flex items-center justify-center border border-stone-100">
                    <step.icon className="w-8 h-8 text-emerald-500" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-7 h-7 bg-emerald-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-stone-900 mb-2" style={{ fontWeight: 600 }}>
                  {step.title}
                </h3>
                <p className="text-stone-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3.5 rounded-xl font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-emerald-200"
            >
              Join ReWear — It's Free
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── SAMPLE ITEMS ─── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-stone-900" style={{ fontSize: '1.75rem', fontWeight: 600 }}>
                Featured pieces
              </h2>
              <p className="text-stone-500 mt-2 text-sm">A taste of what's waiting for you</p>
            </div>
            <Link
              to="/browse"
              className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm flex items-center gap-1 transition-colors"
            >
              View all
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {SAMPLE_ITEMS.map((item) => (
              <Link to="/browse" key={item.id} className="block group">
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100 hover:shadow-lg hover:scale-[1.02] transition-all duration-200">
                  <div className="aspect-[4/5] overflow-hidden bg-stone-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-stone-900 text-sm font-semibold truncate">{item.title}</h3>
                      <span className="text-xs bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full ml-2 shrink-0">
                        {item.condition}
                      </span>
                    </div>
                    <p className="text-stone-400 text-xs mt-1">Size {item.size}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-stone-900" style={{ fontSize: '1.75rem', fontWeight: 600 }}>
              Loved by our community
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100 hover:shadow-md transition-shadow">
                <div className="flex mb-3">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-stone-600 text-sm leading-relaxed mb-5 italic">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-stone-800 text-sm font-semibold">{t.name}</div>
                    <div className="text-stone-400 text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-20 bg-gradient-to-br from-emerald-500 to-emerald-600 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-400 rounded-full opacity-20 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-60 h-60 bg-emerald-700 rounded-full opacity-20 blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 text-white px-3 py-1.5 rounded-full text-sm font-medium mb-6">
            <Leaf className="w-4 h-4" />
            Join the movement
          </div>
          <h2 className="text-white mb-4" style={{ fontSize: '2.25rem', fontWeight: 700 }}>
            Ready to rewear?
          </h2>
          <p className="text-emerald-100 leading-relaxed mb-8 max-w-lg mx-auto">
            Create your free account today and start exchanging clothes with a community that
            cares about the planet.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/register"
              className="flex items-center gap-2 bg-white text-emerald-600 hover:bg-emerald-50 px-8 py-3.5 rounded-xl font-semibold transition-all duration-200 hover:shadow-lg"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/browse"
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white border border-emerald-400 px-8 py-3.5 rounded-xl font-semibold transition-all duration-200"
            >
              Browse Items
            </Link>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="bg-stone-900 text-stone-400 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-emerald-500 rounded-lg flex items-center justify-center">
                <Leaf className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-white font-bold">Re<span className="text-emerald-400">Wear</span></span>
            </div>
            <p className="text-sm">© 2026 ReWear. Made with 💚 for the planet.</p>
            <div className="flex gap-6 text-sm">
              <Link to="/browse" className="hover:text-white transition-colors">Browse</Link>
              <Link to="/register" className="hover:text-white transition-colors">Join</Link>
              <Link to="/login" className="hover:text-white transition-colors">Login</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
