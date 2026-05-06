import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const CommunitySection = () => {
  const { t } = useTranslation();

  return (
    <section className="px-margin-page py-stack-lg bg-surface">
      <div className="max-w-container-max mx-auto">
        <motion.div 
          className="glass-card rounded-[40px] overflow-hidden flex flex-col lg:flex-row"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          whileHover={{ boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.1)" }}
        >
          <div className="lg:w-1/2">
            <img alt="Reno Noodle Partnership" className="w-full h-full object-cover min-h-[400px]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDp1L5VlVoIsmPN1o-oCvivhnAEwL4Io7W-_Ghs6yrWd9B5VWn9cT1qb8NjZjimqwQ57tWdFBSn-mRLyivFKUAnJDIPT4GJE5BQ9ecHCb0jZC5YG3byuxr-4g5KgDHIpuHosdGYeG8Lzcx_wtTV1lUzlYbQ3F3lqVO9n743TqBXVLCgfgQjNCSOkUYUsMn565ZkV49-NoGuAyE6Lnjkpk4hbZIc-4X1UwFWFljcEHBAe5pPmT2klLxknIFsCiIOAtigdPkcrrQ8-3I" />
          </div>
          <div className="lg:w-1/2 p-12 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-primary mb-4">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
              <span className="font-label-sm">{t('community_section.badge')}</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg mb-4">{t('community_section.title')}</h2>
            <p className="text-on-surface-variant text-body-lg mb-8">{t('community_section.quote')}</p>
            <motion.div whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
              <Link to="/community" className="flex items-center gap-4 cursor-pointer group">
                <div className="bg-primary-container h-1 w-20 rounded-full group-hover:w-24 transition-all"></div>
                <span className="font-label-sm uppercase tracking-widest text-primary">{t('community_section.link')}</span>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CommunitySection;
