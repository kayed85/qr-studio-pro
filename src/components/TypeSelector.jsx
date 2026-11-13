import React from 'react';
import { 
  Globe, 
  Contact, 
  Wifi, 
  MessageCircle, 
  Mail, 
  PhoneCall, 
  MessageSquare, 
  FileText, 
  Calendar, 
  Share2, 
  Coins, 
  MapPin 
} from 'lucide-react';

const TYPES = [
  { id: 'url', icon: Globe, color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-950/60' },
  { id: 'vcard', icon: Contact, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/60' },
  { id: 'wifi', icon: Wifi, color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/60' },
  { id: 'whatsapp', icon: MessageCircle, color: 'text-green-500 bg-green-50 dark:bg-green-950/60' },
  { id: 'text', icon: FileText, color: 'text-slate-500 bg-slate-50 dark:bg-slate-800' },
  { id: 'email', icon: Mail, color: 'text-rose-500 bg-rose-50 dark:bg-rose-950/60' },
  { id: 'phone', icon: PhoneCall, color: 'text-teal-500 bg-teal-50 dark:bg-teal-950/60' },
  { id: 'sms', icon: MessageSquare, color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/60' },
  { id: 'event', icon: Calendar, color: 'text-purple-500 bg-purple-50 dark:bg-purple-950/60' },
  { id: 'social', icon: Share2, color: 'text-pink-500 bg-pink-50 dark:bg-pink-950/60' },
  { id: 'crypto', icon: Coins, color: 'text-yellow-600 bg-yellow-50 dark:bg-yellow-950/60' },
  { id: 'location', icon: MapPin, color: 'text-red-500 bg-red-50 dark:bg-red-950/60' },
];

export default function TypeSelector({ activeType, onChangeType, t }) {
  return (
    <div className="w-full">
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 sm:gap-2.5">
        {TYPES.map(({ id, icon: Icon, color }) => {
          const isSelected = activeType === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChangeType(id)}
              className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all duration-150 cursor-pointer ${
                isSelected
                  ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/50 shadow-sm ring-2 ring-indigo-500/30'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50/50 dark:hover:bg-slate-800/40'
              }`}
            >
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-2 transition-transform duration-150 ${isSelected ? 'scale-110' : ''} ${color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className={`text-xs font-semibold truncate w-full ${
                isSelected ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300'
              }`}>
                {t.types[id]}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
