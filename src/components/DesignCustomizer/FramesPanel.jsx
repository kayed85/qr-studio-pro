import React from 'react';
import { LayoutTemplate, MessageSquare, Smartphone, Shield, Square } from 'lucide-react';

const FRAMES = [
  { id: 'none', labelKey: 'noFrame', icon: Square },
  { id: 'bottom', labelKey: 'frameScanMeBottom', icon: LayoutTemplate },
  { id: 'top', labelKey: 'frameScanMeTop', icon: LayoutTemplate },
  { id: 'badge', labelKey: 'frameBadge', icon: Shield },
  { id: 'border', labelKey: 'frameBorder', icon: Square },
  { id: 'bubble', labelKey: 'frameBubble', icon: MessageSquare },
];

export default function FramesPanel({ frameConfig, onChange, t }) {
  const update = (f, v) => onChange({ ...frameConfig, [f]: v });

  return (
    <div className="space-y-4">
      {/* Frame Selectors */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {FRAMES.map(({ id, labelKey, icon: Icon }) => {
          const isSelected = frameConfig.type === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => update('type', id)}
              className={`flex items-center gap-2 p-2.5 rounded-xl border text-start transition-all cursor-pointer ${
                isSelected
                  ? 'border-indigo-600 bg-indigo-50/80 dark:bg-indigo-950/60 ring-2 ring-indigo-500/20'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}>
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold truncate text-slate-800 dark:text-slate-200">
                {t[labelKey]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Frame Customization when a frame is chosen */}
      {frameConfig.type !== 'none' && (
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              {t.frameText}
            </label>
            <input
              type="text"
              value={frameConfig.text || ''}
              onChange={(e) => update('text', e.target.value)}
              placeholder={t.scanMeDefault}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-medium"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {t.frameColor}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={frameConfig.bgColor || '#000000'}
                  onChange={(e) => update('bgColor', e.target.value)}
                  className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer p-0.5 bg-white dark:bg-slate-800"
                />
                <input
                  type="text"
                  value={frameConfig.bgColor || '#000000'}
                  onChange={(e) => update('bgColor', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-900 dark:text-white font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {t.frameTextColor}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={frameConfig.textColor || '#ffffff'}
                  onChange={(e) => update('textColor', e.target.value)}
                  className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer p-0.5 bg-white dark:bg-slate-800"
                />
                <input
                  type="text"
                  value={frameConfig.textColor || '#ffffff'}
                  onChange={(e) => update('textColor', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-900 dark:text-white font-mono"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
