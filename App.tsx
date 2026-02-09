import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WordOfTheDay } from './components/WordOfTheDay';
import { fetchWordData, fetchRandomWord } from './services/geminiService';
import { DictionaryData, ViewState } from './types';

const SUGGESTIONS = ['Metaverse', 'Ephemeral', 'Quantum', 'Nostalgia', 'Petrichor'];

export default function App() {
  const [view, setView] = useState<ViewState>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [data, setData] = useState<DictionaryData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (word: string) => {
    if (!word.trim()) return;
    
    setIsLoading(true);
    setError(null);
    setSearchQuery(word);
    
    // Switch to result view immediately to show loading state there, or keep home with overlay.
    // Design choice: Switch to result view which handles loading state.
    setView('results');

    try {
      const result = await fetchWordData(word);
      if (result) {
        setData(result);
        // Update query if Gemini corrected the spelling
        if (result.word.toLowerCase() !== word.toLowerCase()) {
           setSearchQuery(result.word);
        }
      } else {
        setError(`Word "${word}" not found or invalid. Please try another.`);
        setData(null);
      }
    } catch (err) {
      setError("Unable to connect to the knowledge base. Please check your connection.");
      setData(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRandomExplore = async () => {
      setIsLoading(true);
      setView('results'); // Show loading on results page
      const word = await fetchRandomWord();
      handleSearch(word);
  };

  const resetHome = () => {
    setView('home');
    setSearchQuery('');
    setData(null);
    setError(null);
  };

  // --- HOME VIEW RENDER ---
  if (view === 'home') {
    return (
      <div className="bg-background-dark text-slate-100 min-h-screen flex flex-col font-display selection:bg-primary/30">
        <Header onSearch={handleSearch} showSearch={false} onHomeClick={resetHome} />
        
        <main className="flex-1 flex flex-col items-center justify-center px-6 py-12 bg-gradient-dark">
          {/* Hero Search Section */}
          <div className="w-full max-w-3xl text-center space-y-8 mb-16 animate-fade-in-up">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
                Explore the language of the <span className="text-primary">future</span>
              </h2>
              <p className="text-slate-400 text-lg max-w-xl mx-auto">
                A sophisticated lexicon for digital natives and forward thinkers.
              </p>
            </div>

            {/* Main Search Bar */}
            <div className="relative group max-w-2xl mx-auto">
              <div className="neon-glow flex items-center bg-surface-dark border border-slate-700 rounded-xl overflow-hidden p-1 transition-all duration-300 focus-within:border-primary shadow-lg shadow-black/50">
                <div className="pl-4 pr-2 text-slate-400">
                  <span className="material-symbols-outlined">search</span>
                </div>
                <input 
                  className="w-full bg-transparent border-none focus:ring-0 text-lg py-3 px-2 text-white placeholder:text-slate-500" 
                  placeholder="Search for a word, concept, or term..." 
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch(searchQuery)}
                />
                <button 
                  onClick={() => handleSearch(searchQuery)}
                  className="bg-primary hover:bg-primary/90 text-background-dark font-bold px-6 py-3 rounded-lg transition-all"
                >
                  Search
                </button>
              </div>
              
              {/* Search Suggestions */}
              <div className="absolute top-full left-0 right-0 mt-4 flex gap-2 justify-center flex-wrap">
                <span className="text-xs text-slate-500 pt-1">Trending:</span>
                {SUGGESTIONS.map(s => (
                  <button 
                    key={s}
                    onClick={() => handleSearch(s)}
                    className="text-xs text-primary/80 hover:text-primary underline decoration-primary/30"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Featured Content Grid */}
          <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-up delay-100">
            <WordOfTheDay onSearch={handleSearch} />
            
            {/* Discovery Card */}
            <div className="bg-primary/10 rounded-xl border border-primary/20 p-8 flex flex-col justify-between hover:bg-primary/15 transition-colors">
              <div className="space-y-4">
                <div className="size-10 rounded-full bg-primary flex items-center justify-center text-background-dark">
                  <span className="material-symbols-outlined">explore</span>
                </div>
                <h3 className="text-xl font-bold text-white">Random Explore</h3>
                <p className="text-slate-400 text-sm">
                  Feeling curious? Let our algorithm surface a word from the fringes of modern vocabulary.
                </p>
              </div>
              <button 
                onClick={handleRandomExplore}
                className="w-full mt-6 py-3 border border-primary text-primary hover:bg-primary hover:text-background-dark font-bold rounded-lg transition-all text-sm"
              >
                Surprise Me
              </button>
            </div>
          </div>

          {/* Featured Categories */}
          <div className="w-full max-w-5xl mt-12 animate-fade-in-up delay-200">
            <h4 className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-6 text-center">Browse by Category</h4>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                { icon: 'biotech', label: 'Tech-Speak' },
                { icon: 'psychology', label: 'Philosophy' },
                { icon: 'eco', label: 'Sustainability' },
                { icon: 'palette', label: 'Digital Art' }
              ].map((cat) => (
                <button 
                  key={cat.label}
                  className="px-6 py-3 rounded-full bg-surface-dark border border-slate-800 text-sm font-medium hover:border-primary hover:text-primary transition-all flex items-center gap-2 text-slate-300"
                >
                  <span className="material-symbols-outlined text-lg">{cat.icon}</span> {cat.label}
                </button>
              ))}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // --- RESULTS VIEW RENDER ---
  return (
    <div className="bg-background-dark text-slate-200 min-h-screen flex flex-col font-display overflow-x-hidden selection:bg-primary/30">
      <Header onSearch={handleSearch} showSearch={true} currentWord={searchQuery} onHomeClick={resetHome} />
      
      <main className="flex-1 flex flex-col items-center py-12 px-6 bg-gradient-dark w-full">
        <div className="max-w-4xl w-full space-y-12">
          
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <div className="size-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
              <p className="text-primary animate-pulse font-medium">Consulting the digital lexicon...</p>
            </div>
          )}

          {!isLoading && error && (
            <div className="flex flex-col items-center justify-center py-20 space-y-6 text-center">
              <span className="material-symbols-outlined text-6xl text-red-400">error_outline</span>
              <div className="space-y-2">
                 <h2 className="text-2xl font-bold text-white">No results found</h2>
                 <p className="text-slate-400">{error}</p>
              </div>
              <button 
                onClick={resetHome}
                className="px-6 py-2 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors"
              >
                Return Home
              </button>
            </div>
          )}

          {!isLoading && !error && data && (
            <>
              {/* Hero Section */}
              <section className="text-center space-y-4 animate-fade-in-up">
                <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-2">
                  Result
                </div>
                <h1 className="text-white text-6xl md:text-8xl font-bold tracking-tighter neon-text break-words">
                  {data.word}
                </h1>
                <div className="flex items-center justify-center gap-4 text-primary/60 text-lg font-light">
                  <span>{data.phonetic}</span>
                </div>
              </section>

              {/* Definition & Translation */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-up delay-75">
                <div className="md:col-span-2 space-y-6">
                  <div className="p-8 rounded-xl bg-white/5 border border-white/10 relative overflow-hidden group h-full">
                    <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
                    <h3 className="text-primary text-sm font-bold uppercase tracking-widest mb-4">English Definition</h3>
                    <p className="text-white text-2xl leading-relaxed font-light">
                      {data.definition}
                    </p>
                  </div>
                </div>
                <div className="p-8 rounded-xl bg-primary/10 border border-primary/30 flex flex-col justify-center items-center text-center group transition-all hover:bg-primary/20 min-h-[200px]">
                  <h3 className="text-primary/60 text-xs font-bold uppercase tracking-widest mb-2">Bangla Translation</h3>
                  <div className="space-y-1">
                    <p className="text-primary text-4xl font-bold">{data.banglaTranslation}</p>
                  </div>
                </div>
              </div>

              {/* Synonyms (Chip Cloud) */}
              <section className="space-y-6 animate-fade-in-up delay-100">
                <div className="flex items-center gap-4">
                  <h3 className="text-white/40 text-sm font-bold uppercase tracking-widest whitespace-nowrap">Synonyms & Related</h3>
                  <div className="h-px w-full bg-white/5"></div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xs text-slate-500 mb-3 uppercase tracking-wider">English</h4>
                    <div className="flex flex-wrap gap-3">
                      {data.englishSynonyms.map((syn, idx) => (
                        <button 
                          key={`en-${idx}`}
                          onClick={() => handleSearch(syn)}
                          className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white/80 hover:text-primary hover:border-primary/50 transition-all text-sm"
                        >
                          {syn}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs text-slate-500 mb-3 uppercase tracking-wider">Bangla</h4>
                    <div className="flex flex-wrap gap-3">
                      {data.banglaSynonyms.map((syn, idx) => (
                        <span 
                          key={`bn-${idx}`}
                          className="px-4 py-2 rounded-lg bg-primary/5 border border-primary/10 text-primary/80 text-sm"
                        >
                          {syn}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Examples */}
              <section className="space-y-6 animate-fade-in-up delay-150">
                <div className="flex items-center gap-4">
                  <h3 className="text-white/40 text-sm font-bold uppercase tracking-widest whitespace-nowrap">Usage Examples</h3>
                  <div className="h-px w-full bg-white/5"></div>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {data.examples.map((example, idx) => (
                    <div key={idx} className="p-6 rounded-lg bg-white/5 border border-white/10 flex flex-col gap-2 group hover:border-primary/30 transition-colors">
                      <p className="text-white/80 italic font-light leading-relaxed">
                        "{example}"
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Origin / Etymology */}
              <section className="pt-8 pb-16 space-y-4 border-t border-white/5 animate-fade-in-up delay-200">
                <div className="flex items-center gap-2 text-white/30">
                  <span className="material-symbols-outlined text-lg">history_edu</span>
                  <h3 className="text-xs font-bold uppercase tracking-widest">Origin & Etymology</h3>
                </div>
                <p className="text-white/40 text-sm italic font-light max-w-2xl leading-relaxed">
                  {data.origin}
                </p>
              </section>
            </>
          )}
        </div>
      </main>
      
      {/* Footer Decoration */}
      <div className="fixed bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent pointer-events-none"></div>
    </div>
  );
}
