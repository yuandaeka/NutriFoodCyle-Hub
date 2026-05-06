import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const Community = () => {
  const { t } = useTranslation();

  const partners = [
    {
      id: 1,
      name: 'Reno Noodle',
      role: t('community.p1_role'),
      description: t('community.p1_desc'),
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDp1L5VlVoIsmPN1o-oCvivhnAEwL4Io7W-_Ghs6yrWd9B5VWn9cT1qb8NjZjimqwQ57tWdFBSn-mRLyivFKUAnJDIPT4GJE5BQ9ecHCb0jZC5YG3byuxr-4g5KgDHIpuHosdGYeG8Lzcx_wtTV1lUzlYbQ3F3lqVO9n743TqBXVLCgfgQjNCSOkUYUsMn565ZkV49-NoGuAyE6Lnjkpk4hbZIc-4X1UwFWFljcEHBAe5pPmT2klLxknIFsCiIOAtigdPkcrrQ8-3I'
    },
    {
      id: 2,
      name: 'Westside Bakery',
      role: t('community.p2_role'),
      description: t('community.p2_desc'),
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrUDdCrhyMD2DbfrRdoNA1i0J5v1-W2E7of3fPMf3hshGIYauI9SGAmnkqB0aw7sCTsMu1-UHLWJ-eyx9_ySz99wqiZkJwp6f3RhgXByOuWYAL2sjt5-K1KobJdGERPtLApmnrc9O6gE4oF6LL4gU7vNNQ5ALf7CqpYF47Ch-othDjy4qAq_6NIVkVSiDwllPvfABBm7rHqe-leNWaxOgIQhQPmE6HD0sZfFKLtCBY4TPVx68nP7MSWTzjmVPx56zFgcV_Oa6uuns'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <motion.div 
      className="max-w-container-max mx-auto px-margin-page py-stack-lg min-h-[70vh]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div 
        className="text-center mb-stack-lg"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <h1 className="font-headline-xl text-headline-xl mb-4">{t('community.title')}</h1>
        <p className="text-on-surface-variant max-w-2xl mx-auto text-lg">{t('community.subtitle')}</p>
      </motion.div>

      <motion.div 
        className="space-y-12"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {partners.map((partner, index) => (
          <motion.div variants={itemVariants} key={partner.id} className={`glass-card rounded-[40px] overflow-hidden flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
            <div className="lg:w-1/2">
              <img alt={partner.name} className="w-full h-full object-cover min-h-[400px]" src={partner.image} />
            </div>
            <div className="lg:w-1/2 p-12 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-primary mb-4">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                <span className="font-label-sm">{partner.role}</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg mb-4">{partner.name}</h2>
              <p className="text-on-surface-variant text-body-lg mb-8">{partner.description}</p>
              <motion.div whileHover={{ x: 5 }} className="flex items-center gap-4 cursor-pointer group w-max">
                <div className="bg-primary-container h-1 w-20 rounded-full group-hover:w-24 transition-all"></div>
                <span className="font-label-sm uppercase tracking-widest text-primary">{t('community.view_profile')}</span>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Community;
