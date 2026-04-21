'use client';

import { useEffect, useRef } from 'react';
import { ADSENSE_PUBLISHER_ID } from '@/lib/config';

interface Props {
  slot: string;
  format?: 'auto' | 'rectangle' | 'vertical' | 'horizontal' | 'fluid';
  className?: string;
  label?: string; // eticheta "Publicitate" — afișată deasupra
}

declare global {
  interface Window {
    adsbygoogle: unknown[];
  }
}

export default function AdBanner({
  slot,
  format = 'auto',
  className = '',
  label = 'Publicitate',
}: Props) {
  const insRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    const ins = insRef.current;
    if (!ins) return;
    // Previne double-push în React 18 Strict Mode și re-render-uri
    if (ins.getAttribute('data-adsbygoogle-status')) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense nu e încărcat (adblocker, dev, etc.)
    }
  }, []);

  // Nu afișa nimic în dev dacă publisher ID-ul e placeholder
  const isPlaceholder = ADSENSE_PUBLISHER_ID.includes('XXXXX');
  if (isPlaceholder) {
    return (
      <div className={`w-full flex flex-col items-center gap-1 my-2 ${className}`}>
        <span className="text-xs text-gray-400 uppercase tracking-widest">{label}</span>
        <div className="w-full max-w-2xl h-[90px] bg-gray-100 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center text-gray-400 text-xs">
          Ad slot: {slot} — înlocuiește ADSENSE_PUBLISHER_ID în src/lib/config.ts
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full flex flex-col items-center gap-1 my-2 ${className}`}>
      <span className="text-xs text-gray-400 uppercase tracking-widest">{label}</span>
      <ins
        ref={insRef}
        className="adsbygoogle w-full"
        style={{ display: 'block' }}
        data-ad-client={ADSENSE_PUBLISHER_ID}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
