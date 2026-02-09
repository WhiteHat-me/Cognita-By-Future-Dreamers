import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full py-10 border-t border-slate-800 mt-auto bg-background-dark z-10 relative">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-slate-500 text-sm">
          © 2024 Cognita by <span className="text-white font-bold">Future Dreamers</span>. All rights reserved.
        </div>
        <div className="flex items-center gap-8">
          <a href="#" className="text-xs text-slate-500 hover:text-primary uppercase tracking-widest font-bold">Privacy</a>
          <a href="#" className="text-xs text-slate-500 hover:text-primary uppercase tracking-widest font-bold">Terms</a>
          <a href="#" className="text-xs text-slate-500 hover:text-primary uppercase tracking-widest font-bold">API</a>
        </div>
        <div className="flex items-center gap-4">
           {/* Social Icons placeholder */}
            <span className="text-slate-500 hover:text-primary cursor-pointer transition-colors material-symbols-outlined">public</span>
            <span className="text-slate-500 hover:text-primary cursor-pointer transition-colors material-symbols-outlined">code</span>
        </div>
      </div>
    </footer>
  );
};
