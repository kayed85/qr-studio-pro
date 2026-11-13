import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import TypeSelector from './components/TypeSelector';
import UrlForm from './components/Forms/UrlForm';
import VCardForm from './components/Forms/VCardForm';
import WifiForm from './components/Forms/WifiForm';
import WhatsappForm from './components/Forms/WhatsappForm';
import EmailForm from './components/Forms/EmailForm';
import { PhoneForm, SmsForm, TextForm } from './components/Forms/PhoneAndTextForms';
import { EventForm, SocialForm, CryptoForm, LocationForm } from './components/Forms/AdvancedForms';

import FramesPanel from './components/DesignCustomizer/FramesPanel';
import ShapesPanel from './components/DesignCustomizer/ShapesPanel';
import EyesPanel from './components/DesignCustomizer/EyesPanel';
import ColorsPanel from './components/DesignCustomizer/ColorsPanel';
import LogoPanel from './components/DesignCustomizer/LogoPanel';
import PresetsBar from './components/DesignCustomizer/PresetsBar';
import QRPreview from './components/QRPreview';

import LibraryModal from './components/LibraryModal';
import DynamicManagerModal from './components/DynamicManagerModal';
import BatchModal from './components/BatchModal';
import ScannerModal from './components/ScannerModal';

import { generateQRPayload } from './utils/qrPayloads';
import { ar } from './i18n/ar';
import { en } from './i18n/en';
import { 
  ChevronDown, 
  Sparkles, 
  CheckCircle, 
  RotateCcw,
  LayoutTemplate,
  Grid,
  Eye,
  Palette,
  Image as ImageIcon
} from 'lucide-react';

