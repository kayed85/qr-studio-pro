import React, { useEffect, useRef, useState } from 'react';
import { 
  Download, 
  Copy, 
  Check, 
  Printer, 
  Bookmark, 
  Settings2, 
  FileText, 
  Image as ImageIcon, 
  Sliders,
  ChevronDown,
  Layers,
  Sparkles,
  Zap,
  Info
} from 'lucide-react';
import { 
  createQRInstance, 
  renderQRWithFrame, 
  downloadCanvasAsPNG, 
  downloadCanvasAsWebP, 
  exportCanvasAsPDF, 
  copyCanvasToClipboard 
} from '../utils/qrRenderer';

export default function QRPreview({
  payload,
  design,
  frameConfig,
  isDynamic,
  setIsDynamic,
  dynamicData,
  onSaveToLibrary,
  t
}) {
  const containerRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [exportRes, setExportRes] = useState(2000); // 2000px default high quality
  const [showResMenu, setShowResMenu] = useState(false);
  const [errorCorrection, setErrorCorrection] = useState('Q');

  // The actual URL/payload encoded in the QR code:
  // If dynamic, use shortUrl if available, otherwise fallback to payload
  const effectiveData = isDynamic && dynamicData?.shortUrl 
    ? dynamicData.shortUrl 
    : payload;

  // Real-time preview rendering
  useEffect(() => {
    let isCancelled = false;

    async function updatePreview() {
      if (!containerRef.current) return;

      const qrInstance = createQRInstance({
        data: effectiveData,
        width: 320,
        height: 320,
        margin: 10,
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
        logoMargin: design.logoMargin,
        hideBackgroundDots: design.hideBackgroundDots,
        errorCorrectionLevel: errorCorrection
      });

      try {
        const framedCanvas = await renderQRWithFrame(qrInstance, frameConfig, 340, design);
        if (isCancelled || !containerRef.current) return;

        containerRef.current.innerHTML = '';
        framedCanvas.className = 'max-w-full h-auto drop-shadow-md rounded-xl transition-all';
        containerRef.current.appendChild(framedCanvas);
      } catch (err) {
        console.error('Preview render error:', err);
      }
    }

    updatePreview();
    return () => {
      isCancelled = true;
    };
  }, [effectiveData, design, frameConfig, errorCorrection]);

  // High-Resolution Export Handler
  const handleExport = async (format) => {
    setDownloading(true);
    try {
      // Create high-res instance for final export
      const qrInstance = createQRInstance({
        data: effectiveData,
        width: exportRes,
        height: exportRes,
        margin: Math.round(exportRes * 0.03),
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
        logoMargin: Math.round(exportRes * 0.015),
        hideBackgroundDots: design.hideBackgroundDots,
        errorCorrectionLevel: errorCorrection
      });

      if (format === 'svg') {
        // Direct SVG export
        await qrInstance.download({ name: 'qrcode', extension: 'svg' });
      } else {
        const fullCanvas = await renderQRWithFrame(qrInstance, frameConfig, exportRes, design);
        if (format === 'png') {
          downloadCanvasAsPNG(fullCanvas, 'qrcode-highres.png');
        } else if (format === 'webp') {
          downloadCanvasAsWebP(fullCanvas, 'qrcode.webp');
        } else if (format === 'pdf') {
          exportCanvasAsPDF(fullCanvas, frameConfig.type !== 'none' ? frameConfig.text : 'QR Code');
        }
      }
    } catch (err) {
      console.error('Export error:', err);
    } finally {
      setDownloading(false);
    }
  };

  // Copy Image to Clipboard
  const handleCopy = async () => {
    try {
      const qrInstance = createQRInstance({
        data: effectiveData,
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
        errorCorrectionLevel: errorCorrection
      });

      const fullCanvas = await renderQRWithFrame(qrInstance, frameConfig, 1000, design);
      await copyCanvasToClipboard(fullCanvas);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Copy failed:', err);
    }
  };

  // Direct Browser Print
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm sticky top-20">
      
      {/* Dynamic / Static Switcher Pill */}
      <div className="mb-5 flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
        <button
          type="button"
          onClick={() => setIsDynamic(false)}
          className={`flex-1 py-1.5 px-3 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            !isDynamic
              ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Zap className="w-3.5 h-3.5" />
          <span>{t.staticQR}</span>
        </button>
        <button
          type="button"
          onClick={() => setIsDynamic(true)}
          className={`flex-1 py-1.5 px-3 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            isDynamic
              ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>{t.dynamicQR.split(' ')[0]} (تتبع وتعديل)</span>
        </button>
      </div>

      {isDynamic && (
        <div className="mb-4 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-800 dark:text-amber-300 flex items-start gap-2">
          <Info className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
          <div>
            <p className="font-semibold">{t.dynamicTitle}</p>
            <p className="text-[11px] opacity-90 mt-0.5">{t.dynamicDesc}</p>
          </div>
        </div>
      )}

      {/* Main QR Display Canvas Container */}
      <div 
        id="printable-qr-area"
        className={`flex flex-col items-center justify-center p-6 rounded-2xl border border-slate-100 dark:border-slate-800 min-h-[350px] relative overflow-hidden transition-all ${
          design.isTransparentBg && frameConfig.type === 'none'
            ? 'bg-[linear-gradient(45deg,#e2e8f0_25%,transparent_25%),linear-gradient(-45deg,#e2e8f0_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#e2e8f0_75%),linear-gradient(-45deg,transparent_75%,#e2e8f0_75%)] bg-[size:16px_16px] bg-[position:0_0,0_8px,8px_-8px,-8px_0px] dark:bg-[linear-gradient(45deg,#1e293b_25%,transparent_25%),linear-gradient(-45deg,#1e293b_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#1e293b_75%),linear-gradient(-45deg,transparent_75%,#1e293b_75%)]'
            : 'bg-slate-50 dark:bg-slate-950'
        }`}
      >
        <div ref={containerRef} className="flex items-center justify-center" />
        {design.isTransparentBg && frameConfig.type === 'none' && (
          <span className="mt-3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300">
            خلفية شفافة مفعلة (Transparent)
          </span>
        )}
      </div>

      {/* Quick Action Buttons (Copy, Print, Save) */}
      <div className="grid grid-cols-3 gap-2 mt-4">
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              <span className="text-emerald-600 dark:text-emerald-400">{t.copied}</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-slate-500" />
              <span>{t.copyImage}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handlePrint}
          className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5 text-slate-500" />
          <span>{t.print}</span>
        </button>

        <button
          type="button"
          onClick={onSaveToLibrary}
          className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/60 dark:bg-emerald-950/40 hover:bg-emerald-100 text-xs font-semibold text-emerald-700 dark:text-emerald-300 transition-colors cursor-pointer"
        >
          <Bookmark className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>{t.saveToLibrary}</span>
        </button>
      </div>

      {/* Resolution & Quality Selector */}
      <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 font-medium">
          <Sliders className="w-3.5 h-3.5" />
          <span>{t.resolution}:</span>
        </div>
        <select
          value={exportRes}
          onChange={(e) => setExportRes(Number(e.target.value))}
          className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2 py-1 text-xs font-bold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        >
          <option value="500">500 px (للهاتف والشاشة)</option>
          <option value="1000">1000 px (جودة عالية)</option>
          <option value="2000">2000 px (طباعة ملونة قياسية)</option>
          <option value="4000">4000 px (Ultra HD 300 DPI)</option>
        </select>
      </div>

      {/* Error Correction Setting */}
      <div className="mt-2 flex items-center justify-between text-xs">
        <span className="text-slate-500 dark:text-slate-400 font-medium">
          {t.errorCorrection}:
        </span>
        <select
          value={errorCorrection}
          onChange={(e) => setErrorCorrection(e.target.value)}
          className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2 py-1 text-xs font-bold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        >
          <option value="L">{t.errorLow}</option>
          <option value="M">{t.errorMedium}</option>
          <option value="Q">{t.errorQuartile}</option>
          <option value="H">{t.errorHigh}</option>
        </select>
      </div>

      {/* Primary Download Buttons */}
      <div className="mt-5 space-y-2">
        <button
          type="button"
          disabled={downloading}
          onClick={() => handleExport('png')}
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-sm shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
        >
          <Download className="w-4 h-4" />
          <span>{downloading ? 'جاري التصدير...' : t.exportPNG}</span>
        </button>

        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            disabled={downloading}
            onClick={() => handleExport('svg')}
            className="py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700/60 font-semibold text-xs text-slate-800 dark:text-slate-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            title="فيكتور للمطابع وبطاقات الأعمال"
          >
            <Layers className="w-3.5 h-3.5 text-indigo-500" />
            <span>SVG (فيكتور)</span>
          </button>

          <button
            type="button"
            disabled={downloading}
            onClick={() => handleExport('pdf')}
            className="py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700/60 font-semibold text-xs text-slate-800 dark:text-slate-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-rose-500" />
            <span>PDF (مستند)</span>
          </button>

          <button
            type="button"
            disabled={downloading}
            onClick={() => handleExport('webp')}
            className="py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700/60 font-semibold text-xs text-slate-800 dark:text-slate-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <ImageIcon className="w-3.5 h-3.5 text-sky-500" />
            <span>WebP (خفيف)</span>
          </button>
        </div>
      </div>

    </div>
  );
}
