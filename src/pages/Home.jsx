import React from 'react';
import Hero from '../components/Hero';
import EcosystemSection from '../components/EcosystemSection';
import Features from '../components/Features';
import CommunitySection from '../components/CommunitySection';
import MarketplacePreview from '../components/MarketplacePreview';
import EducationSection from '../components/EducationSection';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const Home = () => {
  const { t } = useTranslation();

  return (
    <>
      <Hero />
      <EcosystemSection />
      <Features />
      <CommunitySection />
      <MarketplacePreview />
      <EducationSection />
      
      {/* Final CTA */}
      <section className="px-margin-page py-[100px] text-center">
        <motion.div 
          className="max-w-3xl mx-auto bg-primary py-16 px-8 rounded-[48px] text-on-primary shadow-2xl relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-white/10 rounded-full blur-3xl"></div>
          <h2 className="font-headline-xl text-headline-xl mb-6">{t('cta.title')}</h2>
          <p className="text-body-lg opacity-90 mb-10 max-w-xl mx-auto">{t('cta.subtitle')}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/dashboard" className="bg-white text-primary px-10 py-4 rounded-full font-label-sm text-label-sm shadow-lg block">{t('cta.btn_start')}</Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/community" className="bg-primary-container text-on-primary-container px-10 py-4 rounded-full font-label-sm text-label-sm shadow-lg block">{t('cta.btn_partner')}</Link>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default Home;
