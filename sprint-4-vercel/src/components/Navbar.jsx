import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ArrowLeftRight,
  Compass,
  LayoutDashboard,
  LogOut,
  Menu,
  Sparkles,
  UserCircle,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AvatarCharacter from './AvatarCharacter';
import NeoButton from './ui/NeoButton';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  const navLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-extrabold transition-all border-2 ${
      isActive
        ? 'bg-neo-yellow text-neo-ink border-neo-ink shadow-neo-sm'
        : 'border-transparent text-slate-700 hover:text-neo-ink hover:bg-amber-50 hover:border-neo-ink/30'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-neo-bg/95 backdrop-blur-md border-b-2 border-neo-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          to={isAuthenticated ? '/dashboard' : '/'}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-10 h-10 rounded-xl bg-neo-primary text-white border-2 border-neo-ink shadow-neo-sm flex items-center justify-center group-hover:-translate-y-0.5 transition-transform">
            <ArrowLeftRight className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <span className="text-lg font-extrabold tracking-tight text-neo-ink">
              Skill<span className="text-neo-primary">Swap</span>
            </span>
            <span className="hidden sm:block text-[11px] font-bold text-slate-600">
              Campus Peer Barter
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1.5">
          {isAuthenticated ? (
            <>
              <NavLink to="/dashboard" className={navLinkClass}>
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </NavLink>
              <NavLink to="/explore" className={navLinkClass}>
                <Compass className="w-4 h-4" />
                Eksplorasi Partner
              </NavLink>
              <NavLink to="/swaps" className={navLinkClass}>
                <ArrowLeftRight className="w-4 h-4" />
                Permintaan &amp; Sesi
              </NavLink>
              <NavLink to="/profile" className={navLinkClass}>
                <UserCircle className="w-4 h-4" />
                Profil &amp; Skill
              </NavLink>
            </>
          ) : (
            <>
              <NavLink to="/" className={navLinkClass}>
                <Sparkles className="w-4 h-4" />
                Beranda
              </NavLink>
              <NavLink to="/explore" className={navLinkClass}>
                <Compass className="w-4 h-4" />
                Eksplorasi Partner
              </NavLink>
            </>
          )}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated && user ? (
            <div className="flex items-center gap-2.5">
              <Link
                to="/profile"
                className="flex items-center gap-2.5 pl-1.5 pr-3.5 py-1 rounded-full border-2 border-neo-ink bg-white shadow-neo-sm hover:bg-amber-50 transition-colors"
              >
                <AvatarCharacter config={user.avatar_config} size="sm" />
                <div className="text-left leading-tight">
                  <p className="text-xs font-extrabold text-neo-ink max-w-[120px] truncate">
                    {user.name}
                  </p>
                  <p className="text-[10px] font-bold text-slate-600 max-w-[120px] truncate">
                    {user.university}
                  </p>
                </div>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                title="Keluar"
                className="p-2.5 rounded-xl border-2 border-neo-ink bg-white text-neo-ink hover:bg-neo-coral shadow-neo-sm transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2.5">
              <Link to="/auth?mode=login">
                <NeoButton variant="secondary" size="sm">
                  Masuk
                </NeoButton>
              </Link>
              <Link to="/auth?mode=register">
                <NeoButton variant="primary" size="sm">
                  Daftar Gratis
                </NeoButton>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-xl border-2 border-neo-ink bg-white text-neo-ink shadow-neo-sm"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t-2 border-neo-ink bg-neo-bg px-4 py-3 space-y-2">
          {isAuthenticated ? (
            <>
              {user && (
                <Link
                  to="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 p-2.5 rounded-2xl bg-white border-2 border-neo-ink shadow-neo-sm mb-2"
                >
                  <AvatarCharacter config={user.avatar_config} size="sm" />
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-neo-ink truncate">{user.name}</p>
                    <p className="text-xs font-semibold text-slate-600 truncate">{user.university}</p>
                  </div>
                </Link>
              )}
              <NavLink
                to="/dashboard"
                onClick={() => setMobileOpen(false)}
                className={navLinkClass}
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </NavLink>
              <NavLink
                to="/explore"
                onClick={() => setMobileOpen(false)}
                className={navLinkClass}
              >
                <Compass className="w-4 h-4" />
                Eksplorasi Partner
              </NavLink>
              <NavLink
                to="/swaps"
                onClick={() => setMobileOpen(false)}
                className={navLinkClass}
              >
                <ArrowLeftRight className="w-4 h-4" />
                Permintaan &amp; Sesi
              </NavLink>
              <NavLink
                to="/profile"
                onClick={() => setMobileOpen(false)}
                className={navLinkClass}
              >
                <UserCircle className="w-4 h-4" />
                Profil &amp; Skill
              </NavLink>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl border-2 border-neo-ink bg-neo-coral text-sm font-extrabold text-neo-ink"
              >
                <LogOut className="w-4 h-4" />
                Keluar
              </button>
            </>
          ) : (
            <>
              <NavLink to="/" onClick={() => setMobileOpen(false)} className={navLinkClass}>
                Beranda
              </NavLink>
              <NavLink
                to="/explore"
                onClick={() => setMobileOpen(false)}
                className={navLinkClass}
              >
                Eksplorasi Partner
              </NavLink>
              <div className="pt-2 flex gap-2">
                <Link
                  to="/auth?mode=login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center py-2 rounded-xl border-2 border-neo-ink bg-white text-sm font-extrabold text-neo-ink"
                >
                  Masuk
                </Link>
                <Link
                  to="/auth?mode=register"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center py-2 rounded-xl border-2 border-neo-ink bg-neo-primary text-white text-sm font-extrabold"
                >
                  Daftar
                </Link>
              </div>
            </>
          )}
        </div>
      )}
    </header>
  );
}
