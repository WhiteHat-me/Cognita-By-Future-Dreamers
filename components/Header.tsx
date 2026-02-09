import React, { useState } from 'react';

interface HeaderProps {
  onSearch: (word: string) => void;
  showSearch?: boolean;
  currentWord?: string;
  onHomeClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onSearch, showSearch, currentWord = '', onHomeClick }) => {
  const [inputValue, setInputValue] = useState(currentWord);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSearch(inputValue.trim());
    }
  };

  return (
    <header className="flex items-center justify-between border-b border-white/10 px-6 lg:px-20 py-4 backdrop-blur-md sticky top-0 z-50 bg-background-dark/80">
      <div className="flex items-center gap-8">
        <div 
          className="flex items-center gap-3 text-primary cursor-pointer group"
          onClick={onHomeClick}
        >
          <div className="size-8 bg-primary rounded flex items-center justify-center text-background-dark group-hover:bg-white transition-colors">
             <span className="material-symbols-outlined font-bold">auto_awesome</span>
          </div>
          <h2 className="text-white text-xl font-bold tracking-tight">Cognita</h2>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <button onClick={onHomeClick} className="text-white/70 hover:text-primary text-sm font-medium transition-colors">Home</button>
          <button className="text-white/70 hover:text-primary text-sm font-medium transition-colors cursor-not-allowed opacity-50">Dictionary</button>
          <button className="text-white/70 hover:text-primary text-sm font-medium transition-colors cursor-not-allowed opacity-50">Thesaurus</button>
        </nav>
      </div>

      {showSearch && (
        <div className="flex flex-1 justify-end gap-4 max-w-md ml-8">
          <form onSubmit={handleSubmit} className="relative w-full">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-primary/60 text-xl">search</span>
            <input 
              className="w-full h-10 pl-10 pr-4 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm" 
              placeholder="Search another word..." 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
          </form>
        </div>
      )}
      
      {!showSearch && (
         <div className="flex items-center gap-4">
             <button className="flex items-center gap-2 text-sm font-medium opacity-70 hover:opacity-100 text-white">
                <span className="material-symbols-outlined text-[20px]">language</span>
                English
            </button>
         </div>
      )}
    </header>
  );
};