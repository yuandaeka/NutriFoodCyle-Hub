import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const Features = () => {
  const { t } = useTranslation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section className="px-margin-page py-stack-lg overflow-hidden">
      <div className="max-w-container-max mx-auto">
        <motion.div 
          className="flex flex-col md:flex-row justify-between items-end gap-stack-md mb-stack-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="max-w-xl">
            <h2 className="font-headline-lg text-headline-lg mb-2">{t('features.title')}</h2>
            <p className="text-on-surface-variant">{t('features.subtitle')}</p>
          </div>
        </motion.div>
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-gutter"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.div variants={itemVariants} whileHover={{ scale: 1.03, y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }} className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant hover:border-primary transition-all duration-300 cursor-pointer">
            <span className="material-symbols-outlined text-primary mb-4 text-3xl">school</span>
            <h4 className="font-headline-md text-[18px] mb-2">{t('features.f1_title')}</h4>
            <p className="text-on-surface-variant text-sm">{t('features.f1_desc')}</p>
          </motion.div>
          <motion.div variants={itemVariants} whileHover={{ scale: 1.03, y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }} className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant hover:border-primary transition-all duration-300 cursor-pointer">
            <span className="material-symbols-outlined text-primary mb-4 text-3xl">hub</span>
            <h4 className="font-headline-md text-[18px] mb-2">{t('features.f2_title')}</h4>
            <p className="text-on-surface-variant text-sm">{t('features.f2_desc')}</p>
          </motion.div>
          <motion.div variants={itemVariants} whileHover={{ scale: 1.03, y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }} className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant hover:border-primary transition-all duration-300 cursor-pointer">
            <span className="material-symbols-outlined text-primary mb-4 text-3xl">groups</span>
            <h4 className="font-headline-md text-[18px] mb-2">{t('features.f3_title')}</h4>
            <p className="text-on-surface-variant text-sm">{t('features.f3_desc')}</p>
          </motion.div>
          <motion.div variants={itemVariants} whileHover={{ scale: 1.03, y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }} className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant hover:border-primary transition-all duration-300 cursor-pointer">
            <span className="material-symbols-outlined text-primary mb-4 text-3xl">recycling</span>
            <h4 className="font-headline-md text-[18px] mb-2">{t('features.f4_title')}</h4>
            <p className="text-on-surface-variant text-sm">{t('features.f4_desc')}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
