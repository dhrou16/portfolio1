function Subscription({ lang }) {
  return (
    <main className="pt-36 px-4 sm:px-6 lg:px-8 pb-16">
      <div className="mx-auto max-w-3xl lux-card rounded-[2rem] p-8 sm:p-10">
        <h1 className="text-4xl sm:text-5xl font-extrabold gold-text">
          {lang === 'ar' ? 'الاشتراك السنوي' : 'Annual Subscription'}
        </h1>
        <p className="mt-4 text-slate-300 text-lg leading-relaxed">
          {lang === 'ar'
            ? 'هنا هنضيف باقات الاشتراك السنوي للعملاء أو الشركاء مع مزايا الوصول والإدارة.'
            : 'Here we will add annual plans for clients or partners with access and admin features.'}
        </p>
      </div>
    </main>
  );
}

export default Subscription;