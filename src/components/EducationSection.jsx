import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const EducationSection = () => {
  const { t } = useTranslation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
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
          <h2 className="font-headline-lg text-headline-lg mb-2">{t('education_section.title')}</h2>
          <p className="text-on-surface-variant">{t('education_section.subtitle')}</p>
        </motion.div>
        <motion.div 
          className="grid md:grid-cols-3 gap-gutter"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.article variants={itemVariants} whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }} className="bg-surface rounded-2xl overflow-hidden border border-outline-variant hover:shadow-lg transition-all duration-300 flex flex-col">
            <img alt="Sustainability News" className="w-full h-48 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzibnSdiAb-HASAOhFD9SkA01ZRtx6iUBQsqHMyR9CKuWAri-hry8ReCagKbYrkiOWF-Y5ujE_E93YwODMQ22vT8HLZfB3gFtojvjTqObGDN31yIeWLw9eIjfsmRN6jqH37k7WSQFx2Gyn2SpWf2J7PkeJCUquJlPyMHq2I0JgsSGHyqSPRvlPWyLzraG13PPV5dUhbMh7eBa-g_L3FLYbtv0YZ75QQIoWfAavWJOHRJWNOssUyaGCrXvokuU1FHVRXanShyEId5U" />
            <div className="p-6 flex-grow flex flex-col">
              <div className="text-primary font-label-sm text-[12px] uppercase mb-2">{t('education_section.cat1')}</div>
              <h4 className="font-bold text-xl mb-3">{t('education_section.a1_title')}</h4>
              <p className="text-on-surface-variant text-sm mb-4 flex-grow">{t('education_section.a1_desc')}</p>
              <Link to="/education" className="text-primary font-label-sm mt-auto inline-block">{t('education_section.link')}</Link>
            </div>
          </motion.article>
          <motion.article variants={itemVariants} whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }} className="bg-surface rounded-2xl overflow-hidden border border-outline-variant hover:shadow-lg transition-all duration-300 flex flex-col">
            <img alt="Technology Future" className="w-full h-48 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWRsyiwEyhCJJlktQBQhJYwMdfkyzJeLP3ORz7nGE56ZzgPlhfJLHi7rarZcW9Kf1VuLyNp40biInCTr3nstKMB8-8RkZvrCkKllBAkG2AYKZsPYWezR0tatjOxPFy_A5gUguSXVdDELUSnWddxac-9b6PjXQx-U4iB45bGrmihjhidrvVgW8gamhELKQHIXnSFvA_uDdoJ-wkZ4yLlZ_Eu776YlJQWwwwTn00r6R9YMGefxNs-hn8kI61fXxDd08G3-ztmCBy1To" />
            <div className="p-6 flex-grow flex flex-col">
              <div className="text-primary font-label-sm text-[12px] uppercase mb-2">{t('education_section.cat2')}</div>
              <h4 className="font-bold text-xl mb-3">{t('education_section.a2_title')}</h4>
              <p className="text-on-surface-variant text-sm mb-4 flex-grow">{t('education_section.a2_desc')}</p>
              <Link to="/education" className="text-primary font-label-sm mt-auto inline-block">{t('education_section.link')}</Link>
            </div>
          </motion.article>
          <motion.article variants={itemVariants} whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }} className="bg-surface rounded-2xl overflow-hidden border border-outline-variant hover:shadow-lg transition-all duration-300 flex flex-col">
            <img alt="Community Connection" className="w-full h-48 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrUDdCrhyMD2DbfrRdoNA1i0J5v1-W2E7of3fPMf3hshGIYauI9SGAmnkqB0aw7sCTsMu1-UHLWJ-eyx9_ySz99wqiZkJwp6f3RhgXByOuWYAL2sjt5-K1KobJdGERPtLApmnrc9O6gE4oF6LL4gU7vNNQ5ALf7CqpYF47Ch-othDjy4qAq_6NIVkVSiDwllPvfABBm7rHqe-leNWaxOgIQhQPmE6HD0sZfFKLtCBY4TPVx68nP7MSWTzjmVPx56zFgcV_Oa6uuns" />
            <div className="p-6 flex-grow flex flex-col">
              <div className="text-primary font-label-sm text-[12px] uppercase mb-2">{t('education_section.cat3')}</div>
              <h4 className="font-bold text-xl mb-3">{t('education_section.a3_title')}</h4>
              <p className="text-on-surface-variant text-sm mb-4 flex-grow">{t('education_section.a3_desc')}</p>
              <Link to="/education" className="text-primary font-label-sm mt-auto inline-block">{t('education_section.link')}</Link>
            </div>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
};

export default EducationSection;
