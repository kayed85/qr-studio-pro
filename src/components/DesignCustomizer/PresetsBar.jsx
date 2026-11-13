import React from 'react';
import { Sparkles } from 'lucide-react';

export const PRESET_THEMES = [
  {
    id: 'default',
    nameKey: 'presetDefault',
    bg: 'from-slate-900 to-slate-800',
    apply: {
      dotsType: 'square',
      dotsColorType: 'single',
      dotsColor: '#000000',
      backgroundColor: '#ffffff',
      isTransparentBg: false,
      cornersSquareType: 'square',
      cornersDotType: 'square',
      hasCustomEyeColors: false,
    }
  },
  {
    id: 'ocean',
    nameKey: 'presetOcean',
    bg: 'from-blue-600 to-cyan-400',
    apply: {
      dotsType: 'rounded',
      dotsColorType: 'gradient',
      dotsColor: '#1d4ed8',
      dotsColor2: '#06b6d4',
      dotsGradientType: 'linear',
      dotsGradientRotation: 45,
      backgroundColor: '#ffffff',
      isTransparentBg: false,
      cornersSquareType: 'extra-rounded',
      cornersDotType: 'dot',
      hasCustomEyeColors: true,
      cornersSquareColor: '#1d4ed8',
      cornersDotColor: '#06b6d4',
    }
  },
  {
    id: 'emerald',
    nameKey: 'presetEmerald',
    bg: 'from-emerald-700 to-teal-500',
    apply: {
      dotsType: 'classy',
      dotsColorType: 'gradient',
      dotsColor: '#064e3b',
      dotsColor2: '#059669',
      dotsGradientType: 'linear',
      dotsGradientRotation: 90,
      backgroundColor: '#ffffff',
      isTransparentBg: false,
      cornersSquareType: 'extra-rounded',
      cornersDotType: 'dot',
      hasCustomEyeColors: true,
      cornersSquareColor: '#064e3b',
      cornersDotColor: '#047857',
    }
  },
  {
    id: 'sunset',
    nameKey: 'presetSunset',
    bg: 'from-rose-500 to-amber-500',
    apply: {
      dotsType: 'classy-rounded',
      dotsColorType: 'gradient',
      dotsColor: '#e11d48',
      dotsColor2: '#f59e0b',
      dotsGradientType: 'linear',
      dotsGradientRotation: 45,
      backgroundColor: '#ffffff',
      isTransparentBg: false,
      cornersSquareType: 'extra-rounded',
      cornersDotType: 'dot',
      hasCustomEyeColors: true,
      cornersSquareColor: '#be123c',
      cornersDotColor: '#f59e0b',
    }
  },
  {
    id: 'cyberpunk',
    nameKey: 'presetCyberpunk',
    bg: 'from-purple-600 to-pink-500',
    apply: {
      dotsType: 'dots',
      dotsColorType: 'gradient',
      dotsColor: '#7c3aed',
      dotsColor2: '#ec4899',
      dotsGradientType: 'linear',
      dotsGradientRotation: 135,
      backgroundColor: '#ffffff',
      isTransparentBg: false,
      cornersSquareType: 'dot',
      cornersDotType: 'dot',
      hasCustomEyeColors: true,
      cornersSquareColor: '#7c3aed',
      cornersDotColor: '#ec4899',
    }
  },
  {
    id: 'minimal',
    nameKey: 'presetMinimal',
    bg: 'from-slate-700 to-slate-600',
    apply: {
      dotsType: 'extra-rounded',
      dotsColorType: 'single',
      dotsColor: '#334155',
      backgroundColor: '#ffffff',
      isTransparentBg: false,
      cornersSquareType: 'extra-rounded',
      cornersDotType: 'square',
      hasCustomEyeColors: false,
    }
  }
];

export default function PresetsBar({ onSelectPreset, t }) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
      <div className="flex items-center gap-1 text-xs font-bold text-slate-500 shrink-0 ps-1">
        <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
        <span>{t.designPresets}</span>
      </div>
      {PRESET_THEMES.map((theme) => (
        <button
          key={theme.id}
          type="button"
          onClick={() => onSelectPreset(theme.apply)}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400 dark:hover:border-indigo-600 shrink-0 transition-all cursor-pointer shadow-2xs group"
        >
          <span className={`w-3 h-3 rounded-full bg-gradient-to-tr ${theme.bg} shrink-0 group-hover:scale-110 transition-transform`} />
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            {t[theme.nameKey]}
          </span>
        </button>
      ))}
    </div>
  );
}
