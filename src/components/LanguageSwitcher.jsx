import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="flex items-center gap-2 font-label-sm text-sm text-on-surface-variant dark:text-outline-variant ml-4">
      <button 
        onClick={() => changeLanguage('en')}
        className={`hover:text-primary transition-colors ${i18n.language === 'en' ? 'text-primary font-bold' : ''}`}
      >
        EN
      </button>
      <span>|</span>
      <button 
        onClick={() => changeLanguage('id')}
        className={`hover:text-primary transition-colors ${i18n.language === 'id' || !i18n.language || i18n.language.startsWith('id') ? 'text-primary font-bold' : ''}`}
      >
        ID
      </button>
    </div>
  );
};

export default LanguageSwitcher;
