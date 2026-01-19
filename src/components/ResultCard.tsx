'use client';

import React from 'react';
import { ExternalLink, ShoppingCart, Info } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface ResultCardProps {
  title: string;
  url: string;
  vendor?: string;
}

export default function ResultCard({ title, url, vendor }: ResultCardProps) {
  const { t } = useTranslation();

  return (
    <div className="glass-white p-4 rounded-xl flex flex-col gap-3 hover:scale-[1.02] transition-transform">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-white">{title}</h3>
          {vendor && <p className="text-sm text-gray-400">{vendor}</p>}
        </div>
        <a href={url} target="_blank" rel="noopener noreferrer" className="text-ai-purple">
          <ExternalLink size={18} />
        </a>
      </div>

      <div className="flex gap-2">
        <button className="flex-1 py-2 px-4 bg-ai-purple text-white rounded-lg flex items-center justify-center gap-2 hover:bg-opacity-80 transition-all">
          <ShoppingCart size={16} />
          {t('buy')}
        </button>
        <button className="flex-1 py-2 px-4 glass text-white rounded-lg flex items-center justify-center gap-2 hover:bg-white/10 transition-all">
          <Info size={16} />
          {t('details')}
        </button>
      </div>
    </div>
  );
}
