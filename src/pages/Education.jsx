import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const Education = () => {
  const { t } = useTranslation();

  const articles = [
    {
      id: 1,
      category: t('education_section.cat1'),
      title: t('education_section.a1_title'),
      description: t('education.a1_desc'),
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzibnSdiAb-HASAOhFD9SkA01ZRtx6iUBQsqHMyR9CKuWAri-hry8ReCagKbYrkiOWF-Y5ujE_E93YwODMQ22vT8HLZfB3gFtojvjTqObGDN31yIeWLw9eIjfsmRN6jqH37k7WSQFx2Gyn2SpWf2J7PkeJCUquJlPyMHq2I0JgsSGHyqSPRvlPWyLzraG13PPV5dUhbMh7eBa-g_L3FLYbtv0YZ75QQIoWfAavWJOHRJWNOssUyaGCrXvokuU1FHVRXanShyEId5U'
    },
    {
      id: 2,
      category: t('education_section.cat2'),
      title: t('education_section.a2_title'),
      description: t('education.a2_desc'),
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWRsyiwEyhCJJlktQBQhJYwMdfkyzJeLP3ORz7nGE56ZzgPlhfJLHi7rarZcW9Kf1VuLyNp40biInCTr3nstKMB8-8RkZvrCkKllBAkG2AYKZsPYWezR0tatjOxPFy_A5gUguSXVdDELUSnWddxac-9b6PjXQx-U4iB45bGrmihjhidrvVgW8gamhELKQHIXnSFvA_uDdoJ-wkZ4yLlZ_Eu776YlJQWwwwTn00r6R9YMGefxNs-hn8kI61fXxDd08G3-ztmCBy1To'
    },
    {
      id: 3,
      category: t('education_section.cat3'),
      title: t('education_section.a3_title'),
      description: t('education.a3_desc'),
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrUDdCrhyMD2DbfrRdoNA1i0J5v1-W2E7of3fPMf3hshGIYauI9SGAmnkqB0aw7sCTsMu1-UHLWJ-eyx9_ySz99wqiZkJwp6f3RhgXByOuWYAL2sjt5-K1KobJdGERPtLApmnrc9O6gE4oF6LL4gU7vNNQ5ALf7CqpYF47Ch-othDjy4qAq_6NIVkVSiDwllPvfABBm7rHqe-leNWaxOgIQhQPmE6HD0sZfFKLtCBY4TPVx68nP7MSWTzjmVPx56zFgcV_Oa6uuns'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <motion.div 
      className="max-w-container-max mx-auto px-margin-page py-stack-lg min-h-[70vh]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div 
        className="mb-stack-lg border-b border-outline-variant pb-8"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <h1 className="font-headline-xl text-headline-xl mb-4">{t('education.title')}</h1>
        <p className="text-on-surface-variant max-w-3xl text-lg">{t('education.subtitle')}</p>
      </motion.div>

      <motion.div 
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-gutter"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {articles.map(article => (
          <motion.article 
            key={article.id} 
            variants={itemVariants}
            whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
            className="bg-surface rounded-3xl overflow-hidden border border-outline-variant hover:border-primary hover:shadow-xl transition-colors duration-300 flex flex-col group cursor-pointer"
          >
            <div className="relative h-64 overflow-hidden">
              <img alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={article.image} />
            </div>
            <div className="p-8 flex-grow flex flex-col">
              <div className="text-primary font-label-sm text-[12px] uppercase mb-3 tracking-widest">{article.category}</div>
              <h4 className="font-headline-md text-xl mb-4">{article.title}</h4>
              <p className="text-on-surface-variant text-sm mb-6 flex-grow leading-relaxed">{article.description}</p>
              <div className="flex items-center gap-2 text-primary font-label-sm group-hover:gap-4 transition-all mt-auto">
                {t('education.read_full')} <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Education;
