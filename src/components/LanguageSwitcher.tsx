'use client';

import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const languages = [
  { code: 'en', name: 'EN' },
  { code: 'es', name: 'ES' },
  { code: 'ru', name: 'RU' },
  { code: 'ua', name: 'UA' },
];

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [currentLang, setCurrentLang] = useState(i18n.language || 'en');

  const changeLanguage = (code: string) => {
    i18n.changeLanguage(code);
    setCurrentLang(code);
  };

  return (
    <div className="flex gap-2">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => changeLanguage(lang.code)}
          className={`px-3 py-1 rounded-md glass transition-all ${
            currentLang.startsWith(lang.code) ? 'bg-ai-purple text-white border-ai-purple' : 'text-gray-400 hover:text-white'
          }`}
        >
          {lang.name}
        </button>
      ))}
    </div>
  );
}
