import { useState } from 'react'
import { motion } from 'framer-motion'

function Contact({ lang }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const oldData = JSON.parse(localStorage.getItem('clientRequests') || '[]')
    localStorage.setItem('clientRequests', JSON.stringify([...oldData, form]))
    setForm({ name: '', phone: '', email: '', message: '' })
    alert(lang === 'ar' ? 'تم إرسال الطلب' : 'Request sent')
  }

  return (
    <main className="pt-36 px-4 sm:px-6 lg:px-8 pb-16">
      <div className="mx-auto max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="lux-card rounded-[2rem] p-6 sm:p-8 lg:p-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold gold-text">
            {lang === 'ar' ? 'تواصل معنا' : 'Contact Us'}
          </h1>

          <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
            {lang === 'ar'
              ? 'ابعت لنا بياناتك وطلبك، ونحفظه مباشرة.'
              : 'Send your details and request, and we save it right away.'}
          </p>

          <div className="mt-6 grid gap-2 text-slate-200">
            <div>{lang === 'ar' ? 'العنوان: ' : 'Address: '}site plot 43 – Industrial Zone – Developers – Sadat City – Menoufia, Sadat City, Egypt</div>
            <div>{lang === 'ar' ? 'الهاتف: ' : 'Phone: '}011 57857451</div>
            <div>{lang === 'ar' ? 'الهاتف الدولي: ' : 'International: '}+20 11 57857451</div>
            <div>{lang === 'ar' ? 'البريد: ' : 'Email: '}<a className="text-[#f3d58a]" href="mailto:info@instapharm.net">info@instapharm.net</a></div>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
            <input className="rounded-2xl px-4 py-3 text-black outline-none" name="name" value={form.name} onChange={handleChange} placeholder={lang === 'ar' ? 'الاسم' : 'Name'} />
            <input className="rounded-2xl px-4 py-3 text-black outline-none" name="phone" value={form.phone} onChange={handleChange} placeholder={lang === 'ar' ? 'الهاتف' : 'Phone'} />
            <input className="rounded-2xl px-4 py-3 text-black outline-none" name="email" value={form.email} onChange={handleChange} placeholder={lang === 'ar' ? 'البريد' : 'Email'} />
            <textarea className="rounded-2xl px-4 py-3 text-black outline-none min-h-32" name="message" value={form.message} onChange={handleChange} placeholder={lang === 'ar' ? 'اكتب طلبك' : 'Write your request'} />
            <button className="rounded-full bg-gradient-to-r from-[#f3d58a] via-[#d4a13a] to-[#8f6b20] px-6 py-3 font-bold text-[#09111d]">
              {lang === 'ar' ? 'إرسال' : 'Send'}
            </button>
          </form>
        </motion.div>
      </div>
    </main>
  )
}

export default Contact