import React from 'react';

interface WordOfTheDayProps {
  onSearch: (word: string) => void;
}

export const WordOfTheDay: React.FC<WordOfTheDayProps> = ({ onSearch }) => {
  return (
    <div className="md:col-span-2 group relative overflow-hidden bg-surface-dark rounded-xl border border-slate-800 p-8 flex flex-col md:flex-row gap-8 hover:border-primary/50 transition-all duration-500">
      <div className="flex-1 space-y-4">
        <div className="flex items-center gap-2">
          <span className="bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded">Word of the Day</span>
          <span className="text-slate-500 text-xs italic">Today</span>
        </div>
        <div className="space-y-1">
          <h3 className="text-3xl font-bold text-white">Serendipity</h3>
          <p className="text-primary font-medium italic">/ˌser.ənˈdɪp.ə.ti/</p>
        </div>
        <p className="text-slate-400 leading-relaxed">
          The occurrence and development of events by chance in a happy or beneficial way.
        </p>
        <div className="pt-4">
          <button 
            onClick={() => onSearch("Serendipity")}
            className="flex items-center gap-2 text-primary font-bold text-sm group-hover:gap-3 transition-all"
          >
            Full Definition 
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </div>
      <div className="w-full md:w-48 h-48 rounded-lg overflow-hidden shrink-0 border border-slate-700">
        <div 
          className="w-full h-full bg-cover bg-center" 
          style={{ backgroundImage: 'url("https://picsum.photos/400/400?grayscale")' }}
        ></div>
      </div>
    </div>
  );
};
