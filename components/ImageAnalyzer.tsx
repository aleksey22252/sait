import React, { useState } from 'react';
import { analyzeImageWithGemini } from '../services/gemini';
import { LoadingState } from '../types';

export const ImageAnalyzer: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<string>("");
  const [status, setStatus] = useState<LoadingState>(LoadingState.IDLE);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      setSelectedFile(file);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
        // Reset state
        setAnalysis("");
        setStatus(LoadingState.IDLE);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!previewUrl) return;

    setStatus(LoadingState.LOADING);
    try {
      const result = await analyzeImageWithGemini(previewUrl, "Проанализируй это фото. Если это часть тела, опиши возможные проблемы с мышцами или осанкой. Если это интерьер, опиши атмосферу. Отвечай кратко и профессионально на русском.");
      setAnalysis(result);
      setStatus(LoadingState.SUCCESS);
    } catch (error) {
      console.error(error);
      setStatus(LoadingState.ERROR);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="w-full">
        <label 
          htmlFor="image-upload" 
          className="flex flex-col items-center justify-center w-full h-48 border-2 border-stone-300 border-dashed rounded-xl cursor-pointer bg-stone-50 hover:bg-stone-100 transition-colors"
        >
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <svg className="w-8 h-8 mb-4 text-stone-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
            </svg>
            <p className="text-sm text-stone-500 mb-1"><span className="font-semibold text-teal-700">Нажмите для загрузки</span> или перетащите фото</p>
            <p className="text-xs text-stone-400">SVG, PNG, JPG (макс. 800x400px)</p>
          </div>
          <input id="image-upload" type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
        </label>
      </div>

      {previewUrl && (
        <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 animate-fade-in">
          <div className="flex items-start gap-4">
            <img src={previewUrl} alt="Preview" className="w-24 h-24 object-cover rounded-lg shadow-sm" />
            <div className="flex-1">
              <h4 className="font-bold text-stone-800 text-sm mb-1">Выбрано изображение</h4>
              <p className="text-xs text-stone-500 mb-3">{selectedFile?.name}</p>
              
              {status === LoadingState.IDLE && (
                <button 
                  onClick={handleAnalyze}
                  className="bg-teal-700 text-white text-sm px-4 py-2 rounded-lg hover:bg-teal-800 transition-colors shadow-sm flex items-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 10.5a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z" />
                  </svg>
                  Анализировать
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {status === LoadingState.LOADING && (
        <div className="flex items-center justify-center py-4 text-stone-500 gap-2">
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-teal-700"></div>
          <span className="text-sm">ИИ анализирует изображение...</span>
        </div>
      )}

      {status === LoadingState.SUCCESS && (
        <div className="bg-white p-5 rounded-xl border-l-4 border-teal-500 shadow-sm">
          <h4 className="font-bold text-stone-800 mb-2 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-teal-600">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Результат анализа
          </h4>
          <p className="text-stone-700 text-sm leading-relaxed whitespace-pre-wrap">
            {analysis}
          </p>
          <div className="mt-3 text-xs text-stone-400 italic border-t border-stone-100 pt-2">
            * Это предварительная оценка ИИ, не являющаяся медицинским диагнозом.
          </div>
        </div>
      )}
      
      {status === LoadingState.ERROR && (
         <div className="text-red-500 text-sm text-center bg-red-50 p-3 rounded-lg">
           Ошибка при анализе. Попробуйте другое фото.
         </div>
      )}
    </div>
  );
};