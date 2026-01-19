'use client';

import React, { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import ResultCard from './ResultCard';

export default function VinLookup() {
  const { t } = useTranslation();
  const [vin, setVin] = useState('');
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLookup = async () => {
    if (vin.length !== 17) return;
    setIsLoading(true);
    try {
      const response = await fetch('/api/vin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vin })
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass p-6 rounded-2xl w-full max-w-2xl space-y-6">
      <div className="flex flex-col gap-2">
        <label className="text-gray-400 text-sm ml-1">{t('vin_lookup')}</label>
        <div className="flex gap-2">
          <input
            type="text"
            maxLength={17}
            value={vin}
            onChange={(e) => setVin(e.target.value.toUpperCase())}
            placeholder={t('vin_placeholder')}
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-ai-purple/50 uppercase tracking-widest"
          />
          <button
            onClick={handleLookup}
            disabled={vin.length !== 17 || isLoading}
            className="bg-ai-purple px-6 rounded-xl text-white hover:bg-opacity-80 transition-all disabled:opacity-50 flex items-center gap-2"
          >
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Search size={20} />}
            {t('search')}
          </button>
        </div>
      </div>

      {result && (
        <div className="space-y-4 animate-in fade-in slide-in-from-top-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-white p-3 rounded-lg">
              <p className="text-xs text-gray-400">{t('brand')}</p>
              <p className="text-white font-medium">{result.brand}</p>
            </div>
            <div className="glass-white p-3 rounded-lg">
              <p className="text-xs text-gray-400">{t('model')}</p>
              <p className="text-white font-medium">{result.model}</p>
            </div>
            <div className="glass-white p-3 rounded-lg">
              <p className="text-xs text-gray-400">{t('year')}</p>
              <p className="text-white font-medium">{result.year}</p>
            </div>
            <div className="glass-white p-3 rounded-lg">
              <p className="text-xs text-gray-400">{t('engine')}</p>
              <p className="text-white font-medium">{result.engine}</p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm text-gray-400 ml-1">Recommended Parts</p>
            <div className="flex flex-wrap gap-2">
              {result.recommendedParts.map((part: string) => (
                <span key={part} className="px-3 py-1 bg-ai-purple/20 border border-ai-purple/30 text-ai-purple text-sm rounded-full">
                  {part}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