export default function App() {
  // Localization
  const [lang, setLang] = useState(() => localStorage.getItem('app-lang') || 'ar');
  const t = lang === 'ar' ? ar : en;

  useEffect(() => {
    localStorage.setItem('app-lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  // Dark Mode
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('color-scheme') || 
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  });

  useEffect(() => {
    localStorage.setItem('color-scheme', theme);
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.content = theme;
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // Content Type & Data
  const [activeType, setActiveType] = useState('url');
  const [contentData, setContentData] = useState({
    url: 'https://qr.io',
    firstName: '',
    lastName: '',
    jobTitle: '',
    company: '',
    phoneMobile: '',
    phoneWork: '',
    emailAddr: '',
    websiteUrl: '',
    street: '',
    city: '',
    country: '',
    note: '',
    ssid: 'MyWiFiNetwork',
    wifiPassword: '',
    encryption: 'WPA',
    hiddenNetwork: false,
    waPhone: '',
    waMessage: '',
    emailTo: '',
    emailSubject: '',
    emailBody: '',
    phoneNumber: '',
    smsMessage: '',
    textContent: 'مرحباً بك في QR Studio Pro',
    eventTitle: 'حدث هام 2026',
    eventLocation: '',
    eventStart: '',
    eventEnd: '',
    eventDescription: '',
    socialPlatform: 'instagram',
    socialUsername: '',
    cryptoCurrency: 'bitcoin',
    cryptoAddress: '',
    cryptoAmount: '',
    latitude: '24.7136',
    longitude: '46.6753',
    googleMapsUrl: '',
  });

  // Design State
  const defaultDesign = {
    dotsType: 'rounded',
    dotsColorType: 'single',
    dotsColor: '#000000',
    dotsColor2: '#4F46E5',
    dotsGradientType: 'linear',
    dotsGradientRotation: 45,
    cornersSquareType: 'extra-rounded',
    cornersSquareColor: '#000000',
    cornersDotType: 'dot',
    cornersDotColor: '#000000',
    hasCustomEyeColors: false,
    backgroundColor: '#ffffff',
    isTransparentBg: false,
    logo: null,
    logoSize: 0.28,
    logoMargin: 4,
    hideBackgroundDots: true,
    logoBgStyle: 'sticker',
    logoBgColor: '#ffffff',
    logoPadding: 10,
    logoShadow: true,
    logoBorderRadius: 14,
  };

  const [design, setDesign] = useState(defaultDesign);

  // Frame Config State
  const defaultFrame = {
    type: 'bottom',
    text: 'امسح الكود بالكاميرا',
    bgColor: '#000000',
    textColor: '#ffffff',
  };
  const [frameConfig, setFrameConfig] = useState(defaultFrame);

  // Accordion Step Open State
  const [openStep, setOpenStep] = useState('step1'); // 'step1', 'step2', 'step3', 'step4', 'step5', 'step6'

  // Dynamic QR state
  const [isDynamic, setIsDynamic] = useState(false);
  const [dynamicCodes, setDynamicCodes] = useState([]);
  const [activeDynamicCode, setActiveDynamicCode] = useState(null);
  const [serverInfo, setServerInfo] = useState({ baseUrl: 'http://localhost:3001' });

  // Library state
  const [library, setLibrary] = useState([]);

  // Modals state
  const [isLibraryOpen, setIsLibraryOpen] = useState(false);
  const [isDynamicOpen, setIsDynamicOpen] = useState(false);
  const [isBatchOpen, setIsBatchOpen] = useState(false);
  const [isScannerOpen, setIsScannerOpen] = useState(false);

  // Toast alert
  const [toast, setToast] = useState(null);
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  // Fetch Server Info & Dynamic Codes
  const refreshDynamicCodes = async () => {
    try {
      const resInfo = await fetch('/api/info');
      if (resInfo.ok) {
        const info = await resInfo.json();
        setServerInfo(info);
      }
      const res = await fetch('/api/dynamic');
      if (res.ok) {
        const list = await res.json();
        setDynamicCodes(list);
      }
    } catch (e) {
      console.warn('Server offline or local standalone mode');
    }
  };

  // Fetch Library
  const refreshLibrary = async () => {
    try {
      const res = await fetch('/api/library');
      if (res.ok) {
        const data = await res.json();
        setLibrary(data);
      } else {
        const local = localStorage.getItem('local-qr-library');
        if (local) setLibrary(JSON.parse(local));
      }
    } catch {
      const local = localStorage.getItem('local-qr-library');
      if (local) setLibrary(JSON.parse(local));
    }
  };

  useEffect(() => {
    refreshDynamicCodes();
    refreshLibrary();
  }, []);

  // When switching isDynamic ON, ensure we have a registered code
  useEffect(() => {
    if (isDynamic && !activeDynamicCode) {
      // Auto register current content as dynamic
      const payloadUrl = generateQRPayload(activeType, contentData);
      handleCreateDynamicCode({
        title: `QR ${t.types[activeType]}`,
        targetUrl: payloadUrl
      });
    }
  }, [isDynamic]);

  const handleCreateDynamicCode = async (data) => {
    try {
      const res = await fetch('/api/dynamic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        const created = await res.json();
        setActiveDynamicCode(created);
        refreshDynamicCodes();
        showToast('تم تفعيل الباركود الديناميكي بنجاح!');
        return created;
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateDynamicCode = async (id, data) => {
    try {
      const res = await fetch(`/api/dynamic/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        refreshDynamicCodes();
        showToast('تم تحديث الرابط المستهدف بنجاح!');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteDynamicCode = async (id) => {
    try {
      await fetch(`/api/dynamic/${id}`, { method: 'DELETE' });
      refreshDynamicCodes();
      if (activeDynamicCode?.id === id) {
        setActiveDynamicCode(null);
        setIsDynamic(false);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleLoadDynamicIntoEditor = (code) => {
    setActiveType('url');
    setContentData(prev => ({ ...prev, url: code.targetUrl }));
    setIsDynamic(true);
    setActiveDynamicCode(code);
    showToast(`تم فتح الباركود: ${code.title}`);
  };

  // Save Current Design & Data to Library
  const handleSaveToLibrary = async () => {
    const item = {
      id: Date.now().toString(),
      title: `${t.types[activeType]} - ${new Date().toLocaleTimeString(lang === 'ar' ? 'ar-EG' : 'en-US')}`,
      type: activeType,
      data: contentData,
      design: design,
      frameConfig: frameConfig,
      isDynamic,
      dynamicId: activeDynamicCode?.id,
      createdAt: new Date().toISOString()
    };

    try {
      await fetch('/api/library', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item)
      });
    } catch {
      // LocalStorage fallback
      const updated = [item, ...library];
      localStorage.setItem('local-qr-library', JSON.stringify(updated));
    }
    refreshLibrary();
    showToast(t.savedSuccess);
  };

  const handleLoadDesignFromLibrary = (item) => {
    if (item.type) setActiveType(item.type);
    if (item.data) setContentData(prev => ({ ...prev, ...item.data }));
    if (item.design) {
      setDesign(prev => ({
        ...defaultDesign,
        ...item.design,
        // Explicitly ensure boolean flags are restored as exact booleans
        isTransparentBg: Boolean(item.design.isTransparentBg),
        hasCustomEyeColors: Boolean(item.design.hasCustomEyeColors),
        hideBackgroundDots: Boolean(item.design.hideBackgroundDots),
        logoShadow: item.design.logoShadow !== undefined ? Boolean(item.design.logoShadow) : true
      }));
    }
    if (item.frameConfig) {
      setFrameConfig({
        ...defaultFrame,
        ...item.frameConfig,
        type: item.frameConfig.type || 'none'
      });
    } else {
      setFrameConfig({ type: 'none', text: 'امسح الكود بالكاميرا', bgColor: '#000000', textColor: '#ffffff' });
    }
    setIsDynamic(Boolean(item.isDynamic));
    showToast(`تم استعادة تصميم: ${item.title}`);
  };

  const handleDeleteFromLibrary = async (id) => {
    try {
      await fetch(`/api/library/${id}`, { method: 'DELETE' });
    } catch {
      const updated = library.filter(x => x.id !== id);
      localStorage.setItem('local-qr-library', JSON.stringify(updated));
    }
    refreshLibrary();
  };

  const handleExportBackup = () => {
    const jsonStr = JSON.stringify({ library, dynamicCodes }, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `qr_studio_backup_${Date.now()}.json`;
    a.click();
  };

  // Reset Everything
  const handleResetAll = () => {
    setDesign(defaultDesign);
    setFrameConfig(defaultFrame);
    setIsDynamic(false);
    setActiveDynamicCode(null);
    showToast('تمت استعادة الإعدادات الافتراضية');
  };

  // Compute final QR payload string
  const currentPayload = generateQRPayload(activeType, contentData);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col text-slate-900 dark:text-slate-100 transition-colors">
      
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 start-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold shadow-xl animate-in slide-in-from-bottom-5">
          <CheckCircle className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <Header
        lang={lang}
        setLang={setLang}
        theme={theme}
        toggleTheme={toggleTheme}
        t={t}
        openLibrary={() => setIsLibraryOpen(true)}
        openDynamic={() => setIsDynamicOpen(true)}
        openBatch={() => setIsBatchOpen(true)}
        openScanner={() => setIsScannerOpen(true)}
      />

      {/* Main Content Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form & Customizer Panels (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* 1. Quick Presets Bar */}
            <div className="p-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
              <PresetsBar 
                onSelectPreset={(newDesign) => setDesign(prev => ({ ...prev, ...newDesign }))} 
                t={t} 
              />
            </div>

            {/* 2. Type Selector Tabs */}
            <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  اختر نوع المحتوى الذي تريد تضمينه:
                </span>
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-rose-600 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{t.resetAll}</span>
                </button>
              </div>
              <TypeSelector
                activeType={activeType}
                onChangeType={(type) => {
                  setActiveType(type);
                  if (isDynamic) {
                    // Update dynamic destination if active
                    const newPayload = generateQRPayload(type, contentData);
                    if (activeDynamicCode) {
                      handleUpdateDynamicCode(activeDynamicCode.id, { targetUrl: newPayload });
                    }
                  }
                }}
                t={t}
              />
            </div>

            {/* Accordion Steps for Customization */}
            <div className="space-y-3">
              
              {/* Step 1: Content Input */}
              <AccordionItem
                id="step1"
                isOpen={openStep === 'step1'}
                onToggle={() => setOpenStep(openStep === 'step1' ? null : 'step1')}
                title={t.step1}
                badge={t.types[activeType]}
              >
                {activeType === 'url' && <UrlForm data={contentData} onChange={setContentData} t={t} />}
                {activeType === 'vcard' && <VCardForm data={contentData} onChange={setContentData} t={t} />}
                {activeType === 'wifi' && <WifiForm data={contentData} onChange={setContentData} t={t} />}
                {activeType === 'whatsapp' && <WhatsappForm data={contentData} onChange={setContentData} t={t} />}
                {activeType === 'email' && <EmailForm data={contentData} onChange={setContentData} t={t} />}
                {activeType === 'phone' && <PhoneForm data={contentData} onChange={setContentData} t={t} />}
                {activeType === 'sms' && <SmsForm data={contentData} onChange={setContentData} t={t} />}
                {activeType === 'text' && <TextForm data={contentData} onChange={setContentData} t={t} />}
                {activeType === 'event' && <EventForm data={contentData} onChange={setContentData} t={t} />}
                {activeType === 'social' && <SocialForm data={contentData} onChange={setContentData} t={t} />}
                {activeType === 'crypto' && <CryptoForm data={contentData} onChange={setContentData} t={t} />}
                {activeType === 'location' && <LocationForm data={contentData} onChange={setContentData} t={t} />}
              </AccordionItem>

              {/* Step 2: Frames & Call to Action (QR.io staple) */}
              <AccordionItem
                id="step2"
                isOpen={openStep === 'step2'}
                onToggle={() => setOpenStep(openStep === 'step2' ? null : 'step2')}
                title={t.step2}
                badge={frameConfig.type !== 'none' ? 'مفعل' : 'بدون إطار'}
                icon={LayoutTemplate}
              >
                <FramesPanel
                  frameConfig={frameConfig}
                  onChange={setFrameConfig}
                  t={t}
                />
              </AccordionItem>

              {/* Step 3: Dot Pattern Shapes */}
              <AccordionItem
                id="step3"
                isOpen={openStep === 'step3'}
                onToggle={() => setOpenStep(openStep === 'step3' ? null : 'step3')}
                title={t.step3}
                badge={design.dotsType}
                icon={Grid}
              >
                <ShapesPanel
                  dotsType={design.dotsType}
                  onChange={(val) => setDesign(prev => ({ ...prev, dotsType: val }))}
                  t={t}
                />
              </AccordionItem>

              {/* Step 4: Corner Eyes */}
              <AccordionItem
                id="step4"
                isOpen={openStep === 'step4'}
                onToggle={() => setOpenStep(openStep === 'step4' ? null : 'step4')}
                title={t.step4}
                icon={Eye}
              >
                <EyesPanel
                  design={design}
                  onChange={setDesign}
                  t={t}
                />
              </AccordionItem>

              {/* Step 5: Colors & Gradients */}
              <AccordionItem
                id="step5"
                isOpen={openStep === 'step5'}
                onToggle={() => setOpenStep(openStep === 'step5' ? null : 'step5')}
                title={t.step5}
                badge={design.dotsColorType === 'gradient' ? 'تدرج' : design.dotsColor}
                icon={Palette}
              >
                <ColorsPanel
                  design={design}
                  onChange={setDesign}
                  t={t}
                />
              </AccordionItem>

              {/* Step 6: Logo / Icon Branding */}
              <AccordionItem
                id="step6"
                isOpen={openStep === 'step6'}
                onToggle={() => setOpenStep(openStep === 'step6' ? null : 'step6')}
                title={t.step6}
                badge={design.logo ? 'شعار مضاف' : 'بدون شعار'}
                icon={ImageIcon}
              >
                <LogoPanel
                  design={design}
                  onChange={setDesign}
                  t={t}
                />
              </AccordionItem>

            </div>

          </div>

          {/* Right Column: Live QR Preview & Export (5 cols) */}
          <div className="lg:col-span-5">
            <QRPreview
              payload={currentPayload}
              design={design}
              frameConfig={frameConfig}
              isDynamic={isDynamic}
              setIsDynamic={(val) => {
                setIsDynamic(val);
                if (val && !activeDynamicCode) {
                  handleCreateDynamicCode({
                    title: `QR ${t.types[activeType]}`,
                    targetUrl: currentPayload
                  });
                }
              }}
              dynamicData={activeDynamicCode}
              onSaveToLibrary={handleSaveToLibrary}
              t={t}
            />
          </div>

        </div>
      </main>

      {/* Modals */}
      <LibraryModal
        isOpen={isLibraryOpen}
        onClose={() => setIsLibraryOpen(false)}
        library={library}
        onLoadDesign={handleLoadDesignFromLibrary}
        onDeleteItem={handleDeleteFromLibrary}
        onExportBackup={handleExportBackup}
        t={t}
      />

      <DynamicManagerModal
        isOpen={isDynamicOpen}
        onClose={() => setIsDynamicOpen(false)}
        dynamicCodes={dynamicCodes}
        onRefresh={refreshDynamicCodes}
        onCreateDynamic={handleCreateDynamicCode}
        onUpdateDynamic={handleUpdateDynamicCode}
        onDeleteDynamic={handleDeleteDynamicCode}
        onLoadDynamicIntoEditor={handleLoadDynamicIntoEditor}
        serverInfo={serverInfo}
        t={t}
      />

      <BatchModal
        isOpen={isBatchOpen}
        onClose={() => setIsBatchOpen(false)}
        design={design}
        frameConfig={frameConfig}
        t={t}
      />

      <ScannerModal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        t={t}
      />

      {/* Footer */}
      <footer className="w-full border-t border-slate-200 dark:border-slate-800 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
        <p className="font-medium">
          QR Studio Pro — أداة توليد وإدارة رموز QR الاحترافية البديلة لـ QR.io على جهازك بدون اشتراكات
        </p>
      </footer>

    </div>
  );
}

// Custom Accordion Item with modern styling
function AccordionItem({ id, isOpen, onToggle, title, badge, icon: Icon, children }) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xs overflow-hidden transition-all">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 px-5 text-start font-bold text-sm text-slate-900 dark:text-white hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors cursor-pointer select-none"
      >
        <div className="flex items-center gap-2.5">
          {Icon && (
            <div className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Icon className="w-4 h-4" />
            </div>
          )}
          <span>{title}</span>
        </div>

        <div className="flex items-center gap-2">
          {badge && (
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              {badge}
            </span>
          )}
          <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </div>
      </button>

      {isOpen && (
        <div className="p-5 pt-1 border-t border-slate-100 dark:border-slate-800 animate-in fade-in-50 duration-150">
          {children}
        </div>
      )}
    </div>
  );
}
