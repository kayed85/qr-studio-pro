import React, { useState } from 'react';
import { X, Layers, Download, Check, AlertCircle, Sparkles } from 'lucide-react';
import JSZip from 'jszip';
import { createQRInstance, renderQRWithFrame } from '../utils/qrRenderer';

export default function BatchModal({ isOpen, onClose, design, frameConfig, t }) {
  const [inputLines, setInputLines] = useState('');
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  if (!isOpen) return null;

  const handleGenerateZip = async () => {
    const lines = inputLines
      .split('\n')
      .map(l => l.trim())
      .filter(Boolean);

    if (lines.length === 0) return;

    setProcessing(true);
    setProgress(0);

    const zip = new JSZip();

    try {
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        let url = line;
        if (!/^https?:\/\//i.test(url) && !url.includes(':')) {
          url = 'https://' + url;
        }

        const qr = createQRInstance({
          data: url,
          width: 1000,
          height: 1000,
          margin: 30,
          dotsType: design.dotsType,
          dotsColorType: design.dotsColorType,
          dotsColor: design.dotsColor,
          dotsColor2: design.dotsColor2,
          dotsGradientType: design.dotsGradientType,
          dotsGradientRotation: design.dotsGradientRotation,
          cornersSquareType: design.cornersSquareType,
          cornersSquareColor: design.hasCustomEyeColors ? design.cornersSquareColor : design.dotsColor,
          cornersDotType: design.cornersDotType,
          cornersDotColor: design.hasCustomEyeColors ? design.cornersDotColor : design.dotsColor,
          backgroundColor: design.backgroundColor,
          isTransparentBg: design.isTransparentBg,
          logo: design.logo,
          logoSize: design.logoSize,
          logoMargin: 12,
          hideBackgroundDots: design.hideBackgroundDots,
          errorCorrectionLevel: 'Q'
        });

        const canvas = await renderQRWithFrame(qr, frameConfig, 1000, design);
        const dataUrl = canvas.toDataURL('image/png');
        const base64Data = dataUrl.replace(/^data:image\/png;base64,/, '');

        // Safe filename
        const safeName = `qr_${i + 1}_${line.replace(/[^a-zA-Z0-9_-]/g, '_').substring(0, 30)}.png`;
        zip.file(safeName, base64Data, { base64: true });

        setProgress(Math.round(((i + 1) / lines.length) * 100));
      }

      const content = await zip.generateAsync({ type: 'blob' });
      const downloadLink = document.createElement('a');
      downloadLink.href = URL.createObjectURL(content);
      downloadLink.download = `batch_qrcodes_${Date.now()}.zip`;
      downloadLink.click();
    } catch (err) {
      console.error('Batch error:', err);
    } finally {
      setProcessing(false);
      setProgress(0);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col max-h-[85vh] overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                {t.batchTitle}
              </h3>
              <p className="text-xs text-slate-500">
                {t.batchHelp}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 flex-1 overflow-y-auto">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              الصق الروابط هنا (رابط واحد في كل سطر):
            </label>
            <textarea
              rows={8}
              value={inputLines}
              onChange={(e) => setInputLines(e.target.value)}
              placeholder={t.batchPlaceholder}
              dir="ltr"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 text-xs text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          {processing && (
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-purple-600 dark:text-purple-400">
                <span>{t.processingBatch}</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-purple-600 to-indigo-600 transition-all duration-200"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          <div className="p-3.5 rounded-xl bg-purple-50/60 dark:bg-purple-950/30 border border-purple-100 dark:border-purple-900/40 text-xs text-purple-900 dark:text-purple-300 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-500 shrink-0" />
            <span>
              جميع الرموز سيتم توليدها تلقائياً بدقة عالية (1000px) وباستخدام نفس الألوان والشعار والإطار الحالي الذي اخترته!
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 px-6 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2 bg-slate-50/50 dark:bg-slate-900/50">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100"
          >
            إغلاق
          </button>
          <button
            type="button"
            disabled={processing || !inputLines.trim()}
            onClick={handleGenerateZip}
            className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-500/20 flex items-center gap-2 disabled:opacity-50 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{t.generateAndDownloadZip}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
