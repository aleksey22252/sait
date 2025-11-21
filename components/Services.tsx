import React from 'react';

const servicesList = [
  {
    title: "Шведский Массаж",
    description: "Классическая техника для полного расслабления, улучшения кровообращения и снятия мышечного напряжения.",
    price: "4000 ₽",
    duration: "60 мин"
  },
  {
    title: "Глубокотканный (Deep Tissue)",
    description: "Интенсивная проработка глубоких слоев мышц. Идеально для хронических болей и спортивного восстановления.",
    price: "5000 ₽",
    duration: "60 мин"
  },
  {
    title: "Спортивный Массаж",
    description: "Подготовка к соревнованиям и восстановление после нагрузок. Техники растяжки и мобилизации суставов.",
    price: "5500 ₽",
    duration: "60 мин"
  },
  {
    title: "Лимфодренаж",
    description: "Мягкая техника для стимуляции лимфотока, снятия отеков и детоксикации организма.",
    price: "4500 ₽",
    duration: "75 мин"
  }
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-stone-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-800 mb-4">Наши Услуги</h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto rounded-full"></div>
          <p className="mt-4 text-stone-600 max-w-2xl mx-auto">
            Каждый сеанс адаптируется индивидуально под ваши нужды, используя опыт, полученный в лучших школах Израиля.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesList.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-stone-100 group">
              <h3 className="text-xl font-serif font-bold text-stone-800 mb-3 group-hover:text-teal-700 transition-colors">
                {service.title}
              </h3>
              <p className="text-stone-600 text-sm mb-6 leading-relaxed">
                {service.description}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                <span className="text-stone-500 text-sm">{service.duration}</span>
                <span className="text-teal-700 font-bold">{service.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};