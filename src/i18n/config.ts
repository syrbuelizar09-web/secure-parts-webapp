import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      "welcome": "Welcome to TruckParts AI",
      "search_placeholder": "I need brake pads for a 2018 Peterbilt 579",
      "vin_placeholder": "Enter 17-character VIN",
      "brand": "Brand",
      "model": "Model",
      "year": "Year",
      "engine": "Engine",
      "part": "Part Name",
      "search": "Search",
      "vin_lookup": "VIN Lookup",
      "manual_search": "Manual Search",
      "chat": "AI Chat",
      "buy": "Buy",
      "details": "Details",
      "results_for": "Here's what I found for your {{part}}:"
    }
  },
  es: {
    translation: {
      "welcome": "Bienvenido a TruckParts AI",
      "search_placeholder": "Necesito pastillas de freno para un Peterbilt 579 de 2018",
      "vin_placeholder": "Ingrese el VIN de 17 caracteres",
      "brand": "Marca",
      "model": "Modelo",
      "year": "Año",
      "engine": "Motor",
      "part": "Nombre de la pieza",
      "search": "Buscar",
      "vin_lookup": "Búsqueda de VIN",
      "manual_search": "Búsqueda Manual",
      "chat": "Chat de IA",
      "buy": "Comprar",
      "details": "Detalles",
      "results_for": "Esto es lo que encontré para sus {{part}}:"
    }
  },
  ru: {
    translation: {
      "welcome": "Добро пожаловать в TruckParts AI",
      "search_placeholder": "Мне нужны тормозные колодки для Peterbilt 579 2018 года",
      "vin_placeholder": "Введите 17-значный VIN",
      "brand": "Марка",
      "model": "Модель",
      "year": "Год",
      "engine": "Двигатель",
      "part": "Название детали",
      "search": "Поиск",
      "vin_lookup": "Поиск по VIN",
      "manual_search": "Ручной поиск",
      "chat": "ИИ Чат",
      "buy": "Купить",
      "details": "Подробнее",
      "results_for": "Вот что я нашел для ваших {{part}}:"
    }
  },
  ua: {
    translation: {
      "welcome": "Ласкаво просимо до TruckParts AI",
      "search_placeholder": "Мені потрібні гальмівні колодки для Peterbilt 579 2018 року",
      "vin_placeholder": "Введіть 17-значний VIN",
      "brand": "Марка",
      "model": "Модель",
      "year": "Рік",
      "engine": "Двигун",
      "part": "Назва деталі",
      "search": "Пошук",
      "vin_lookup": "Пошук за VIN",
      "manual_search": "Ручний пошук",
      "chat": "ШІ Чат",
      "buy": "Купити",
      "details": "Детальніше",
      "results_for": "Ось що я знайшов для ваших {{part}}:"
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
