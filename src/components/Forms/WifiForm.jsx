import React from 'react';
import { Wifi, Lock, ShieldCheck, EyeOff } from 'lucide-react';

export default function WifiForm({ data, onChange, t }) {
  const update = (field, val) => onChange({ ...data, [field]: val });

  return (
    <div className="space-y-4">
      {/* Network SSID */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
          {t.ssid} *
        </label>
        <div className="relative">
          <Wifi className="w-4 h-4 text-blue-500 absolute start-3 top-3" />
          <input
            type="text"
            value={data.ssid || ''}
            onChange={(e) => update('ssid', e.target.value)}
            placeholder="Home-WiFi-5G"
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 ps-9 pe-3 py-2.5 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Password */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
          {t.wifiPassword}
        </label>
        <div className="relative">
          <Lock className="w-4 h-4 text-slate-400 absolute start-3 top-3" />
          <input
            type="text"
            value={data.wifiPassword || ''}
            onChange={(e) => update('wifiPassword', e.target.value)}
            placeholder="********"
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 ps-9 pe-3 py-2.5 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Encryption Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            {t.encryption}
          </label>
          <select
            value={data.encryption || 'WPA'}
            onChange={(e) => update('encryption', e.target.value)}
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value="WPA">{t.wpa}</option>
            <option value="WEP">{t.wep}</option>
            <option value="nopass">{t.none}</option>
          </select>
        </div>

        {/* Hidden Network Checkbox */}
        <div className="flex items-center pt-6">
          <label className="relative flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={Boolean(data.hiddenNetwork)}
              onChange={(e) => update('hiddenNetwork', e.target.checked)}
              className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-slate-600"
            />
            <span>{t.hiddenNetwork}</span>
          </label>
        </div>
      </div>
    </div>
  );
}
