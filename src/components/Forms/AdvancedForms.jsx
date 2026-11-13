import React from 'react';
import { Calendar, MapPin, AlignLeft, Share2, Coins } from 'lucide-react';

export function EventForm({ data, onChange, t }) {
  const update = (f, v) => onChange({ ...data, [f]: v });
  return (
    <div className="space-y-3">
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
          {t.eventTitle} *
        </label>
        <input
          type="text"
          value={data.eventTitle || ''}
          onChange={(e) => update('eventTitle', e.target.value)}
          placeholder="مؤتمر التقنية السنوي"
          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            {t.eventStart}
          </label>
          <input
            type="datetime-local"
            value={data.eventStart || ''}
            onChange={(e) => update('eventStart', e.target.value)}
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            {t.eventEnd}
          </label>
          <input
            type="datetime-local"
            value={data.eventEnd || ''}
            onChange={(e) => update('eventEnd', e.target.value)}
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
          {t.eventLocation}
        </label>
        <input
          type="text"
          value={data.eventLocation || ''}
          onChange={(e) => update('eventLocation', e.target.value)}
          placeholder="مركز الملك فهد الثقافي، الرياض"
          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
      </div>
    </div>
  );
}

export function SocialForm({ data, onChange, t }) {
  const update = (f, v) => onChange({ ...data, [f]: v });
  const platforms = [
    { id: 'instagram', name: 'Instagram' },
    { id: 'tiktok', name: 'TikTok' },
    { id: 'youtube', name: 'YouTube' },
    { id: 'twitter', name: 'X / Twitter' },
    { id: 'facebook', name: 'Facebook' },
    { id: 'linkedin', name: 'LinkedIn' },
    { id: 'telegram', name: 'Telegram' },
    { id: 'snapchat', name: 'Snapchat' },
    { id: 'discord', name: 'Discord' },
    { id: 'github', name: 'GitHub' },
  ];

  return (
    <div className="space-y-3">
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
          {t.socialSelect}
        </label>
        <select
          value={data.socialPlatform || 'instagram'}
          onChange={(e) => update('socialPlatform', e.target.value)}
          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2.5 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        >
          {platforms.map(p => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
          {t.socialUsername} *
        </label>
        <div className="relative">
          <Share2 className="w-4 h-4 text-pink-500 absolute start-3 top-3" />
          <input
            type="text"
            value={data.socialUsername || ''}
            onChange={(e) => update('socialUsername', e.target.value)}
            placeholder="@username أو الرابط المباشر"
            dir="ltr"
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 ps-9 pe-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>
    </div>
  );
}

export function CryptoForm({ data, onChange, t }) {
  const update = (f, v) => onChange({ ...data, [f]: v });
  return (
    <div className="space-y-3">
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
          {t.cryptoCurrency}
        </label>
        <select
          value={data.cryptoCurrency || 'bitcoin'}
          onChange={(e) => update('cryptoCurrency', e.target.value)}
          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        >
          <option value="bitcoin">Bitcoin (BTC)</option>
          <option value="ethereum">Ethereum (ETH)</option>
          <option value="tether">USDT (Tether)</option>
          <option value="solana">Solana (SOL)</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
          {t.cryptoAddress} *
        </label>
        <div className="relative">
          <Coins className="w-4 h-4 text-amber-500 absolute start-3 top-3" />
          <input
            type="text"
            value={data.cryptoAddress || ''}
            onChange={(e) => update('cryptoAddress', e.target.value)}
            placeholder="1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa"
            dir="ltr"
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 ps-9 pe-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono text-xs"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
          {t.cryptoAmount}
        </label>
        <input
          type="number"
          step="any"
          value={data.cryptoAmount || ''}
          onChange={(e) => update('cryptoAmount', e.target.value)}
          placeholder="0.05"
          dir="ltr"
          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
      </div>
    </div>
  );
}

export function LocationForm({ data, onChange, t }) {
  const update = (f, v) => onChange({ ...data, [f]: v });
  return (
    <div className="space-y-3">
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
          {t.googleMapsUrl}
        </label>
        <input
          type="url"
          value={data.googleMapsUrl || ''}
          onChange={(e) => update('googleMapsUrl', e.target.value)}
          placeholder="https://maps.google.com/?q=24.7136,46.6753"
          dir="ltr"
          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
      </div>

      <div className="text-center text-xs text-slate-400 py-0.5">أو أدخل الإحداثيات يدوياً:</div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            {t.latitude}
          </label>
          <input
            type="text"
            value={data.latitude || ''}
            onChange={(e) => update('latitude', e.target.value)}
            placeholder="24.7136"
            dir="ltr"
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            {t.longitude}
          </label>
          <input
            type="text"
            value={data.longitude || ''}
            onChange={(e) => update('longitude', e.target.value)}
            placeholder="46.6753"
            dir="ltr"
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>
    </div>
  );
}
