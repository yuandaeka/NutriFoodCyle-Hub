import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-surface-container-low dark:bg-surface-container-lowest border-t border-outline-variant mt-auto overflow-hidden">
      <motion.div 
        className="max-w-container-max mx-auto px-margin-page py-stack-lg flex flex-col md:flex-row justify-between items-start gap-stack-lg"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-sm">
          <div className="font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed mb-4">{t('footer.title')}</div>
          <p className="text-on-surface-variant text-sm mb-6">{t('footer.desc')}</p>
          <div className="flex gap-4">
            <span className="material-symbols-outlined text-secondary hover:text-primary cursor-pointer">menu_book</span>
            <span className="material-symbols-outlined text-secondary hover:text-primary cursor-pointer">share</span>
            <span className="material-symbols-outlined text-secondary hover:text-primary cursor-pointer">public</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-stack-lg">
          <div className="space-y-4">
            <h5 className="font-label-sm text-on-surface uppercase">{t('footer.company')}</h5>
            <nav className="flex flex-col gap-2">
              <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary underline opacity-80 hover:opacity-100 transition-opacity" href="#">{t('footer.about')}</a>
              <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary underline opacity-80 hover:opacity-100 transition-opacity" href="#">{t('footer.report')}</a>
              <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary underline opacity-80 hover:opacity-100 transition-opacity" href="#">{t('footer.roles')}</a>
            </nav>
          </div>
          <div className="space-y-4">
            <h5 className="font-label-sm text-on-surface uppercase">{t('footer.legal')}</h5>
            <nav className="flex flex-col gap-2">
              <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary underline opacity-80 hover:opacity-100 transition-opacity" href="#">{t('footer.privacy')}</a>
              <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary underline opacity-80 hover:opacity-100 transition-opacity" href="#">{t('footer.terms')}</a>
            </nav>
          </div>
        </div>
      </motion.div>
      <div className="max-w-container-max mx-auto px-margin-page py-6 border-t border-outline-variant/30 text-center md:text-left">
        <p className="font-label-sm text-label-sm text-on-surface-variant">{t('footer.copyright')}</p>
      </div>
    </footer>
  );
};

export default Footer;
