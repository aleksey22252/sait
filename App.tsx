import React, { useState } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { ChatBot } from './components/ChatBot';
import { ImageAnalyzer } from './components/ImageAnalyzer';

const HomePage: React.FC = () => {
  return (
    <>
      <Hero />
      <Services />
      <div className="container mx-auto px-4 py-16 grid md:grid-cols-2 gap-8" id="interactive">
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-stone-100">
           <div className="mb-4">
              <h2 className="text-2xl font-serif font-bold text-stone-800 mb-2">Анализ осанки ИИ</h2>
              <p className="text-stone-600">Загрузите фото проблемной зоны или осанки, и наш ИИ (обученный на израильских методиках) даст предварительную оценку.</p>
           </div>
           <ImageAnalyzer />
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-stone-100 h-[600px] flex flex-col">
           <div className="mb-4">
              <h2 className="text-2xl font-serif font-bold text-stone-800 mb-2">Чат с ассистентом</h2>
              <p className="text-stone-600">Задайте вопрос о видах массажа, противопоказаниях или записи на прием.</p>
           </div>
           <div className="flex-grow overflow-hidden relative">
             <ChatBot />
           </div>
        </div>
      </div>
    </>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;