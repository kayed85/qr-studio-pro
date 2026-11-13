import React from 'react';
import { Link2 } from 'lucide-react';

export default function UrlForm({ data, onChange, t }) {
  return (
    <div className="space-y-3">
      <label className="block text-sm font-semibold text-slate-800 dark:text-slate-200">
        {t.urlLabel}
      </label>
      <div className="relative rounded-xl shadow-xs">
        <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3.5 text-slate-400">
          <Link2 className="w-5 h-5 text-indigo-500" />
        </div>
        <input
          type="url"
          value={data.url || ''}
          onChange={(e) => onChange({ ...data, url: e.target.value })}
          placeholder={t.urlPlaceholder}
          className="block w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 ps-11 pe-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        />
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        أدخل الرابط الكامل متضمناً https:// أو ببساطة اكتب اسم النطاق
      </p>
    </div>
  );
}
