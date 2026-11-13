import React from 'react';
import { Palette, Sparkles, Sliders } from 'lucide-react';

export default function ColorsPanel({ design, onChange, t }) {
  const update = (f, v) => onChange({ ...design, [f]: v });

  return (
    <div className="space-y-4">
      {/* Color Mode Switcher */}
      <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
        <button
          type="button"
          onClick={() => update('dotsColorType', 'single')}
          className={`flex-1 py-1.5 px-3 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
            design.dotsColorType === 'single'
              ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          {t.colorSingle}
        </button>
        <button
          type="button"
          onClick={() => update('dotsColorType', 'gradient')}
          className={`flex-1 py-1.5 px-3 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
            design.dotsColorType === 'gradient'
              ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          {t.colorGradient}
        </button>
      </div>

      {/* Colors Config */}
      {design.dotsColorType === 'single' ? (
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            {t.fgColor}
          </label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={design.dotsColor || '#000000'}
              onChange={(e) => update('dotsColor', e.target.value)}
              className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer p-0.5 bg-white dark:bg-slate-800"
            />
            <input
              type="text"
              value={design.dotsColor || '#000000'}
              onChange={(e) => update('dotsColor', e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white font-mono"
            />
          </div>
        </div>
      ) : (
        <div className="space-y-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
          {/* Gradient Type */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => update('dotsGradientType', 'linear')}
              className={`py-1.5 text-xs font-semibold rounded-lg border text-center transition-all cursor-pointer ${
                design.dotsGradientType === 'linear'
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 ring-1 ring-indigo-500'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
              }`}
            >
              {t.gradientLinear}
            </button>
            <button
              type="button"
              onClick={() => update('dotsGradientType', 'radial')}
              className={`py-1.5 text-xs font-semibold rounded-lg border text-center transition-all cursor-pointer ${
                design.dotsGradientType === 'radial'
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 ring-1 ring-indigo-500'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
              }`}
            >
              {t.gradientRadial}
            </button>
          </div>

          {/* Color 1 & Color 2 */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                {t.fgColor}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={design.dotsColor || '#000000'}
                  onChange={(e) => update('dotsColor', e.target.value)}
                  className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer p-0.5 bg-white dark:bg-slate-800"
                />
                <input
                  type="text"
                  value={design.dotsColor || '#000000'}
                  onChange={(e) => update('dotsColor', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1 text-xs text-slate-900 dark:text-white font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                {t.fgColor2}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={design.dotsColor2 || '#4F46E5'}
                  onChange={(e) => update('dotsColor2', e.target.value)}
                  className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer p-0.5 bg-white dark:bg-slate-800"
                />
                <input
                  type="text"
                  value={design.dotsColor2 || '#4F46E5'}
                  onChange={(e) => update('dotsColor2', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1 text-xs text-slate-900 dark:text-white font-mono"
                />
              </div>
            </div>
          </div>

          {/* Rotation Angle Slider for Linear */}
          {design.dotsGradientType === 'linear' && (
            <div>
              <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-400 mb-1 font-medium">
                <span>{t.gradientAngle}</span>
                <span>{design.dotsGradientRotation || 45}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="360"
                step="5"
                value={design.dotsGradientRotation || 45}
                onChange={(e) => update('dotsGradientRotation', Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>
          )}
        </div>
      )}

      {/* Background Color & Transparent Toggle */}
      <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
            {t.bgColor}
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer text-xs font-medium text-slate-600 dark:text-slate-400">
            <input
              type="checkbox"
              checked={Boolean(design.isTransparentBg)}
              onChange={(e) => update('isTransparentBg', e.target.checked)}
              className="w-3.5 h-3.5 rounded text-indigo-600 focus:ring-indigo-500"
            />
            <span>{t.transparentBg}</span>
          </label>
        </div>

        {!design.isTransparentBg && (
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={design.backgroundColor || '#ffffff'}
              onChange={(e) => update('backgroundColor', e.target.value)}
              className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer p-0.5 bg-white dark:bg-slate-800"
            />
            <input
              type="text"
              value={design.backgroundColor || '#ffffff'}
              onChange={(e) => update('backgroundColor', e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white font-mono"
            />
          </div>
        )}
      </div>
    </div>
  );
}
