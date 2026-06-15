import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

function Admin({ lang }) {
  const [requests, setRequests] = useState([])
  const [customRequests, setCustomRequests] = useState([])

  useEffect(() => {
    setRequests(JSON.parse(localStorage.getItem('clientRequests') || '[]'))
    setCustomRequests(JSON.parse(localStorage.getItem('customRequests') || '[]'))
  }, [])

  return (
    <main className="pt-36 px-4 sm:px-6 lg:px-8 pb-16">
      <div className="mx-auto max-w-7xl grid gap-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="lux-card rounded-[2rem] p-6 sm:p-8 lg:p-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold gold-text">
            {lang === 'ar' ? 'لوحة الإدارة' : 'Admin Panel'}
          </h1>
          <p className="mt-4 text-slate-300">
            {lang === 'ar'
              ? 'هنا هتشوف طلبات العملاء وطلبات الـ Customizer.'
              : 'Here you can view client requests and customizer requests.'}
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="lux-card rounded-[2rem] p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-white">
              {lang === 'ar' ? 'طلبات التواصل' : 'Contact Requests'}
            </h2>
            <div className="mt-5 grid gap-4">
              {requests.length === 0 ? (
                <div className="text-slate-400">{lang === 'ar' ? 'لا توجد طلبات بعد' : 'No requests yet'}</div>
              ) : requests.map((item, idx) => (
                <div key={idx} className="rounded-2xl bg-white/5 p-4 text-slate-300">
                  <div className="font-bold text-white">{item.name}</div>
                  <div>{item.phone}</div>
                  <div>{item.email}</div>
                  <div className="mt-2 text-sm">{item.message}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lux-card rounded-[2rem] p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-white">
              {lang === 'ar' ? 'طلبات التصميم' : 'Customizer Requests'}
            </h2>
            <div className="mt-5 grid gap-4">
              {customRequests.length === 0 ? (
                <div className="text-slate-400">{lang === 'ar' ? 'لا توجد طلبات بعد' : 'No requests yet'}</div>
              ) : customRequests.map((item, idx) => (
                <div key={idx} className="rounded-2xl bg-white/5 p-4 text-slate-300">
                  <div className="font-bold text-white">{item.productName || '-'}</div>
                  <div>{item.productType}</div>
                  <div>{item.bottleType}</div>
                  <div>{item.quantity}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Admin