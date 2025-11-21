import React from 'react';
import { Link } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col font-sans text-stone-800">
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-200 shadow-sm">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-teal-700 rounded-full flex items-center justify-center text-white font-serif text-xl font-bold">
              L
            </div>
            <div>
              <h1 className="text-xl font-serif font-bold text-stone-900 leading-none">Lev Therapy</h1>
              <p className="text-xs text-stone-500 tracking-wider uppercase">Israel Educated</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 font-medium text-stone-600">
            <Link to="/" className="hover:text-teal-700 transition-colors">Главная</Link>
            <a href="#services" className="hover:text-teal-700 transition-colors">Услуги</a>
            <a href="#interactive" className="hover:text-teal-700 transition-colors">AI Консультация</a>
            <button className="bg-teal-700 text-white px-5 py-2 rounded-full hover:bg-teal-800 transition-colors shadow-md">
              Записаться
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-stone-900 text-stone-400 py-12">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-serif text-xl mb-4">Lev Therapy</h3>
            <p className="text-sm leading-relaxed">
              Профессиональный подход к восстановлению тела.
              Сочетание классических и современных израильских методик.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Контакты</h4>
            <ul className="space-y-2 text-sm">
              <li>Тель-Авив / Москва</li>
              <li>+7 (999) 000-00-00</li>
              <li>info@levtherapy.com</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Часы работы</h4>
            <ul className="space-y-2 text-sm">
              <li>Пн-Пт: 09:00 - 20:00</li>
              <li>Сб: 10:00 - 16:00</li>
              <li>Вс: Выходной</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-stone-800 text-center text-xs">
          &copy; 2024 Lev Therapy. All rights reserved.
        </div>
      </footer>
    </div>
  );
};