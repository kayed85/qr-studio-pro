import React from 'react';
import { MessageCircle, MessageSquare } from 'lucide-react';

export default function WhatsappForm({ data, onChange, t }) {
  const update = (field, val) => onChange({ ...data, [field]: val });

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
          {t.waPhone} *
        </label>
        <div className="relative">
          <MessageCircle className="w-4 h-4 text-green-500 absolute start-3 top-3" />
          <input
            type="tel"
            value={data.waPhone || ''}
            onChange={(e) => update('waPhone', e.target.value)}
            placeholder="966501234567"
            dir="ltr"
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 ps-9 pe-3 py-2.5 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
          {t.waMessage}
        </label>
        <div className="relative">
          <textarea
            rows={3}
            value={data.waMessage || ''}
            onChange={(e) => update('waMessage', e.target.value)}
            placeholder="مرحباً! أود الاستفسار عن خدماتكم..."
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>
    </div>
  );
}
