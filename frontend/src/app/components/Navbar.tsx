import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { Leaf, Menu, X, Coins, ShirtIcon, Upload, LayoutDashboard, User, LogOut, LogIn, UserPlus, Shield } from 'lucide-react';

export function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileOpen(false);
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all duration-200 text-sm font-medium ${
      isActive
        ? 'text-emerald-600 bg-emerald-50'
        : 'text-stone-600 hover:text-emerald-600 hover:bg-emerald-50'
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-stone-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center group-hover:bg-emerald-600 transition-colors">
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold text-stone-900 tracking-tight">
              Re<span className="text-emerald-500">Wear</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <NavLink to="/browse" className={navLinkClass}>
              <ShirtIcon className="w-4 h-4" />
              Browse
            </NavLink>
            {user && (
              <>
                <NavLink to="/dashboard" className={navLinkClass}>
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </NavLink>
                <NavLink to="/upload" className={navLinkClass}>
                  <Upload className="w-4 h-4" />
                  Upload
                </NavLink>
                <NavLink to="/profile" className={navLinkClass}>
                  <User className="w-4 h-4" />
                  Profile
                </NavLink>
                {user.is_admin && (
                  <NavLink to="/admin" className={navLinkClass}>
                    <Shield className="w-4 h-4" />
                    Admin
                  </NavLink>
                )}
              </>
            )}
          </div>

          {/* Desktop Auth */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <div className="flex items-center gap-1.5 bg-amber-50 text-amber-700 px-3 py-1.5 rounded-full border border-amber-200">
                  <Coins className="w-4 h-4 text-amber-500" />
                  <span className="text-sm font-semibold">{user.points ?? 0} pts</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-stone-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-stone-700 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all duration-200"
                >
                  <LogIn className="w-4 h-4" />
                  Login
                </Link>
                <Link
                  to="/register"
                  className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-emerald-500 hover:bg-emerald-600 rounded-lg transition-all duration-200 shadow-sm"
                >
                  <UserPlus className="w-4 h-4" />
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg text-stone-600 hover:bg-stone-100 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-stone-200 bg-white px-4 py-3 space-y-1">
          <NavLink to="/browse" className={navLinkClass} onClick={() => setMobileOpen(false)}>
            <ShirtIcon className="w-4 h-4" />
            Browse
          </NavLink>
          {user ? (
            <>
              <NavLink to="/dashboard" className={navLinkClass} onClick={() => setMobileOpen(false)}>
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </NavLink>
              <NavLink to="/upload" className={navLinkClass} onClick={() => setMobileOpen(false)}>
                <Upload className="w-4 h-4" />
                Upload
              </NavLink>
              <NavLink to="/profile" className={navLinkClass} onClick={() => setMobileOpen(false)}>
                <User className="w-4 h-4" />
                Profile
              </NavLink>
              {user.is_admin && (
                <NavLink to="/admin" className={navLinkClass} onClick={() => setMobileOpen(false)}>
                  <Shield className="w-4 h-4" />
                  Admin
                </NavLink>
              )}
              <div className="flex items-center gap-2 px-3 py-2">
                <Coins className="w-4 h-4 text-amber-500" />
                <span className="text-sm font-semibold text-amber-700">{user.points ?? 0} points</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-1.5 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-all"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100 rounded-lg"
                onClick={() => setMobileOpen(false)}
              >
                <LogIn className="w-4 h-4" />
                Login
              </Link>
              <Link
                to="/register"
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-white bg-emerald-500 hover:bg-emerald-600 rounded-lg"
                onClick={() => setMobileOpen(false)}
              >
                <UserPlus className="w-4 h-4" />
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
