'use client';

import React, { useState } from 'react';
import { MessageSquare, ScanLine, Settings2, Truck } from 'lucide-react';
import ChatWindow from '@/components/ChatWindow';
import VinLookup from '@/components/VinLookup';
import ManualSearch from '@/components/ManualSearch';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useTranslation } from 'react-i18next';
import '@/i18n/config';

export default function Home() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'chat' | 'vin' | 'manual'>('chat');

  return (
    <main className="min-h-screen p-4 md:p-8 flex flex-col items-center">
      {/* Header */}
      <header className="w-full max-w-6xl flex justify-between items-center mb-12">
        <div className="flex items-center gap-2">
          <div className="bg-ai-purple p-2 rounded-lg">
            <Truck className="text-white" size={24} />
          </div>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            TruckParts AI
          </h1>
        </div>
        <LanguageSwitcher />
      </header>

      {/* Navigation Tabs */}
      <div className="flex gap-2 p-1 glass rounded-2xl mb-8">
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
            activeTab === 'chat' ? 'bg-ai-purple text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <MessageSquare size={20} />
          <span className="hidden sm:inline">{t('chat')}</span>
        </button>
        <button
          onClick={() => setActiveTab('vin')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
            activeTab === 'vin' ? 'bg-ai-purple text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <ScanLine size={20} />
          <span className="hidden sm:inline">{t('vin_lookup')}</span>
        </button>
        <button
          onClick={() => setActiveTab('manual')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
            activeTab === 'manual' ? 'bg-ai-purple text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Settings2 size={20} />
          <span className="hidden sm:inline">{t('manual_search')}</span>
        </button>
      </div>

      {/* Main Content Area */}
      <div className="w-full flex justify-center">
        {activeTab === 'chat' && <ChatWindow />}
        {activeTab === 'vin' && <VinLookup />}
        {activeTab === 'manual' && <ManualSearch />}
      </div>

      {/* Background Decorative Elements */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-ai-purple opacity-10 blur-[120px] pointer-events-none rounded-full" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-ai-purple opacity-10 blur-[120px] pointer-events-none rounded-full" />
    </main>
  );
}
