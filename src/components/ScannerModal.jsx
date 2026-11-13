import React, { useState, useRef } from 'react';
import { X, ScanLine, Upload, CheckCircle2, AlertTriangle, ExternalLink, Copy, Check } from 'lucide-react';
import jsQR from 'jsqr';

export default function ScannerModal({ isOpen, onClose, t }) {
  const [scanResult, setScanResult] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setScanning(true);
    setErrorMsg(null);
    setScanResult(null);

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height, {
          inversionAttempts: 'dontInvert',
        });

        if (code && code.data) {
          setScanResult(code.data);
        } else {
          // Retry with attemptBoth
          const codeRetry = jsQR(imageData.data, imageData.width, imageData.height, {
            inversionAttempts: 'attemptBoth',
          });
          if (codeRetry && codeRetry.data) {
            setScanResult(codeRetry.data);
          } else {
            setErrorMsg('لم يتم العثور على رمز QR واضح في الصورة. يرجى التأكد من وضوح الصورة وتجربة صورة أخرى.');
          }
        }
        setScanning(false);
      };
      img.onerror = () => {
        setErrorMsg('فشل تحميل الصورة المحددة.');
        setScanning(false);
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const copyResult = () => {
    if (!scanResult) return;
    navigator.clipboard.writeText(scanResult);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isUrl = scanResult && /^https?:\/\//i.test(scanResult.trim());

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center">
              <ScanLine className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                {t.scannerTitle}
              </h3>
              <p className="text-xs text-slate-500">
                {t.scannerHelp}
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

        {/* Body */}
        <div className="p-6 space-y-4">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
            id="qr-tester-file"
          />

          <label
            htmlFor="qr-tester-file"
            className="flex flex-col items-center justify-center p-8 rounded-2xl border-2 border-dashed border-sky-300 dark:border-sky-800 bg-sky-50/40 dark:bg-sky-950/20 hover:bg-sky-50 dark:hover:bg-sky-950/40 cursor-pointer transition-colors text-center"
          >
            <Upload className="w-10 h-10 text-sky-500 mb-2" />
            <span className="font-bold text-sm text-slate-800 dark:text-slate-200">
              {t.uploadToScan}
            </span>
            <span className="text-xs text-slate-400 mt-1">
              اسحب وأفلت صورة الباركود هنا أو انقر للاختيار من جهازك
            </span>
          </label>

          {scanning && (
            <div className="text-center py-3 text-xs font-semibold text-sky-600 animate-pulse">
              جاري فحص وقراءة الباركود...
            </div>
          )}

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500" />
              <span>{errorMsg}</span>
            </div>
          )}

          {scanResult && (
            <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-3">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-bold text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>{t.scanSuccess}</span>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  {t.scanResult}
                </label>
                <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-900/60 font-mono text-xs text-slate-800 dark:text-slate-200 break-all select-all max-h-36 overflow-y-auto" dir="ltr">
                  {scanResult}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={copyResult}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? t.copied : 'نسخ المحتوى'}</span>
                </button>

                {isUrl && (
                  <a
                    href={scanResult}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300 font-semibold text-xs hover:bg-emerald-100 dark:hover:bg-emerald-950"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>فتح الرابط</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
