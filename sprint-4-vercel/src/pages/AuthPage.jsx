import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeftRight, GraduationCap, Lock, Mail, RotateCcw, Sparkles, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { resetDemoData } from '../services/api';
import NeoCard from '../components/ui/NeoCard';
import NeoButton from '../components/ui/NeoButton';
import NeoBadge from '../components/ui/NeoBadge';

const DEMO_ACCOUNTS = [
  { name: 'Alya Putri (UI)', email: 'alya@ui.ac.id', password: 'password123' },
  { name: 'Bima Pratama (ITB)', email: 'bima@itb.ac.id', password: 'password123' },
  { name: 'Citra Dewi (UGM)', email: 'citra@ugm.ac.id', password: 'password123' },
];

const inputClass =
  'w-full px-3.5 py-2.5 rounded-xl border-2 border-neo-ink bg-white text-sm font-medium text-neo-ink placeholder:text-slate-400 focus:outline-none focus:bg-amber-50/40 focus:shadow-neo-sm transition-all';

export default function AuthPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') === 'register' ? 'register' : 'login';
  const [mode, setMode] = useState(initialMode);

  const { login, register, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    university: '',
    major: '',
    semester: 4,
    bio: '',
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    const paramMode = searchParams.get('mode');
    if (paramMode === 'register' || paramMode === 'login') {
      setMode(paramMode);
    }
  }, [searchParams]);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setSearchParams({ mode: nextMode });
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (mode === 'login') {
        await login({ email: form.email, password: form.password });
        showToast('Berhasil masuk! Selamat belajar dan bertukar skill.', 'success');
      } else {
        await register(form);
        showToast('Akun berhasil dibuat! Yuk lengkapi keahlianmu.', 'success');
      }
      navigate('/dashboard');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemoFill = async (acc) => {
    setMode('login');
    setForm((prev) => ({ ...prev, email: acc.email, password: acc.password }));
    setSubmitting(true);
    try {
      await login({ email: acc.email, password: acc.password });
      showToast(`Masuk sebagai ${acc.name}`, 'success');
      navigate('/dashboard');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetDemo = () => {
    resetDemoData();
    showToast('Data demo localStorage berhasil direset ke kondisi awal!', 'info');
  };

  const isLogin = mode === 'login';

  return (
    <div className="min-h-[calc(100vh-4rem)] pt-10 pb-14 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Panel Kiri: Maskot Almamater Biru */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          className={`lg:col-span-5 relative overflow-hidden rounded-3xl border-2 border-neo-ink shadow-neo p-6 sm:p-8 flex flex-col justify-between transition-colors duration-300 ${
            isLogin ? 'bg-[#FEF3C7]' : 'bg-[#D1FAE5]'
          }`}
        >
          {/* Dekorasi geometris ringan (disembunyikan di layar kecil) */}
          <div className="hidden sm:block pointer-events-none">
            <div className="w-16 h-16 rounded-2xl bg-neo-primary/20 border-2 border-neo-ink rotate-12 absolute -top-4 -right-4" />
            <div className="w-10 h-10 rounded-full bg-neo-coral/40 border-2 border-neo-ink absolute bottom-24 left-6" />
            <div className="w-8 h-8 rounded-lg bg-neo-sky/50 border-2 border-neo-ink -rotate-12 absolute top-28 right-6" />
          </div>

          <div className="relative z-10 space-y-2">
            <NeoBadge color={isLogin ? 'primary' : 'mint'}>
              <Sparkles className="w-3 h-3" />
              {isLogin ? 'Selamat Datang Kembali!' : 'Gabung Komunitas Kampus'}
            </NeoBadge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neo-ink leading-tight">
              {isLogin
                ? 'Siap Lanjut Barter Skill?'
                : 'Mulai Tukar Ilmu Tanpa Biaya!'}
            </h2>
          </div>

          {/* Mascot + Speech Bubble */}
          <div className="relative z-10 my-5 lg:my-6 flex flex-col items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, scale: 0.85, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.88, y: -10 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className="flex flex-col items-center"
              >
                {/* Balon kata */}
                <div className="relative mb-3 bg-white border-2 border-neo-ink rounded-2xl px-4 py-2.5 shadow-neo-sm max-w-xs text-center">
                  <p className="text-xs sm:text-sm font-extrabold text-neo-ink">
                    {isLogin
                      ? 'Yuk masuk dulu, partner belajarmu sudah menunggu!'
                      : 'Halo mahasiswa baru! Ayo bikin akun & buka avatar chibimu!'}
                  </p>
                  <div className="w-3 h-3 bg-white border-r-2 border-b-2 border-neo-ink rotate-45 mx-auto -mb-4 mt-1" />
                </div>

                <img
                  src={isLogin ? '/images/mascot-crossed.png' : '/images/mascot-welcome.png'}
                  alt={isLogin ? 'Maskot SkillSwap Siap Masuk' : 'Maskot SkillSwap Menyambut'}
                  className="w-40 sm:w-52 lg:w-64 h-auto object-contain drop-shadow-[4px_4px_0px_#0F172A]"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative z-10 hidden sm:flex items-center justify-between text-xs font-bold text-neo-ink bg-white/80 border-2 border-neo-ink rounded-xl px-3.5 py-2.5">
            <span>100% Gratis Antarmahasiswa</span>
            <span className="px-2 py-0.5 rounded-full bg-neo-yellow border border-neo-ink">
              Rp 0
            </span>
          </div>
        </motion.div>

        {/* Panel Kanan: Form Card & Demo Login */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="lg:col-span-7 flex flex-col justify-center space-y-5"
        >
          <NeoCard color="white" hoverable={false} className="p-6 sm:p-8">
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-neo-primary text-white border-2 border-neo-ink shadow-neo-sm flex items-center justify-center shrink-0">
                <ArrowLeftRight className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-neo-ink">
                  {isLogin ? 'Masuk ke SkillSwap' : 'Daftar Akun Mahasiswa'}
                </h1>
                <p className="text-xs text-slate-600 mt-0.5">
                  {isLogin
                    ? 'Lanjutkan barter keahlian dengan partner kampusmu'
                    : 'Isi biodata kampusmu untuk mulai mencari partner'}
                </p>
              </div>
            </div>

            {/* Tabs */}
            <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-neo-bg border-2 border-neo-ink mb-6">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className={`py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
                  isLogin
                    ? 'bg-neo-yellow text-neo-ink border-2 border-neo-ink shadow-neo-sm'
                    : 'text-slate-600 hover:text-neo-ink'
                }`}
              >
                Masuk
              </button>
              <button
                type="button"
                onClick={() => switchMode('register')}
                className={`py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
                  !isLogin
                    ? 'bg-neo-mint text-neo-ink border-2 border-neo-ink shadow-neo-sm'
                    : 'text-slate-600 hover:text-neo-ink'
                }`}
              >
                Daftar Baru
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <>
                  <div>
                    <label className="block text-xs font-extrabold text-neo-ink mb-1">
                      Nama Lengkap
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-neo-ink absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Contoh: Alya Putri"
                        className={`${inputClass} pl-10`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-extrabold text-neo-ink mb-1">
                        Universitas
                      </label>
                      <div className="relative">
                        <GraduationCap className="w-4 h-4 text-neo-ink absolute left-3.5 top-3.5" />
                        <input
                          type="text"
                          required
                          value={form.university}
                          onChange={(e) => handleChange('university', e.target.value)}
                          placeholder="Universitas Indonesia"
                          className={`${inputClass} pl-10`}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-neo-ink mb-1">
                        Jurusan
                      </label>
                      <input
                        type="text"
                        required
                        value={form.major}
                        onChange={(e) => handleChange('major', e.target.value)}
                        placeholder="Ilmu Komputer"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-extrabold text-neo-ink mb-1">
                        Semester
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={14}
                        value={form.semester}
                        onChange={(e) => handleChange('semester', e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-extrabold text-neo-ink mb-1">
                        Bio Singkat (Opsional)
                      </label>
                      <input
                        type="text"
                        value={form.bio}
                        onChange={(e) => handleChange('bio', e.target.value)}
                        placeholder="Minat belajar & kolaborasi..."
                        className={inputClass}
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-extrabold text-neo-ink mb-1">
                  Email Mahasiswa
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-neo-ink absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="nama@kampus.ac.id"
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-neo-ink mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-neo-ink absolute left-3.5 top-3.5" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={form.password}
                    onChange={(e) => handleChange('password', e.target.value)}
                    placeholder="Minimal 6 karakter"
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>

              <NeoButton
                type="submit"
                variant={isLogin ? 'primary' : 'mint'}
                size="md"
                disabled={submitting}
                className="w-full"
              >
                {submitting
                  ? 'Memproses...'
                  : isLogin
                  ? 'Masuk ke Akun'
                  : 'Buat Akun Sekarang'}
              </NeoButton>
            </form>
          </NeoCard>

          {/* Demo Quick Login */}
          <NeoCard color="cream" hoverable={false} className="p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <p className="text-xs font-extrabold text-neo-ink flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-neo-primary" />
                Login Cepat Akun Dummy (Seed Data)
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleResetDemo}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white hover:bg-neo-coral border-2 border-neo-ink text-[11px] font-extrabold text-neo-ink shadow-neo-sm transition-colors"
                  title="Kembalikan data demo localStorage ke kondisi awal"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset Data Demo
                </button>
                <NeoBadge color="sky">1-Klik Demo</NeoBadge>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  disabled={submitting}
                  onClick={() => handleDemoFill(acc)}
                  className="text-left px-3 py-2.5 rounded-xl bg-white hover:bg-neo-yellow border-2 border-neo-ink shadow-neo-sm active:translate-x-[1px] active:translate-y-[1px] transition-all disabled:opacity-50"
                >
                  <p className="text-xs font-extrabold text-neo-ink truncate">{acc.name}</p>
                  <p className="text-[11px] font-medium text-slate-600 truncate">{acc.email}</p>
                </button>
              ))}
            </div>
          </NeoCard>
        </motion.div>
      </div>
    </div>
  );
}
