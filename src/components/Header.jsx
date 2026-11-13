import React from 'react';
import { 
  QrCode, 
  Moon, 
  Sun, 
  Globe, 
  BookmarkCheck, 
  Layers, 
  BarChart3, 
  ScanLine, 
  Sparkles 
} from 'lucide-react';

export default function Header({ 
  lang, 
  setLang, 
  theme, 
  toggleTheme, 
  t, 
  openLibrary, 
  openDynamic, 
  openBatch, 
  openScanner 
}) {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25">
            <QrCode className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                {t.appName}
              </span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                PRO v2.0
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
              {t.appTagline}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Dynamic QR Manager */}
          <button
            type="button"
            onClick={openDynamic}
            className="flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200/80 dark:border-slate-700/80 shadow-xs"
            title={t.dynamicTitle}
          >
            <BarChart3 className="w-4 h-4 text-indigo-500" />
            <span className="hidden md:inline">{t.dynamicQR.split(' ')[0]}</span>
          </button>

          {/* Saved Library */}
          <button
            type="button"
            onClick={openLibrary}
            className="flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200/80 dark:border-slate-700/80 shadow-xs"
            title={t.library}
          >
            <BookmarkCheck className="w-4 h-4 text-emerald-500" />
            <span className="hidden md:inline">{t.library}</span>
          </button>

          {/* Batch Generator */}
          <button
            type="button"
            onClick={openBatch}
            className="flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200/80 dark:border-slate-700/80 shadow-xs"
            title={t.batch}
          >
            <Layers className="w-4 h-4 text-purple-500" />
            <span className="hidden md:inline">{t.batch}</span>
          </button>

          {/* Scanner Tester */}
          <button
            type="button"
            onClick={openScanner}
            className="flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200/80 dark:border-slate-700/80 shadow-xs"
            title={t.testScanner}
          >
            <ScanLine className="w-4 h-4 text-sky-500" />
            <span className="hidden md:inline">{t.testScanner}</span>
          </button>

          <div className="h-5 w-px bg-slate-200 dark:bg-slate-800 mx-1 hidden sm:block" />

          {/* Language Toggle */}
          <button
            type="button"
            onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
            className="flex items-center gap-1 px-2.5 py-2 text-xs font-semibold rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="تبديل اللغة / Switch Language"
          >
            <Globe className="w-4 h-4 text-slate-500" />
            <span>{lang === 'ar' ? 'English' : 'عربي'}</span>
          </button>

          {/* Dark/Light Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-600" />
            )}
          </button>
        </div>

      </div>
    </header>
  );
}
