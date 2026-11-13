import React, { useRef } from 'react';
import { Upload, Trash2, Image as ImageIcon, Sparkles, Circle, Square, Layers, ZoomIn, Maximize2 } from 'lucide-react';
import { PRESET_LOGOS, getLogoDataUri } from '../../utils/logoPresets';

const QUICK_COLORS = [
  { name: 'أبيض ناصع', hex: '#ffffff', border: 'border-slate-300' },
  { name: 'أسود فخم', hex: '#000000', border: 'border-black' },
  { name: 'وردي ناعم', hex: '#ffe4e6', border: 'border-rose-200' },
  { name: 'أزرق سماوي', hex: '#e0f2fe', border: 'border-sky-200' },
  { name: 'أصفر باستيل', hex: '#fef08a', border: 'border-yellow-200' },
  { name: 'نعناعي هادئ', hex: '#dcfce7', border: 'border-emerald-200' },
  { name: 'بنفسجي فاتح', hex: '#f3e8ff', border: 'border-purple-200' },
];

export default function LogoPanel({ design, onChange, t }) {
  const fileInputRef = useRef(null);
  const update = (f, v) => onChange({ ...design, [f]: v });

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      onChange({
        ...design,
        logo: event.target.result,
        logoBgStyle: design.logoBgStyle || 'sticker',
        logoBgColor: design.logoBgColor || '#ffffff',
        logoPadding: design.logoPadding !== undefined ? design.logoPadding : 12,
        logoShadow: design.logoShadow !== undefined ? design.logoShadow : true,
      });
    };
    reader.readAsDataURL(file);
  };

  const handleSelectPreset = (svg) => {
    const dataUri = getLogoDataUri(svg);
    update('logo', dataUri);
  };

  const handleClearLogo = () => {
    update('logo', null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const bgStyles = [
    { id: 'sticker', labelKey: 'styleSticker', icon: Sparkles },
    { id: 'rounded', labelKey: 'styleRounded', icon: Square },
    { id: 'circle', labelKey: 'styleCircle', icon: Circle },
    { id: 'none', labelKey: 'styleNone', icon: Layers },
  ];

  const currentPadding = design.logoPadding !== undefined ? design.logoPadding : 12;
  const currentScale = design.logoSize || 0.28;

  return (
    <div className="space-y-4">
      {/* Upload Button & Clear Action */}
      <div className="flex items-center gap-3">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileUpload}
          accept="image/png,image/jpeg,image/svg+xml,image/webp"
          className="hidden"
          id="custom-logo-upload"
        />
        <label
          htmlFor="custom-logo-upload"
          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed border-indigo-400 dark:border-indigo-600 bg-indigo-50/60 dark:bg-indigo-950/40 hover:bg-indigo-100/70 dark:hover:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-bold text-xs cursor-pointer transition-all shadow-xs"
        >
          <Upload className="w-4 h-4 text-indigo-500" />
          <span>{t.uploadCustomLogo}</span>
        </label>

        {design.logo && (
          <button
            type="button"
            onClick={handleClearLogo}
            className="p-3 rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 hover:bg-rose-100 transition-colors cursor-pointer"
            title={t.clearLogo}
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Preset Logos Grid */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
          {t.presetLogos}
        </label>
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
          {PRESET_LOGOS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectPreset(item.svg)}
              className="flex flex-col items-center justify-center p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400 dark:hover:border-indigo-600 hover:scale-105 transition-all cursor-pointer group shadow-2xs"
              title={item.name}
            >
              <div
                className="w-6 h-6 flex items-center justify-center"
                dangerouslySetInnerHTML={{ __html: item.svg }}
              />
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium truncate w-full text-center mt-1">
                {item.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Advanced Logo Controls when logo is active */}
      {design.logo && (
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-4">
          
          {/* 1. Sizing Slider (Smooth Continuous Scaling from 10% to 55%) */}
          <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
              <span className="flex items-center gap-1.5">
                <ZoomIn className="w-4 h-4 text-indigo-500" />
                <span>حجم الشعار واللوجو (صغير أو كبير):</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-xs font-bold font-mono">
                {Math.round(currentScale * 100)}%
              </span>
            </div>

            <input
              type="range"
              min="0.10"
              max="0.55"
              step="0.01"
              value={currentScale}
              onChange={(e) => update('logoSize', parseFloat(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer h-2 bg-slate-200 dark:bg-slate-700 rounded-lg"
            />

            {/* Quick Sizing Buttons */}
            <div className="flex items-center gap-1.5 pt-1">
              {[
                { label: 'صغير (18%)', val: 0.18 },
                { label: 'متوسط (28%)', val: 0.28 },
                { label: 'كبير (38%)', val: 0.38 },
                { label: 'كبير جداً (48%)', val: 0.48 },
              ].map((btn) => (
                <button
                  key={btn.val}
                  type="button"
                  onClick={() => update('logoSize', btn.val)}
                  className={`flex-1 py-1 text-[11px] font-semibold rounded-lg border transition-all cursor-pointer ${
                    Math.abs(currentScale - btn.val) < 0.03
                      ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 font-bold'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Logo Background Layer Style */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
              {t.logoBgStyle}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {bgStyles.map(({ id, labelKey, icon: Icon }) => {
                const isSelected = (design.logoBgStyle || 'sticker') === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => update('logoBgStyle', id)}
                    className={`flex items-center gap-1.5 p-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 ring-1 ring-indigo-500'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{t[labelKey]}</span>
                  </button>
                );
              })}
            </div>

            {/* Sticker Contour Hint */}
            {(design.logoBgStyle || 'sticker') === 'sticker' && (
              <div className="p-2.5 rounded-lg bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/40 text-[11px] text-indigo-900 dark:text-indigo-300 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-500 shrink-0" />
                <span>{t.logoStickerHint}</span>
              </div>
            )}
          </div>

          {/* 3. Layer Properties (Color, Thickness, Shadow) if background layer is active */}
          {(design.logoBgStyle || 'sticker') !== 'none' && (
            <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3.5 shadow-2xs">
              
              {/* Color of the Layer */}
              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5">
                  {t.logoBgColor}:
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  {/* Quick Color Swatches */}
                  {QUICK_COLORS.map((c) => (
                    <button
                      key={c.hex}
                      type="button"
                      onClick={() => update('logoBgColor', c.hex)}
                      className={`w-7 h-7 rounded-full border-2 transition-transform hover:scale-110 shadow-xs cursor-pointer ${
                        (design.logoBgColor || '#ffffff').toLowerCase() === c.hex.toLowerCase()
                          ? 'ring-2 ring-indigo-500 ring-offset-2 scale-110 border-indigo-500'
                          : c.border
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    />
                  ))}

                  <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-1" />

                  {/* Custom Color Input */}
                  <div className="flex items-center gap-1.5 flex-1 min-w-[120px]">
                    <input
                      type="color"
                      value={design.logoBgColor || '#ffffff'}
                      onChange={(e) => update('logoBgColor', e.target.value)}
                      className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer p-0.5 bg-white dark:bg-slate-800"
                    />
                    <input
                      type="text"
                      value={design.logoBgColor || '#ffffff'}
                      onChange={(e) => update('logoBgColor', e.target.value)}
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1 text-xs text-slate-900 dark:text-white font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Layer Thickness / Width (رفيع أو عريض) */}
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5">
                  <span className="flex items-center gap-1.5">
                    <Maximize2 className="w-3.5 h-3.5 text-indigo-500" />
                    <span>سُمك وعرض الطبقة (رفيع أو عريض):</span>
                  </span>
                  <span className="font-mono text-indigo-600 dark:text-indigo-400 font-bold text-xs">
                    {currentPadding} بكسل
                  </span>
                </div>

                <input
                  type="range"
                  min="1"
                  max="40"
                  step="1"
                  value={currentPadding}
                  onChange={(e) => update('logoPadding', parseInt(e.target.value, 10))}
                  className="w-full accent-indigo-600 cursor-pointer h-2 bg-slate-200 dark:bg-slate-700 rounded-lg"
                />

                {/* Quick Thickness Buttons */}
                <div className="grid grid-cols-5 gap-1.5 pt-1">
                  {[
                    { label: 'رفيع جداً (3px)', val: 3 },
                    { label: 'رفيع (7px)', val: 7 },
                    { label: 'متوسط (14px)', val: 14 },
                    { label: 'عريض (22px)', val: 22 },
                    { label: 'عريض جداً (32px)', val: 32 },
                  ].map((btn) => (
                    <button
                      key={btn.val}
                      type="button"
                      onClick={() => update('logoPadding', btn.val)}
                      className={`py-1 px-1 text-[10px] font-semibold rounded-lg border text-center transition-all cursor-pointer ${
                        currentPadding === btn.val
                          ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 font-bold'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Shadow and Clear Behind Logo Toggles */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={design.logoShadow !== undefined ? design.logoShadow : true}
                    onChange={(e) => update('logoShadow', e.target.checked)}
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>{t.logoShadow}</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={Boolean(design.hideBackgroundDots)}
                    onChange={(e) => update('hideBackgroundDots', e.target.checked)}
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>{t.removeBgBehindLogo}</span>
                </label>
              </div>

            </div>
          )}

        </div>
      )}
    </div>
  );
}
