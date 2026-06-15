import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import logo from '../assets/favicon.png'

const navItems = [
  { ar: 'الرئيسية', en: 'Home', href: '/' },
  { ar: 'المنتجات', en: 'Products', href: '/products' },
  { ar: 'تصميم منتج', en: 'Customize', href: '/customizer' },
  { ar: 'عن الشركة', en: 'About', href: '/about' },
  { ar: 'تواصل', en: 'Contact', href: '/contact' },
]

function Navbar({ lang, onToggleLang, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4">
        <div className="lux-card rounded-[2rem] px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-4 min-w-0">
            <img src={logo} alt="Instapharm logo" className="h-14 sm:h-16 w-auto object-contain shrink-0" />
            <div className="hidden sm:block leading-tight">
              <div className="text-sm sm:text-base font-bold text-white">
                INSTA<span className="gold-text">PHARM</span>
              </div>
              <div className="text-[11px] sm:text-xs text-slate-300">
                {lang === 'ar' ? 'تصنيع وتطوير مستحضرات التجميل' : 'Cosmetic Manufacturing & Development'}
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="text-sm font-medium text-slate-200 hover:text-[#f3d58a] transition"
              >
                {lang === 'ar' ? item.ar : item.en}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={onToggleTheme}
              className="hidden sm:inline-flex items-center justify-center rounded-full border border-[#d4a13a]/35 px-4 py-2 text-sm font-semibold text-[#f3d58a] hover:bg-white/5 transition"
            >
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>

            <button
              onClick={onToggleLang}
              className="hidden sm:inline-flex items-center justify-center rounded-full border border-[#d4a13a]/35 px-4 py-2 text-sm font-semibold text-[#f3d58a] hover:bg-white/5 transition"
            >
              {lang === 'ar' ? 'EN' : 'AR'}
            </button>

            <Link
              to="/customizer"
              className="rounded-full bg-gradient-to-r from-[#f3d58a] via-[#d4a13a] to-[#8f6b20] px-6 sm:px-7 py-3 text-sm font-bold text-[#09111d] transition hover:scale-[1.03]"
            >
              {lang === 'ar' ? 'ابدأ الآن' : 'Start Now'}
            </Link>

            <button
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center rounded-full border border-[#d4a13a]/35 p-2 text-[#f3d58a]"
            >
              <span className="material-symbols-outlined text-[28px]">{open ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -12, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -12, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden mt-3 lux-card rounded-[2rem] px-4 py-4"
            >
              <div className="flex flex-col gap-3">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-100 hover:bg-white/5 hover:text-[#f3d58a] transition"
                  >
                    {lang === 'ar' ? item.ar : item.en}
                  </Link>
                ))}
                <button onClick={onToggleTheme} className="mt-2 inline-flex items-center justify-center rounded-full border border-[#d4a13a]/35 px-4 py-2 text-sm font-semibold text-[#f3d58a]">
                  {theme === 'dark' ? 'Light mode' : 'Dark mode'}
                </button>
                <button onClick={onToggleLang} className="inline-flex items-center justify-center rounded-full border border-[#d4a13a]/35 px-4 py-2 text-sm font-semibold text-[#f3d58a]">
                  {lang === 'ar' ? 'English' : 'العربية'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}

export default Navbar