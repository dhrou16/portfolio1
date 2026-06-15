import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import logo from '../assets/favicon.png';
import serumImg from '../assets/b1.png';
import faceWashImg from '../assets/b2.png';
import hairImg from '../assets/b3.png';

const sectionVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut', staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: 'easeOut' } },
};

const products = [
  { key: 'serum', titleAr: 'السيروم', titleEn: 'Serums', descAr: 'تركيبات مخصصة للعلاج والتجميل للبشرة.', descEn: 'Custom formulations for therapeutic and cosmetic skin care.', img: serumImg },
  { key: 'facewash', titleAr: 'غسول الوجه', titleEn: 'Face Wash', descAr: 'تنظيف عميق يناسب كل أنواع البشرة.', descEn: 'Deep cleansing tailored for all skin types.', img: faceWashImg },
  { key: 'haircare', titleAr: 'العناية بالشعر', titleEn: 'Hair Care', descAr: 'تركيبات تغذي الشعر وتدعمه.', descEn: 'Formulas that nourish and support healthier hair.', img: hairImg },
];

const services = [
  { ar: 'البحث والتطوير', en: 'R&D', icon: 'science' },
  { ar: 'التراخيص الرسمية', en: 'Licensing', icon: 'verified' },
  { ar: 'التصنيع والتعبئة', en: 'Production', icon: 'precision_manufacturing' },
  { ar: 'التسليم النهائي', en: 'Delivery', icon: 'local_shipping' },
];

function Home({ lang }) {
  return (
    <main className="pt-36 sm:pt-40">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,161,58,0.16),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.03),transparent)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative">
          <div className="grid lg:grid-cols-2 gap-14 xl:gap-20 items-center">
            <motion.div variants={sectionVariants} initial="hidden" animate="visible" className="space-y-7">
              <motion.div variants={itemVariants} className="inline-flex items-center rounded-full border border-[#d4a13a]/35 bg-white/5 px-4 py-2 text-xs sm:text-sm text-[#f3d58a]">
                {lang === 'ar' ? 'تصنيع وتطوير مستحضرات التجميل' : 'Cosmetic Manufacturing & Development'}
              </motion.div>

              <motion.img variants={itemVariants} src={logo} alt="Instapharm logo" className="h-20 sm:h-28 w-auto object-contain" />

              <motion.h1 variants={itemVariants} className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.02] text-white">
                <span className="gold-text">INSTA</span>PHARM
              </motion.h1>

              <motion.p variants={itemVariants} className="text-xl sm:text-2xl text-slate-300 leading-relaxed max-w-2xl">
                {lang === 'ar'
                  ? 'تصنيع جميع أنواع السيروم، غسول الوجه، ومنتجات العناية بالشعر بخبرة بحث وتطوير وتراخيص رسمية.'
                  : 'Manufacturing all kinds of serums, face wash, and hair care products with R&D expertise and official licensing.'}
              </motion.p>

              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link to="/customizer" className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#f3d58a] via-[#d4a13a] to-[#8f6b20] px-10 py-4 text-base font-bold text-[#09111d] transition hover:scale-[1.03]">
                  {lang === 'ar' ? 'ابدأ تصميم منتجك' : 'Start Customizing'}
                </Link>
                <Link to="/products" className="inline-flex items-center justify-center rounded-full border border-[#d4a13a]/35 bg-white/5 px-10 py-4 text-base font-semibold text-slate-100 hover:bg-white/10 transition">
                  {lang === 'ar' ? 'استعرض المنتجات' : 'View Products'}
                </Link>
              </motion.div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.92, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1, ease: 'easeOut' }} className="relative">
              <div className="absolute -inset-10 bg-[#d4a13a]/12 blur-3xl rounded-full" />
              <div className="lux-card rounded-[2.5rem] p-6 sm:p-8 relative soft-glow">
                <img src={logo} alt="Instapharm logo" className="w-full max-h-[520px] object-contain rounded-[1.5rem] bg-white/95 p-10 sm:p-14" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <motion.h2 initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-10">
          {lang === 'ar' ? 'منتجاتنا الأساسية' : 'Our Core Products'}
        </motion.h2>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((item, idx) => (
            <motion.div key={item.key} custom={idx} variants={itemVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lux-card rounded-[2rem] p-6 sm:p-8 hover:-translate-y-2 transition duration-300 overflow-hidden">
              <div className="rounded-2xl bg-white/95 p-5 mb-6">
                <img src={item.img} alt={item.titleEn} className="h-56 w-full object-contain" />
              </div>
              <div className="text-[#f3d58a] text-sm font-semibold mb-3">INSTA PHARM</div>
              <h3 className="text-2xl font-bold text-white leading-snug">{lang === 'ar' ? item.titleAr : item.titleEn}</h3>
              <p className="mt-3 text-slate-300 leading-relaxed text-base">{lang === 'ar' ? item.descAr : item.descEn}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <motion.h2 initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-10">
          {lang === 'ar' ? 'خدماتنا' : 'Our Services'}
        </motion.h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((item, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, y: 26, scale: 0.97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.75, delay: idx * 0.08 }} className="lux-card rounded-[1.75rem] p-6 flex items-center gap-4">
              <div className="h-14 w-14 rounded-2xl bg-[#d4a13a]/15 flex items-center justify-center text-[#f3d58a]">
                <span className="material-symbols-outlined text-[28px]">{item.icon}</span>
              </div>
              <div>
                <div className="font-bold text-white text-lg">{lang === 'ar' ? item.ar : item.en}</div>
                <div className="text-sm text-slate-400">{lang === 'ar' ? 'تصميم - تطوير - إنتاج' : 'Design - Develop - Produce'}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;