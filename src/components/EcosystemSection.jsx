import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const EcosystemSection = () => {
  const { t } = useTranslation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="px-margin-page py-stack-lg bg-surface-container-low">
      <div className="max-w-container-max mx-auto">
        <motion.div 
          className="text-center mb-stack-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="font-headline-lg text-headline-lg mb-4">{t('ecosystem.title')}</h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto">{t('ecosystem.subtitle')}</p>
        </motion.div>
        <motion.div 
          className="grid md:grid-cols-3 gap-gutter"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.div variants={itemVariants} whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }} className="bg-surface rounded-3xl p-8 border border-outline-variant shadow-sm hover:shadow-md transition-all duration-300 group cursor-pointer">
            <div className="w-16 h-16 rounded-2xl bg-secondary-container flex items-center justify-center mb-6 text-primary">
              <span className="material-symbols-outlined text-4xl">delete_sweep</span>
            </div>
            <h3 className="font-headline-md text-headline-md mb-2">{t('ecosystem.supplier_title')}</h3>
            <p className="text-on-surface-variant mb-6">{t('ecosystem.supplier_desc')}</p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2 text-label-sm font-label-sm"><span className="material-symbols-outlined text-primary">check_circle</span> {t('ecosystem.supplier_li1')}</li>
              <li className="flex items-center gap-2 text-label-sm font-label-sm"><span className="material-symbols-outlined text-primary">check_circle</span> {t('ecosystem.supplier_li2')}</li>
            </ul>
            <Link to="/marketplace" className="text-primary font-label-sm flex items-center gap-1 group-hover:gap-3 transition-all">{t('ecosystem.supplier_link')} <span className="material-symbols-outlined">arrow_forward</span></Link>
          </motion.div>
          <motion.div variants={itemVariants} whileHover={{ y: -8, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" }} className="bg-primary text-on-primary rounded-3xl p-8 shadow-xl transition-all duration-300">
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-4xl">settings_suggest</span>
            </div>
            <h3 className="font-headline-md text-headline-md mb-2">{t('ecosystem.processor_title')}</h3>
            <p className="opacity-90 mb-6">{t('ecosystem.processor_desc')}</p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2 text-label-sm font-label-sm"><span className="material-symbols-outlined">star</span> {t('ecosystem.processor_li1')}</li>
              <li className="flex items-center gap-2 text-label-sm font-label-sm"><span className="material-symbols-outlined">star</span> {t('ecosystem.processor_li2')}</li>
            </ul>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-white text-primary px-6 py-2 rounded-full font-label-sm text-label-sm">{t('ecosystem.processor_btn')}</motion.button>
          </motion.div>
          <motion.div variants={itemVariants} whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }} className="bg-surface rounded-3xl p-8 border border-outline-variant shadow-sm hover:shadow-md transition-all duration-300 group cursor-pointer">
            <div className="w-16 h-16 rounded-2xl bg-secondary-container flex items-center justify-center mb-6 text-primary">
              <span className="material-symbols-outlined text-4xl">shopping_basket</span>
            </div>
            <h3 className="font-headline-md text-headline-md mb-2">{t('ecosystem.consumer_title')}</h3>
            <p className="text-on-surface-variant mb-6">{t('ecosystem.consumer_desc')}</p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2 text-label-sm font-label-sm"><span className="material-symbols-outlined text-primary">check_circle</span> {t('ecosystem.consumer_li1')}</li>
              <li className="flex items-center gap-2 text-label-sm font-label-sm"><span className="material-symbols-outlined text-primary">check_circle</span> {t('ecosystem.consumer_li2')}</li>
            </ul>
            <Link to="/marketplace" className="text-primary font-label-sm flex items-center gap-1 group-hover:gap-3 transition-all">{t('ecosystem.consumer_link')} <span className="material-symbols-outlined">arrow_forward</span></Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default EcosystemSection;
