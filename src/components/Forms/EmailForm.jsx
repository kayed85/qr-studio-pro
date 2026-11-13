import React from 'react';
import { Mail, Tag, AlignLeft } from 'lucide-react';

export default function EmailForm({ data, onChange, t }) {
  const update = (field, val) => onChange({ ...data, [field]: val });

  return (
    <div className="space-y-3">
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
          {t.emailTo} *
        </label>
        <div className="relative">
          <Mail className="w-4 h-4 text-slate-400 absolute start-3 top-3" />
          <input
            type="email"
            value={data.emailTo || ''}
            onChange={(e) => update('emailTo', e.target.value)}
            placeholder="contact@company.com"
            dir="ltr"
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 ps-9 pe-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
          {t.emailSubject}
        </label>
        <div className="relative">
          <Tag className="w-4 h-4 text-slate-400 absolute start-3 top-3" />
          <input
            type="text"
            value={data.emailSubject || ''}
            onChange={(e) => update('emailSubject', e.target.value)}
            placeholder="طلب عرض سعر"
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 ps-9 pe-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
          {t.emailBody}
        </label>
        <textarea
          rows={3}
          value={data.emailBody || ''}
          onChange={(e) => update('emailBody', e.target.value)}
          placeholder="نص الرسالة..."
          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-2.5 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
      </div>
    </div>
  );
}
