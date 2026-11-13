import React from 'react';
import { Eye, Palette } from 'lucide-react';

export default function EyesPanel({ design, onChange, t }) {
  const update = (f, v) => onChange({ ...design, [f]: v });

  return (
    <div className="space-y-4">
      {/* Outer Eye Shape */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
          {t.cornerSquareShape}
        </label>
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { id: 'square', label: t.shapeSquare },
            { id: 'extra-rounded', label: t.shapeExtraRounded },
            { id: 'dot', label: t.shapeDot },
          ].map(({ id, label }) => {
            const isSelected = design.cornersSquareType === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => update('cornersSquareType', id)}
                className={`py-2 px-3 text-xs font-semibold rounded-xl border text-center transition-all cursor-pointer ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 ring-1 ring-indigo-500'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Inner Eye Dot Shape */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
          {t.cornerDotShape}
        </label>
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { id: 'square', label: t.shapeSquare },
            { id: 'dot', label: t.shapeDot },
          ].map(({ id, label }) => {
            const isSelected = design.cornersDotType === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => update('cornersDotType', id)}
                className={`py-2 px-3 text-xs font-semibold rounded-xl border text-center transition-all cursor-pointer ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 ring-1 ring-indigo-500'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom Independent Colors */}
      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-3">
        <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-800 dark:text-slate-200">
          <input
            type="checkbox"
            checked={Boolean(design.hasCustomEyeColors)}
            onChange={(e) => update('hasCustomEyeColors', e.target.checked)}
            className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
          />
          <span>{t.customEyeColors}</span>
        </label>

        {design.hasCustomEyeColors && (
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div>
              <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                {t.eyeOuterColor}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={design.cornersSquareColor || '#000000'}
                  onChange={(e) => update('cornersSquareColor', e.target.value)}
                  className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer p-0.5 bg-white dark:bg-slate-800"
                />
                <input
                  type="text"
                  value={design.cornersSquareColor || '#000000'}
                  onChange={(e) => update('cornersSquareColor', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1 text-xs text-slate-900 dark:text-white font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                {t.eyeInnerColor}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={design.cornersDotColor || '#000000'}
                  onChange={(e) => update('cornersDotColor', e.target.value)}
                  className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer p-0.5 bg-white dark:bg-slate-800"
                />
                <input
                  type="text"
                  value={design.cornersDotColor || '#000000'}
                  onChange={(e) => update('cornersDotColor', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1 text-xs text-slate-900 dark:text-white font-mono"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
