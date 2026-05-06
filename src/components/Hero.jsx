import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden px-margin-page py-stack-lg">
      <div className="max-w-container-max mx-auto grid lg:grid-cols-2 gap-gutter items-center">
        <motion.div 
          className="space-y-stack-md"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-block bg-secondary-container text-on-secondary-container px-4 py-1 rounded-full font-label-sm text-label-sm">{t('hero.badge')}</span>
          <h1 className="font-headline-xl text-headline-xl text-on-background leading-tight">{t('hero.title')}</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">{t('hero.subtitle')}</p>
          <div className="flex flex-wrap gap-4">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-on-primary px-8 py-4 rounded-full font-label-sm text-label-sm hover:shadow-lg transition-shadow"
            >
              {t('hero.join_btn')}
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-primary text-primary px-8 py-4 rounded-full font-label-sm text-label-sm hover:bg-primary/5 transition-colors"
            >
              {t('hero.learn_btn')}
            </motion.button>
          </div>
        </motion.div>
        <motion.div 
          className="relative"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        >
          <div className="absolute inset-0 bg-primary-container/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
          <img alt="Circular Food Ecosystem" className="rounded-3xl shadow-2xl w-full h-[500px] object-cover border-4 border-surface-container" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4XMohQsUjmKocMQRRetIBTmy03vlYILKdsR8ZJ4EL5xMgnea_lgTSl_5UxZ7fZ9eapr70yYWauB6CTABIbWdMP48t-FSNVnNvDHtuX7dSQN3wfCsYSshfWwowd7DBehLm7oSW0X14-9NKFpzkV4XkMU_6PaiFAwpG1EEoYPNA-ghPBFLfhQeRrr1troDTwVZbAktlWdt0lF11H2GMBeq7jibUm0tO1hGTJHR0J4ZArqNCQmE5jT02WjySUvK1OpkrgUVdaZbboY0" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
