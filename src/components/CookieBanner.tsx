'use client';

import { useState, useEffect } from 'react';
import { Cookie, X, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';

const STORAGE_KEY = 'cookie-consent';

type Consent = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
};

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [prefs, setPrefs] = useState<Omit<Consent, 'necessary'>>({
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
  }, []);

  function save(consent: Consent) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <>
      {/* Overlay pe mobile când e expandat */}
      {expanded && (
        <div
          className="fixed inset-0 z-40 bg-black/20 sm:hidden"
          onClick={() => setExpanded(false)}
        />
      )}

      {/*
        Mobile  : bottom sheet full-width, colțuri sus rotunjite, slide-up
        Desktop : card centrat cu margini, colțuri rotunjite pe tot
      */}
      <div className="fixed bottom-0 left-0 right-0 z-50 sm:p-4 sm:pb-6 pointer-events-none">
        <div
          className="
            cookie-banner pointer-events-auto bg-white border-t border-gray-200
            rounded-t-2xl sm:rounded-2xl sm:max-w-md sm:mx-auto
            shadow-[0_-4px_32px_rgba(0,0,0,0.12)] sm:shadow-2xl sm:border
          "
        >
          {/* Drag handle – doar mobile */}
          <div className="flex justify-center pt-3 pb-1 sm:hidden">
            <div className="w-10 h-1 rounded-full bg-gray-300" />
          </div>

          {/* Header */}
          <div className="flex items-start gap-3 px-5 pt-4 pb-3 sm:pt-5">
            <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
              <Cookie size={18} className="text-amber-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-800 text-sm leading-snug">
                Acest site folosește cookie-uri
              </p>
              <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                Folosim cookie-uri necesare pentru funcționarea aplicației. Cookie-urile opționale
                ne ajută să îmbunătățim serviciul.
              </p>
            </div>
            <button
              onClick={() => save({ necessary: true, analytics: false, marketing: false })}
              className="text-gray-400 active:text-gray-600 p-2 -mr-2 -mt-1 touch-manipulation"
              aria-label="Respinge și închide"
            >
              <X size={16} />
            </button>
          </div>

          {/* Preferințe expandabile */}
          <div className="border-t border-gray-100">
            <button
              onClick={() => setExpanded((v) => !v)}
              className="w-full flex items-center justify-between px-5 py-3 text-xs font-medium
                         text-gray-500 hover:text-gray-700 active:bg-gray-50 transition-colors
                         touch-manipulation"
            >
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={13} />
                Personalizează preferințele
              </span>
              {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>

            {expanded && (
              <div
                className="
                  px-5 pb-2 space-y-1 border-t border-gray-50
                  max-h-48 overflow-y-auto sm:max-h-none sm:overflow-visible
                "
              >
                <CookieToggle
                  label="Necesare"
                  description="Esențiale pentru funcționarea aplicației."
                  checked={true}
                  disabled
                  onChange={() => {}}
                />
                <CookieToggle
                  label="Analitice"
                  description="Trafic anonim — ne ajută să îmbunătățim aplicația."
                  checked={prefs.analytics}
                  onChange={(v) => setPrefs((p) => ({ ...p, analytics: v }))}
                />
                <CookieToggle
                  label="Marketing"
                  description="Reclame relevante și măsurarea campaniilor."
                  checked={prefs.marketing}
                  onChange={(v) => setPrefs((p) => ({ ...p, marketing: v }))}
                />
              </div>
            )}
          </div>

          {/* Butoane acțiuni */}
          <div className="flex gap-2 px-5 pb-6 pt-3 border-t border-gray-100 sm:pb-5">
            <button
              onClick={() =>
                save({ necessary: true, analytics: true, marketing: true })
              }
              className="
                flex-1 py-3.5 sm:py-2.5 bg-blue-600 active:bg-blue-800 hover:bg-blue-700
                text-white text-sm font-semibold rounded-xl transition-colors touch-manipulation
              "
            >
              Acceptă toate
            </button>
            {expanded ? (
              <button
                onClick={() => save({ necessary: true, ...prefs })}
                className="
                  flex-1 py-3.5 sm:py-2.5 bg-gray-100 active:bg-gray-300 hover:bg-gray-200
                  text-gray-700 text-sm font-semibold rounded-xl transition-colors touch-manipulation
                "
              >
                Salvează selecția
              </button>
            ) : (
              <button
                onClick={() =>
                  save({ necessary: true, analytics: false, marketing: false })
                }
                className="
                  flex-1 py-3.5 sm:py-2.5 bg-gray-100 active:bg-gray-300 hover:bg-gray-200
                  text-gray-700 text-sm font-semibold rounded-xl transition-colors touch-manipulation
                "
              >
                Doar necesare
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

function CookieToggle({
  label,
  description,
  checked,
  disabled,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-0">
      {/* Toggle — zonă de tap mărită */}
      <button
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={`
          relative inline-flex w-10 h-6 shrink-0 rounded-full border-2 border-transparent
          transition-colors touch-manipulation
          ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}
          ${checked ? 'bg-blue-600' : 'bg-gray-200'}
        `}
      >
        <span
          className={`
            inline-block w-5 h-5 rounded-full bg-white shadow-sm transition-transform
            ${checked ? 'translate-x-4' : 'translate-x-0'}
          `}
        />
      </button>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-700 leading-tight">
          {label}
          {disabled && (
            <span className="ml-1.5 text-xs font-normal text-gray-400">mereu activ</span>
          )}
        </p>
        <p className="text-xs text-gray-400 mt-0.5 leading-snug">{description}</p>
      </div>
    </div>
  );
}
