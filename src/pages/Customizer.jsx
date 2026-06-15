import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';

const initialForm = {
  productName: '',
  productType: 'serum',
  productColor: '#d4a13a',
  bottleType: 'transparent',
  quantity: 1000,
  clientImage: null,
  printFile: null,
};

const productOptions = [
  { value: 'serum', ar: 'سيروم', en: 'Serum' },
  { value: 'facewash', ar: 'غسول وجه', en: 'Face Wash' },
  { value: 'haircare', ar: 'العناية بالشعر', en: 'Hair Care' },
];

const bottleOptions = [
  { value: 'transparent', ar: 'شفافة', en: 'Transparent' },
  { value: 'semi', ar: 'شبه شفافة', en: 'Semi Transparent' },
  { value: 'opaque', ar: 'معتمة', en: 'Opaque' },
];

function Customizer({ lang }) {
  const [form, setForm] = useState(initialForm);
  const [clientImagePreview, setClientImagePreview] = useState('');

  const selectedProductLabel = useMemo(
    () => productOptions.find((p) => p.value === form.productType),
    [form.productType]
  );

  const selectedBottleLabel = useMemo(
    () => bottleOptions.find((b) => b.value === form.bottleType),
    [form.bottleType]
  );

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;

    if (type === 'file') {
      const file = files?.[0] || null;
      setForm((prev) => ({ ...prev, [name]: file }));

      if (file && name === 'clientImage') {
        setClientImagePreview(URL.createObjectURL(file));
      }

      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const saved = JSON.parse(localStorage.getItem('customRequests') || '[]');
    const payload = {
      ...form,
      clientImage: form.clientImage ? form.clientImage.name : null,
      printFile: form.printFile ? form.printFile.name : null,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem('customRequests', JSON.stringify([...saved, payload]));
    alert(lang === 'ar' ? 'تم حفظ الطلب' : 'Request saved');

    setForm(initialForm);
    setClientImagePreview('');
  };

  return (
    <main className="pt-36 px-4 sm:px-6 lg:px-8 pb-16">
      <div className="mx-auto max-w-7xl grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lux-card rounded-[2rem] p-6 sm:p-8 lg:p-10"
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold gold-text">
            {lang === 'ar' ? 'تصميم منتج' : 'Product Customizer'}
          </h1>

          <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
            {lang === 'ar'
              ? 'اختار اسم المنتج، اللون، نوع العبوة، الكمية، وارفع صورتك أو الديزاين الخاص بك.'
              : 'Choose product name, color, bottle type, quantity, and upload your image or design.'}
          </p>

          <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
            <div>
              <label className="block mb-2 text-sm font-semibold text-slate-200">
                {lang === 'ar' ? 'اسم المنتج' : 'Product Name'}
              </label>
              <input
                name="productName"
                value={form.productName}
                onChange={handleChange}
                className="w-full rounded-2xl px-4 py-3 outline-none bg-white text-black"
                placeholder={lang === 'ar' ? 'اكتب اسم المنتج' : 'Enter product name'}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block mb-2 text-sm font-semibold text-slate-200">
                  {lang === 'ar' ? 'نوع المنتج' : 'Product Type'}
                </label>
                <select
                  name="productType"
                  value={form.productType}
                  onChange={handleChange}
                  className="w-full rounded-2xl px-4 py-3 outline-none bg-white text-black"
                >
                  {productOptions.map((p) => (
                    <option key={p.value} value={p.value}>
                      {lang === 'ar' ? p.ar : p.en}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-2 text-sm font-semibold text-slate-200">
                  {lang === 'ar' ? 'نوع العبوة' : 'Bottle Type'}
                </label>
                <select
                  name="bottleType"
                  value={form.bottleType}
                  onChange={handleChange}
                  className="w-full rounded-2xl px-4 py-3 outline-none bg-white text-black"
                >
                  {bottleOptions.map((b) => (
                    <option key={b.value} value={b.value}>
                      {lang === 'ar' ? b.ar : b.en}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block mb-2 text-sm font-semibold text-slate-200">
                  {lang === 'ar' ? 'لون المنتج' : 'Product Color'}
                </label>
                <input
                  type="color"
                  name="productColor"
                  value={form.productColor}
                  onChange={handleChange}
                  className="h-14 w-full rounded-2xl bg-white p-2"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-semibold text-slate-200">
                  {lang === 'ar' ? 'الكمية' : 'Quantity'}
                </label>
                <input
                  type="number"
                  name="quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  className="w-full rounded-2xl px-4 py-3 outline-none bg-white text-black"
                  min="100"
                  step="100"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block mb-2 text-sm font-semibold text-slate-200">
                  {lang === 'ar' ? 'صورة العميل' : 'Client Image'}
                </label>
                <input
                  type="file"
                  name="clientImage"
                  onChange={handleChange}
                  accept="image/*"
                  className="w-full rounded-2xl bg-white text-black file:mr-4 file:border-0 file:bg-[#d4a13a] file:px-4 file:py-2 file:rounded-full file:text-[#09111d] file:font-bold"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-semibold text-slate-200">
                  {lang === 'ar' ? 'ملف الطباعة / الديزاين' : 'Print / Design File'}
                </label>
                <input
                  type="file"
                  name="printFile"
                  onChange={handleChange}
                  accept="image/*,.pdf"
                  className="w-full rounded-2xl bg-white text-black file:mr-4 file:border-0 file:bg-[#d4a13a] file:px-4 file:py-2 file:rounded-full file:text-[#09111d] file:font-bold"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#f3d58a] via-[#d4a13a] to-[#8f6b20] px-8 py-4 font-bold text-[#09111d] transition hover:scale-[1.03]"
            >
              {lang === 'ar' ? 'حفظ الطلب' : 'Save Request'}
            </button>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="space-y-6"
        >
          <div className="lux-card rounded-[2rem] p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-white">
              {lang === 'ar' ? 'المعاينة' : 'Preview'}
            </h2>

            <div className="mt-6 rounded-[2rem] p-6 sm:p-8 bg-white/5 border border-white/10">
              <div
                className="mx-auto h-72 w-full max-w-sm rounded-[2rem] relative overflow-hidden border"
                style={{
                  background:
                    form.bottleType === 'opaque'
                      ? '#1f2937'
                      : form.bottleType === 'semi'
                        ? 'rgba(255,255,255,0.35)'
                        : 'rgba(255,255,255,0.16)',
                  borderColor: form.productColor,
                }}
              >
                <div
                  className="absolute inset-x-0 top-0 h-16"
                  style={{ backgroundColor: form.productColor }}
                />
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  {clientImagePreview ? (
                    <img
                      src={clientImagePreview}
                      alt="client preview"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <div className="text-center text-slate-100">
                      <div className="text-lg font-bold">
                        {lang === 'ar' ? 'معاينة المنتج' : 'Product Preview'}
                      </div>
                      <div className="mt-2 text-sm text-slate-300">
                        {lang === 'ar' ? selectedProductLabel?.ar : selectedProductLabel?.en}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 grid gap-3 text-sm text-slate-300">
                <div>{lang === 'ar' ? 'الاسم:' : 'Name:'} {form.productName || '-'}</div>
                <div>{lang === 'ar' ? 'النوع:' : 'Type:'} {lang === 'ar' ? selectedProductLabel?.ar : selectedProductLabel?.en}</div>
                <div>{lang === 'ar' ? 'العبوة:' : 'Bottle:'} {lang === 'ar' ? selectedBottleLabel?.ar : selectedBottleLabel?.en}</div>
                <div>{lang === 'ar' ? 'الكمية:' : 'Quantity:'} {form.quantity}</div>
                <div>{lang === 'ar' ? 'ملف الطباعة:' : 'Print file:'} {form.printFile ? form.printFile.name : '-'}</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}

export default Customizer;