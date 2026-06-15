import { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Products from './pages/Products'
import Customizer from './pages/Customizer'
import Contact from './pages/Contact'
import About from './pages/About'
import Admin from './pages/Admin'

function App() {
  const [lang, setLang] = useState('ar')
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    document.documentElement.classList.remove('dark', 'light')
    document.documentElement.classList.add(theme)
  }, [theme])

  return (
    <Router>
      <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen transition-colors duration-300">
        <Navbar
          lang={lang}
          onToggleLang={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        />

        <Routes>
          <Route path="/" element={<Home lang={lang} theme={theme} />} />
          <Route path="/products" element={<Products lang={lang} />} />
          <Route path="/customizer" element={<Customizer lang={lang} />} />
          <Route path="/contact" element={<Contact lang={lang} />} />
          <Route path="/about" element={<About lang={lang} />} />
          <Route path="/admin-portal-2026" element={<Admin lang={lang} />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App