import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/1920/1080?grayscale&blur=2" 
          alt="Massage ambiance" 
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-stone-900/40"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <span className="inline-block py-1 px-3 border border-white/30 rounded-full text-white/90 text-sm uppercase tracking-widest mb-6 backdrop-blur-sm">
          Израильская Школа Массажа
        </span>
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight shadow-sm">
          Восстановление Тела <br/> и Гармония Духа
        </h1>
        <p className="text-lg md:text-xl text-stone-100 max-w-2xl mx-auto mb-10 font-light">
          Глубокая проработка мышц, снятие стресса и реабилитация по методикам Института Вингейта.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <a href="#services" className="px-8 py-4 bg-white text-stone-900 rounded-full font-bold hover:bg-stone-100 transition-all shadow-lg">
            Наши Услуги
          </a>
          <a href="#interactive" className="px-8 py-4 bg-teal-700/90 text-white rounded-full font-bold hover:bg-teal-600 transition-all backdrop-blur-md border border-teal-600 shadow-lg flex items-center justify-center gap-2">
            <span>Спросить ИИ</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};