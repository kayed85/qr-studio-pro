import React from 'react';

const SHAPES = [
  { 
    id: 'square', 
    labelKey: 'patternSquare',
    renderIcon: () => (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
      </svg>
    )
  },
  { 
    id: 'rounded', 
    labelKey: 'patternRounded',
    renderIcon: () => (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="3" width="7" height="7" rx="2" />
        <rect x="3" y="14" width="7" height="7" rx="2" />
        <rect x="14" y="14" width="7" height="7" rx="2" />
      </svg>
    )
  },
  { 
    id: 'dots', 
    labelKey: 'patternDots',
    renderIcon: () => (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="6.5" cy="6.5" r="3.5" />
        <circle cx="17.5" cy="6.5" r="3.5" />
        <circle cx="6.5" cy="17.5" r="3.5" />
        <circle cx="17.5" cy="17.5" r="3.5" />
      </svg>
    )
  },
  { 
    id: 'classy', 
    labelKey: 'patternClassy',
    renderIcon: () => (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6.5 3L10 6.5L6.5 10L3 6.5Z" />
        <path d="M17.5 3L21 6.5L17.5 10L14 6.5Z" />
        <path d="M6.5 14L10 17.5L6.5 21L3 17.5Z" />
        <path d="M17.5 14L21 17.5L17.5 21L14 17.5Z" />
      </svg>
    )
  },
  { 
    id: 'classy-rounded', 
    labelKey: 'patternClassyRounded',
    renderIcon: () => (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 6.5C3 4.5 4.5 3 6.5 3C8.5 3 10 4.5 10 6.5L10 10L6.5 10C4.5 10 3 8.5 3 6.5Z" />
        <path d="M14 6.5C14 4.5 15.5 3 17.5 3C19.5 3 21 4.5 21 6.5L21 10L17.5 10C15.5 10 14 8.5 14 6.5Z" />
        <path d="M3 17.5C3 15.5 4.5 14 6.5 14L10 14L10 17.5C10 19.5 8.5 21 6.5 21C4.5 21 3 19.5 3 17.5Z" />
        <path d="M14 17.5C14 15.5 15.5 14 17.5 14L21 14L21 17.5C21 19.5 19.5 21 17.5 21C15.5 21 14 19.5 14 17.5Z" />
      </svg>
    )
  },
  { 
    id: 'extra-rounded', 
    labelKey: 'patternExtraRounded',
    renderIcon: () => (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <rect x="3" y="3" width="7" height="7" rx="3.5" />
        <rect x="14" y="3" width="7" height="7" rx="3.5" />
        <rect x="3" y="14" width="7" height="7" rx="3.5" />
        <rect x="14" y="14" width="7" height="7" rx="3.5" />
      </svg>
    )
  },
];

export default function ShapesPanel({ dotsType, onChange, t }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
      {SHAPES.map(({ id, labelKey, renderIcon }) => {
        const isSelected = dotsType === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            className={`flex items-center gap-2.5 p-3 rounded-xl border text-start transition-all cursor-pointer ${
              isSelected
                ? 'border-indigo-600 bg-indigo-50/80 dark:bg-indigo-950/60 ring-2 ring-indigo-500/20'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
            }`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
              isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}>
              {renderIcon()}
            </div>
            <span className="text-xs font-semibold truncate text-slate-800 dark:text-slate-200">
              {t[labelKey]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
