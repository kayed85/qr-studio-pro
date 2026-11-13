import React from 'react';
import { PhoneCall, MessageSquare, FileText } from 'lucide-react';

export function PhoneForm({ data, onChange, t }) {
  return (
    <div className="space-y-3">
      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
        {t.phoneNumber} *
      </label>
      <div className="relative">
        <PhoneCall className="w-4 h-4 text-teal-500 absolute start-3 top-3" />
        <input
          type="tel"
          value={data.phoneNumber || ''}
          onChange={(e) => onChange({ ...data, phoneNumber: e.target.value })}
          placeholder="+966501234567"
          dir="ltr"
          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 ps-9 pe-3 py-2.5 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
      </div>
    </div>
  );
}

export function SmsForm({ data, onChange, t }) {
  return (
    <div className="space-y-3">
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
          {t.phoneNumber} *
        </label>
        <div className="relative">
          <PhoneCall className="w-4 h-4 text-amber-500 absolute start-3 top-3" />
          <input
            type="tel"
            value={data.phoneNumber || ''}
            onChange={(e) => onChange({ ...data, phoneNumber: e.target.value })}
            placeholder="+966501234567"
            dir="ltr"
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 ps-9 pe-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
          {t.smsMessage}
        </label>
        <textarea
          rows={3}
          value={data.smsMessage || ''}
          onChange={(e) => onChange({ ...data, smsMessage: e.target.value })}
          placeholder="نص رسالة SMS..."
          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-2.5 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
      </div>
    </div>
  );
}

export function TextForm({ data, onChange, t }) {
  return (
    <div className="space-y-3">
      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
        {t.textContent}
      </label>
      <div className="relative">
        <textarea
          rows={4}
          value={data.textContent || ''}
          onChange={(e) => onChange({ ...data, textContent: e.target.value })}
          placeholder={t.textContent}
          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
      </div>
    </div>
  );
}
