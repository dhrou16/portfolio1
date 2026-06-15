import { motion } from 'framer-motion'

function About({ lang }) {
  return (
    <main className="pt-36 px-4 sm:px-6 lg:px-8 pb-16">
      <div className="mx-auto max-w-7xl grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-start">
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          className="lux-card rounded-[2rem] p-6 sm:p-8 lg:p-10"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold gold-text">
            {lang === 'ar' ? 'عن الشركة' : 'About the Company'}
          </h1>

          <p className="mt-5 text-lg sm:text-xl leading-relaxed text-slate-200">
            {lang === 'ar'
              ? 'هذه الصفحة ستتوسع لاحقًا فيها بيانات ومحتوى وإدارة اشتراكات.'
              : 'This page will expand later with data, content, and subscription management.'}
          </p>

          <div className="mt-8 grid gap-4 text-slate-300">
            <p>
              {lang === 'ar'
                ? 'تتخصص الشركة في تصنيع وتطوير مستحضرات التجميل، مع خدمات التصنيع التعاقدي والتوريد العام.'
                : 'The company specializes in the manufacturing and development of cosmetic products, and also provides contract manufacturing and general supply services.'}
            </p>

            <p>
              <span className="font-semibold text-white">{lang === 'ar' ? 'العنوان: ' : 'Address: '}</span>
              site plot 43 – Industrial Zone – Developers – Sadat City – Menoufia, Sadat City, Egypt
            </p>

            <p>
              <span className="font-semibold text-white">{lang === 'ar' ? 'الهاتف: ' : 'Phone: '}</span>
              011 57857451
            </p>

            <p>
              <span className="font-semibold text-white">{lang === 'ar' ? 'الهاتف الدولي: ' : 'International: '}</span>
              +20 11 57857451
            </p>

            <p>
              <span className="font-semibold text-white">{lang === 'ar' ? 'البريد: ' : 'Email: '}</span>
              <a className="text-[#f3d58a]" href="mailto:info@instapharm.net">info@instapharm.net</a>
            </p>
          </div>
        </motion.section>

        <motion.aside
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.08 }}
          className="lux-card rounded-[2rem] p-6 sm:p-8"
        >
          <h2 className="text-2xl font-bold text-white">
            {lang === 'ar' ? 'مجالات العمل' : 'Business Scope'}
          </h2>

          <div className="mt-6 grid gap-4">
            {[
              lang === 'ar' ? 'البحث والتطوير' : 'Research & Development',
              lang === 'ar' ? 'التصنيع التعاقدي' : 'Contract Manufacturing',
              lang === 'ar' ? 'تطوير التركيبات' : 'Formulation Development',
              lang === 'ar' ? 'التوريد العام' : 'General Supply',
            ].map((item) => (
              <div key={item} className="rounded-2xl bg-white/5 px-4 py-4 text-slate-200">
                {item}
              </div>
            ))}
          </div>
        </motion.aside>
      </div>
    </main>
  )
}

export default About