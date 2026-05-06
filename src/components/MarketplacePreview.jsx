import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const MarketplacePreview = () => {
  const { marketplaceListings } = useAppContext();
  const { t } = useTranslation();
  
  // Get top 4 products for preview
  const previewProducts = marketplaceListings.filter(p => p.category === 'Processed Food Product').slice(0, 4);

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
    <section className="px-margin-page py-stack-lg">
      <div className="max-w-container-max mx-auto">
        <motion.div 
          className="flex justify-between items-center mb-stack-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="font-headline-lg text-headline-lg">{t('marketplace_preview.title')}</h2>
          <Link to="/marketplace" className="text-primary font-label-sm border-b-2 border-primary-container hover:text-primary-dark transition-colors">{t('marketplace_preview.link')}</Link>
        </motion.div>
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-gutter"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {previewProducts.map((product, index) => (
            <motion.div 
              key={product.id} 
              className="group cursor-pointer"
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              <div className="aspect-square rounded-3xl overflow-hidden mb-4 bg-surface-container relative">
                <img alt={product.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={product.image} />
                {index === 0 && (
                  <span className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[12px] font-bold text-primary">{t('marketplace_preview.badge')}</span>
                )}
              </div>
              <h4 className="font-bold text-lg">{product.title}</h4>
              <p className="text-on-surface-variant text-sm">${product.price.toFixed(2)}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default MarketplacePreview;
