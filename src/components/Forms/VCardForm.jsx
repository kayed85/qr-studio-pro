import React from 'react';
import { User, Briefcase, Phone, Mail, Globe, MapPin, AlignLeft } from 'lucide-react';

export default function VCardForm({ data, onChange, t }) {
  const update = (field, val) => onChange({ ...data, [field]: val });

  return (
    <div className="space-y-4">
      {/* Names */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            {t.firstName} *
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute start-3 top-3" />
            <input
              type="text"
              value={data.firstName || ''}
              onChange={(e) => update('firstName', e.target.value)}
              placeholder="محمد"
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 ps-9 pe-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            {t.lastName}
          </label>
          <input
            type="text"
            value={data.lastName || ''}
            onChange={(e) => update('lastName', e.target.value)}
            placeholder="العتيبي"
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Work Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            {t.jobTitle}
          </label>
          <div className="relative">
            <Briefcase className="w-4 h-4 text-slate-400 absolute start-3 top-3" />
            <input
              type="text"
              value={data.jobTitle || ''}
              onChange={(e) => update('jobTitle', e.target.value)}
              placeholder="المدير التنفيذي / مهندس"
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 ps-9 pe-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            {t.company}
          </label>
          <input
            type="text"
            value={data.company || ''}
            onChange={(e) => update('company', e.target.value)}
            placeholder="اسم الشركة أو المؤسسة"
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Contact Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            {t.phoneMobile} *
          </label>
          <div className="relative">
            <Phone className="w-4 h-4 text-slate-400 absolute start-3 top-3" />
            <input
              type="tel"
              value={data.phoneMobile || ''}
              onChange={(e) => update('phoneMobile', e.target.value)}
              placeholder="+966 50 123 4567"
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 ps-9 pe-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            {t.emailAddr}
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute start-3 top-3" />
            <input
              type="email"
              value={data.emailAddr || ''}
              onChange={(e) => update('emailAddr', e.target.value)}
              placeholder="name@example.com"
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 ps-9 pe-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        </div>
      </div>

      {/* Website & Address */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            {t.websiteUrl}
          </label>
          <div className="relative">
            <Globe className="w-4 h-4 text-slate-400 absolute start-3 top-3" />
            <input
              type="url"
              value={data.websiteUrl || ''}
              onChange={(e) => update('websiteUrl', e.target.value)}
              placeholder="https://mysite.com"
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 ps-9 pe-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            {t.city} / {t.country}
          </label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-slate-400 absolute start-3 top-3" />
            <input
              type="text"
              value={data.city || ''}
              onChange={(e) => update('city', e.target.value)}
              placeholder="الرياض، المملكة العربية السعودية"
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 ps-9 pe-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
