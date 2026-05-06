import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';

const Marketplace = () => {
  const { marketplaceListings } = useAppContext();
  const { t } = useTranslation();
  const [filter, setFilter] = useState('All');

  const filteredListings = filter === 'All' 
    ? marketplaceListings 
    : marketplaceListings.filter(l => l.category === filter);

  return (
    <motion.div 
      className="max-w-container-max mx-auto px-margin-page py-stack-lg min-h-[70vh]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col md:flex-row justify-between items-center mb-stack-lg gap-4">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h1 className="font-headline-xl text-headline-xl mb-2">{t('marketplace.title')}</h1>
          <p className="text-on-surface-variant">{t('marketplace.subtitle')}</p>
        </motion.div>
        <motion.div 
          className="flex gap-2"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <motion.button 
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => setFilter('All')}
            className={`px-4 py-2 rounded-full font-label-sm transition-colors ${filter === 'All' ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface-variant hover:bg-surface-variant'}`}
          >
            {t('marketplace.filter_all')}
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => setFilter('Processed Food Product')}
            className={`px-4 py-2 rounded-full font-label-sm transition-colors ${filter === 'Processed Food Product' ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface-variant hover:bg-surface-variant'}`}
          >
            {t('marketplace.filter_processed')}
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => setFilter('Waste Material')}
            className={`px-4 py-2 rounded-full font-label-sm transition-colors ${filter === 'Waste Material' ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface-variant hover:bg-surface-variant'}`}
          >
            {t('marketplace.filter_waste')}
          </motion.button>
        </motion.div>
      </div>

      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-gutter">
        <AnimatePresence>
          {filteredListings.map((product) => (
            <motion.div 
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
              key={product.id} 
              className="group cursor-pointer bg-surface rounded-3xl border border-outline-variant hover:border-primary transition-colors overflow-hidden flex flex-col"
            >
              <div className="aspect-square overflow-hidden bg-surface-container relative">
                <img alt={product.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={product.image} />
                <span className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2 py-1 rounded-md text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                  {product.category === 'Waste Material' ? t('dashboard.cat_waste') : t('dashboard.cat_processed')}
                </span>
              </div>
              <div className="p-4 flex-grow flex flex-col">
                <h4 className="font-bold text-lg mb-1">{product.title}</h4>
                <p className="text-on-surface-variant text-sm mb-2">{product.seller} • {product.location}</p>
                <p className="text-sm text-on-surface-variant line-clamp-2 mb-4 flex-grow">{product.description}</p>
                <div className="flex justify-between items-center mt-auto">
                  <span className="font-bold text-primary">${product.price.toFixed(2)}</span>
                  <span className="text-xs bg-secondary-container text-on-secondary-container px-2 py-1 rounded-full">{product.quantity}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default Marketplace;
