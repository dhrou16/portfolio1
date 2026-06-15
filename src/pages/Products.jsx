import { motion } from 'framer-motion';
import serumImg from '../assets/b1.png';
import faceWashImg from '../assets/b2.png';
import hairImg from '../assets/b3.png';

const products = [
  { id: 1, nameAr: 'سيروم', nameEn: 'Serum', img: serumImg, descAr: 'تركيبات علاجية وتجميلية للبشرة.', descEn: 'Therapeutic and cosmetic skin formulas.' },
  { id: 2, nameAr: 'غسول وجه', nameEn: 'Face Wash', img: faceWashImg, descAr: 'تنظيف عميق ولطيف على البشرة.', descEn: 'Deep yet gentle cleansing.' },
  { id: 3, nameAr: 'العناية بالشعر', nameEn: 'Hair Care', img: hairImg, descAr: 'منتجات تدعم صحة الشعر وتغذيته.', descEn: 'Products that nourish and support hair health.' },
];

function Products({ lang }) {
  return (
    <main className="pt-36 px-4 sm:px-6 lg:px-8 pb-16">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold gold-text">{lang === 'ar' ? 'المنتجات' : 'Products'}</h1>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((item) => (
            <motion.div key={item.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lux-card rounded-[2rem] p-6 sm:p-8">
              <div className="rounded-2xl bg-white/95 p-5">
                <img src={item.img} alt={item.nameEn} className="h-56 w-full object-contain" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-white">{lang === 'ar' ? item.nameAr : item.nameEn}</h2>
              <p className="mt-3 text-slate-300">{lang === 'ar' ? item.descAr : item.descEn}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default Products;