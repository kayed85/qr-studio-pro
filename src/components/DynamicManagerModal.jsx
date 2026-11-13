import React, { useState } from 'react';
import { 
  X, 
  BarChart3, 
  Plus, 
  ExternalLink, 
  Edit3, 
  Trash2, 
  Copy, 
  Check, 
  Smartphone, 
  Clock, 
  Globe, 
  Zap, 
  ArrowRight,
  TrendingUp,
  RefreshCw
} from 'lucide-react';

export default function DynamicManagerModal({
  isOpen,
  onClose,
  dynamicCodes,
  onRefresh,
  onCreateDynamic,
  onUpdateDynamic,
  onDeleteDynamic,
  onLoadDynamicIntoEditor,
  serverInfo,
  t
}) {
  const [showCreate, setShowCreate] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTargetUrl, setNewTargetUrl] = useState('');
  const [newSlug, setNewSlug] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editUrl, setEditUrl] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [selectedLogsCode, setSelectedLogsCode] = useState(null);

  if (!isOpen) return null;

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newTargetUrl) return;
    await onCreateDynamic({
      title: newTitle || 'Dynamic Code',
      targetUrl: newTargetUrl,
      customSlug: newSlug.trim() || undefined
    });
    setNewTitle('');
    setNewTargetUrl('');
    setNewSlug('');
    setShowCreate(false);
  };

  const handleSaveEdit = async (id) => {
    if (!editUrl) return;
    await onUpdateDynamic(id, { targetUrl: editUrl });
    setEditingId(null);
    setEditUrl('');
  };

  const copyShortUrl = (shortUrl, id) => {
    navigator.clipboard.writeText(shortUrl);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="w-full max-w-4xl bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col max-h-[88vh] overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shadow-xs">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  {t.dynamicTitle}
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                  {t.activeStatus}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.dynamicHelp}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onRefresh}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="تحديث البيانات"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setShowCreate(!showCreate)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-xs transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>إنشاء كود ديناميكي جديد</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Create Dynamic Code Form Banner */}
        {showCreate && (
          <form onSubmit={handleCreate} className="p-5 bg-indigo-50/50 dark:bg-indigo-950/20 border-b border-indigo-100 dark:border-indigo-900/40 space-y-3">
            <h4 className="text-xs font-bold text-indigo-900 dark:text-indigo-300">
              إنشاء رابط تحويل ديناميكي جديد
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  عنوان أو اسم الرمز
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="حملة الصيف 2026"
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  الرابط المستهدف (Destination URL) *
                </label>
                <input
                  type="url"
                  required
                  value={newTargetUrl}
                  onChange={(e) => setNewTargetUrl(e.target.value)}
                  placeholder="https://mysite.com/summer-sale"
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  معرّف مخصص للرابط (Slug اختياري)
                </label>
                <input
                  type="text"
                  value={newSlug}
                  onChange={(e) => setNewSlug(e.target.value)}
                  placeholder="summer26"
                  dir="ltr"
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowCreate(false)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100"
              >
                إلغاء
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-xs"
              >
                توليد الكود الديناميكي
              </button>
            </div>
          </form>
        )}

        {/* Dynamic List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {(!dynamicCodes || dynamicCodes.length === 0) ? (
            <div className="text-center py-12 text-slate-400">
              <Zap className="w-12 h-12 mx-auto mb-2 opacity-30 text-indigo-500" />
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                لا توجد رموز ديناميكية بعد
              </p>
              <p className="text-xs text-slate-400 mt-1">
                اضغط على "إنشاء كود ديناميكي جديد" للبدء في تتبع وتعديل الروابط
              </p>
            </div>
          ) : (
            dynamicCodes.map((code) => {
              const shortUrl = `${serverInfo?.baseUrl || 'http://localhost:3001'}/r/${code.id}`;
              const isEditing = editingId === code.id;

              return (
                <div
                  key={code.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 shadow-2xs space-y-3"
                >
                  {/* Top line: title, scans count, actions */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900 dark:text-white">
                        {code.title}
                      </span>
                      <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        /r/{code.id}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 text-xs font-bold border border-emerald-200 dark:border-emerald-800/80">
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>{code.scans || 0} مسحة</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedLogsCode(code)}
                        className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline font-semibold"
                      >
                        سجل المسحات
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onLoadDynamicIntoEditor(code);
                          onClose();
                        }}
                        className="text-xs text-slate-600 dark:text-slate-300 hover:text-indigo-600 font-semibold px-2 py-1 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-50"
                      >
                        فتح بالباركود
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeleteDynamic(code.id)}
                        className="text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 p-1 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Short Link copy row */}
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-slate-500 shrink-0 font-medium">الرابط المختصر:</span>
                    <a
                      href={shortUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-indigo-600 dark:text-indigo-400 hover:underline truncate"
                      dir="ltr"
                    >
                      {shortUrl}
                    </a>
                    <button
                      type="button"
                      onClick={() => copyShortUrl(shortUrl, code.id)}
                      className="p-1 rounded text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                      title="نسخ الرابط"
                    >
                      {copiedId === code.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  {/* Target URL row (Editable!) */}
                  <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold text-slate-700 dark:text-slate-300">
                        الرابط المستهدف الفعلي (Destination):
                      </span>
                      {!isEditing && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(code.id);
                            setEditUrl(code.targetUrl);
                          }}
                          className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:underline font-bold"
                        >
                          <Edit3 className="w-3 h-3" />
                          <span>تعديل الرابط الآن</span>
                        </button>
                      )}
                    </div>

                    {isEditing ? (
                      <div className="flex items-center gap-2 mt-2">
                        <input
                          type="url"
                          value={editUrl}
                          onChange={(e) => setEditUrl(e.target.value)}
                          className="flex-1 rounded-lg border border-indigo-400 dark:border-indigo-600 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-900 dark:text-white font-mono"
                          dir="ltr"
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveEdit(code.id)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
                        >
                          حفظ
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-600"
                        >
                          إلغاء
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 font-mono text-xs text-slate-600 dark:text-slate-300 truncate" dir="ltr">
                        <ArrowRight className="w-3 h-3 text-slate-400 shrink-0" />
                        <span className="truncate">{code.targetUrl}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Scan Logs Modal / Overlay */}
        {selectedLogsCode && (
          <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
            <div className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-5 space-y-4 max-h-[80vh] flex flex-col">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                    سجل مسحات: {selectedLogsCode.title}
                  </h4>
                  <p className="text-xs text-slate-500">
                    إجمالي المسحات: {selectedLogsCode.scans || 0}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedLogsCode(null)}
                  className="p-1 rounded text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-2">
                {(!selectedLogsCode.scanLogs || selectedLogsCode.scanLogs.length === 0) ? (
                  <p className="text-center py-8 text-xs text-slate-400">
                    لم يتم تسجيل أي مسحات لهذا الباركود حتى الآن.
                  </p>
                ) : (
                  selectedLogsCode.scanLogs.map((log, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-xs"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-200">
                          <Smartphone className="w-3.5 h-3.5 text-indigo-500" />
                          <span>{log.device} ({log.browser})</span>
                        </div>
                        <span className="text-[11px] text-slate-400 font-mono">IP: {log.ip}</span>
                      </div>
                      <div className="text-end text-[11px] text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{new Date(log.timestamp).toLocaleString()}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
