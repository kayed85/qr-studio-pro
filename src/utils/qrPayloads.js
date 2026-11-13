// Formats QR payloads according to ISO and mobile camera standards

export function generateQRPayload(type, data) {
  switch (type) {
    case 'url':
      let url = (data.url || '').trim();
      if (url && !/^https?:\/\//i.test(url)) {
        url = 'https://' + url;
      }
      return url || 'https://qr.io';

    case 'vcard': {
      const {
        firstName = '',
        lastName = '',
        jobTitle = '',
        company = '',
        phoneMobile = '',
        phoneWork = '',
        emailAddr = '',
        websiteUrl = '',
        street = '',
        city = '',
        country = '',
        note = ''
      } = data;

      const fn = [firstName, lastName].filter(Boolean).join(' ') || 'Contact';
      const lines = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `N:${lastName};${firstName};;;`,
        `FN:${fn}`,
      ];

      if (company) lines.push(`ORG:${company}`);
      if (jobTitle) lines.push(`TITLE:${jobTitle}`);
      if (phoneMobile) lines.push(`TEL;TYPE=CELL:${phoneMobile}`);
      if (phoneWork) lines.push(`TEL;TYPE=WORK:${phoneWork}`);
      if (emailAddr) lines.push(`EMAIL;TYPE=INTERNET:${emailAddr}`);
      if (websiteUrl) lines.push(`URL:${websiteUrl}`);
      if (street || city || country) {
        lines.push(`ADR;TYPE=WORK:;;${street};${city};;;${country}`);
      }
      if (note) lines.push(`NOTE:${note}`);
      lines.push('END:VCARD');

      return lines.join('\n');
    }

    case 'wifi': {
      const ssid = data.ssid || 'MyWiFiNetwork';
      const pass = data.wifiPassword || '';
      const enc = data.encryption || 'WPA';
      const hidden = data.hiddenNetwork ? 'true' : 'false';
      
      const escapeWifi = (str) => (str || '').replace(/([\\;,:"])/g, '\\$1');
      if (enc === 'nopass' || enc === 'none') {
        return `WIFI:S:${escapeWifi(ssid)};T:nopass;H:${hidden};;`;
      }
      return `WIFI:S:${escapeWifi(ssid)};T:${enc};P:${escapeWifi(pass)};H:${hidden};;`;
    }

    case 'whatsapp': {
      const cleanPhone = (data.waPhone || '').replace(/[^0-9]/g, '');
      const msg = encodeURIComponent(data.waMessage || '');
      if (!cleanPhone) return 'https://wa.me/';
      return msg ? `https://wa.me/${cleanPhone}?text=${msg}` : `https://wa.me/${cleanPhone}`;
    }

    case 'email': {
      const to = (data.emailTo || '').trim();
      const params = [];
      if (data.emailSubject) params.push(`subject=${encodeURIComponent(data.emailSubject)}`);
      if (data.emailBody) params.push(`body=${encodeURIComponent(data.emailBody)}`);
      const query = params.length > 0 ? `?${params.join('&')}` : '';
      return `mailto:${to}${query}`;
    }

    case 'phone': {
      const phone = (data.phoneNumber || '').trim();
      return `tel:${phone}`;
    }

    case 'sms': {
      const phone = (data.phoneNumber || '').trim();
      const body = encodeURIComponent(data.smsMessage || '');
      return body ? `sms:${phone}?body=${body}` : `sms:${phone}`;
    }

    case 'text':
      return data.textContent || 'Hello World';

    case 'event': {
      const title = data.eventTitle || 'Calendar Event';
      const loc = data.eventLocation || '';
      const desc = data.eventDescription || '';
      
      const formatDT = (dtStr) => {
        if (!dtStr) return '';
        try {
          const d = new Date(dtStr);
          return d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
        } catch {
          return '';
        }
      };

      const dtStart = formatDT(data.eventStart) || '20261114T090000Z';
      const dtEnd = formatDT(data.eventEnd) || '20261114T100000Z';

      return [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'BEGIN:VEVENT',
        `SUMMARY:${title}`,
        loc ? `LOCATION:${loc}` : '',
        `DTSTART:${dtStart}`,
        `DTEND:${dtEnd}`,
        desc ? `DESCRIPTION:${desc}` : '',
        'END:VEVENT',
        'END:VCALENDAR',
      ].filter(Boolean).join('\n');
    }

    case 'social': {
      const platform = data.socialPlatform || 'instagram';
      let handle = (data.socialUsername || '').trim();
      if (!handle) return 'https://instagram.com';

      if (/^https?:\/\//i.test(handle)) return handle;
      handle = handle.replace(/^@/, '');

      const maps = {
        instagram: `https://instagram.com/${handle}`,
        tiktok: `https://tiktok.com/@${handle}`,
        youtube: `https://youtube.com/@${handle}`,
        facebook: `https://facebook.com/${handle}`,
        twitter: `https://x.com/${handle}`,
        linkedin: `https://linkedin.com/in/${handle}`,
        telegram: `https://t.me/${handle}`,
        snapchat: `https://snapchat.com/add/${handle}`,
        discord: `https://discord.gg/${handle}`,
        github: `https://github.com/${handle}`,
      };
      return maps[platform] || `https://${platform}.com/${handle}`;
    }

    case 'crypto': {
      const curr = data.cryptoCurrency || 'bitcoin';
      const addr = (data.cryptoAddress || '').trim();
      const amt = (data.cryptoAmount || '').trim();

      if (!addr) return 'bitcoin:';
      if (curr === 'bitcoin') {
        return amt ? `bitcoin:${addr}?amount=${amt}` : `bitcoin:${addr}`;
      } else if (curr === 'ethereum') {
        return amt ? `ethereum:${addr}?value=${amt}` : `ethereum:${addr}`;
      }
      return `${curr}:${addr}`;
    }

    case 'location': {
      if (data.googleMapsUrl && /^https?:\/\//i.test(data.googleMapsUrl)) {
        return data.googleMapsUrl;
      }
      const lat = data.latitude || '24.7136';
      const lng = data.longitude || '46.6753';
      return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
    }

    default:
      return data.url || 'https://qr.io';
  }
}
