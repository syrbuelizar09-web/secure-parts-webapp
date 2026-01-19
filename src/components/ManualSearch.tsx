'use client';

import React, { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import ResultCard from './ResultCard';

const BRANDS = ['Peterbilt', 'Kenworth', 'Freightliner', 'Volvo', 'Mack', 'International'];
const MODELS: Record<string, string[]> = {
  'Peterbilt': ['579', '389', '567', '520'],
  'Kenworth': ['T680', 'W900', 'T880'],
  'Freightliner': ['Cascadia', 'M2 112', '122SD'],
  'Volvo': ['VNL', 'VNR', 'VNX'],
  'Mack': ['Anthem', 'Pinnacle', 'Granite'],
  'International': ['LT Series', 'RH Series', 'HX Series'],
};

export default function ManualSearch() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    year: '',
    part: ''
  });
  const [results, setResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (data.messages) {
        const resultCards = data.messages
          .filter((m: any) => m.type === 'link')
          .map((m: any) => ({
            title: m.title,
            url: m.url,
            vendor: m.vendor
          }));
        setResults(resultCards);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass p-6 rounded-2xl w-full max-w-4xl space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-gray-400 text-xs ml-1">{t('brand')}</label>
          <select
            value={formData.brand}
            onChange={(e) => setFormData({ ...formData, brand: e.target.value, model: '' })}
            className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-ai-purple/50 [&>option]:bg-[#0f2027]"
          >
            <option value="">Select Brand</option>
            {BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-gray-400 text-xs ml-1">{t('model')}</label>
          <select
            value={formData.model}
            onChange={(e) => setFormData({ ...formData, model: e.target.value })}
            disabled={!formData.brand}
            className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-ai-purple/50 disabled:opacity-50 [&>option]:bg-[#0f2027]"
          >
            <option value="">Select Model</option>
            {formData.brand && MODELS[formData.brand].map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-gray-400 text-xs ml-1">{t('year')}</label>
          <input
            type="text"
            placeholder="e.g. 2018"
            value={formData.year}
            onChange={(e) => setFormData({ ...formData, year: e.target.value })}
            className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-ai-purple/50"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-gray-400 text-xs ml-1">{t('part')}</label>
          <input
            type="text"
            placeholder="e.g. Brake Pads"
            value={formData.part}
            onChange={(e) => setFormData({ ...formData, part: e.target.value })}
            className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-ai-purple/50"
          />
        </div>
      </div>

      <button
        onClick={handleSearch}
        disabled={isLoading || !formData.part}
        className="w-full bg-ai-purple py-3 rounded-xl text-white font-semibold hover:bg-opacity-80 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Search size={20} />}
        {t('search')}
      </button>

      {results.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 animate-in fade-in slide-in-from-bottom-4">
          {results.map((res, i) => (
            <ResultCard key={i} {...res} />
          ))}
        </div>
      )}
    </div>
  );
}
