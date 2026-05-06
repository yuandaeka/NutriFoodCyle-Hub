import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';

const Dashboard = () => {
  const { userRole, setUserRole, marketplaceListings, addListing } = useAppContext();
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [newListing, setNewListing] = useState({ title: '', description: '', price: 0, quantity: '', location: '' });

  const handleRoleChange = (e) => {
    setUserRole(e.target.value);
  };

  const handleAddListing = (e) => {
    e.preventDefault();
    addListing({
      ...newListing,
      seller: 'Current User',
      category: userRole === 'Supplier' ? 'Waste Material' : 'Processed Food Product',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8G9-5sdJ41lFnwy0q1cRln5gxrvQ8F6nPpR-AA52oAwGQLcKRS78eM-dzLosonVOEBfsP5yGWU7KTlR9B6JC9pk5fqrGJY6on4JwE9uFHp8_n68onDBm-fgawm92MQrbF2QRzk-WdDeSXa6EvRug_IimBvTPkQ5xoPnzqL--zZNu2sjusw6sI3b3607ZHgux6DcYg5xg9VjFeJAlQia5cD2X7TseI0mcEc3RounBzNNArTgpPNtmgDoPaLHy3X6qAYN_WCKAyV0Y'
    });
    setNewListing({ title: '', description: '', price: 0, quantity: '', location: '' });
    alert(t('dashboard.alert_success'));
  };

  const menuItems = [
    { key: 'Dashboard', label: t('dashboard.tab_dashboard') },
    { key: 'My Supplies', label: t('dashboard.tab_supplies') },
    { key: 'My Products', label: t('dashboard.tab_products') },
    { key: 'Orders', label: t('dashboard.tab_orders') },
    { key: 'Profile', label: t('dashboard.tab_profile') }
  ];

  const myListings = marketplaceListings.filter(l => l.seller === 'Current User' || (userRole === 'Supplier' && l.category === 'Waste Material') || (userRole === 'Community Processor' && l.category === 'Processed Food Product'));

  return (
    <motion.div 
      className="max-w-container-max mx-auto px-margin-page py-stack-lg flex flex-col md:flex-row gap-gutter min-h-[70vh]"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-surface rounded-2xl p-6 border border-outline-variant shadow-sm self-start">
        <h3 className="font-headline-md text-headline-md mb-6 text-primary">{t('dashboard.menu')}</h3>
        <nav className="flex flex-col gap-2">
          {menuItems.map(item => (
            <button
              key={item.key}
              onClick={() => setActiveTab(item.key)}
              className={`text-left px-4 py-2 rounded-lg font-label-sm transition-colors ${
                activeTab === item.key ? 'bg-primary-container text-on-primary-container' : 'hover:bg-surface-container text-on-surface-variant'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <motion.div 
        className="flex-1 space-y-6"
        key={activeTab}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="bg-surface rounded-2xl p-6 border border-outline-variant shadow-sm flex justify-between items-center">
          <div>
            <h2 className="font-headline-lg text-headline-lg">{t('dashboard.welcome')}</h2>
            <p className="text-on-surface-variant">{t('dashboard.viewing_as')} <span className="font-bold text-primary">{userRole === 'Supplier' ? t('dashboard.role_supplier') : userRole === 'Community Processor' ? t('dashboard.role_processor') : t('dashboard.role_consumer')}</span></p>
          </div>
          <div>
            <label className="text-sm font-label-sm mr-2 text-on-surface-variant">{t('dashboard.switch_role')}</label>
            <select 
              value={userRole} 
              onChange={handleRoleChange}
              className="bg-surface-container border border-outline-variant rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
            >
              <option value="Supplier">{t('dashboard.role_supplier')}</option>
              <option value="Community Processor">{t('dashboard.role_processor')}</option>
              <option value="Consumer">{t('dashboard.role_consumer')}</option>
            </select>
          </div>
        </div>

        {activeTab === 'Dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            {(userRole === 'Supplier' || userRole === 'Community Processor') && (
              <div className="bg-surface rounded-2xl p-6 border border-outline-variant shadow-sm">
                <h3 className="font-headline-md mb-4">{t('dashboard.create_listing')}</h3>
                <form onSubmit={handleAddListing} className="space-y-4">
                  <div>
                    <input type="text" placeholder={t('dashboard.ph_title')} required className="w-full bg-surface-container border border-outline-variant rounded-lg px-4 py-2" value={newListing.title} onChange={e => setNewListing({...newListing, title: e.target.value})} />
                  </div>
                  <div>
                    <textarea placeholder={t('dashboard.ph_desc')} required className="w-full bg-surface-container border border-outline-variant rounded-lg px-4 py-2" rows="3" value={newListing.description} onChange={e => setNewListing({...newListing, description: e.target.value})}></textarea>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder={t('dashboard.ph_qty')} required className="w-full bg-surface-container border border-outline-variant rounded-lg px-4 py-2" value={newListing.quantity} onChange={e => setNewListing({...newListing, quantity: e.target.value})} />
                    <input type="number" placeholder={t('dashboard.ph_price')} className="w-full bg-surface-container border border-outline-variant rounded-lg px-4 py-2" value={newListing.price} onChange={e => setNewListing({...newListing, price: parseFloat(e.target.value)})} />
                  </div>
                  <div>
                    <input type="text" placeholder={t('dashboard.ph_location')} required className="w-full bg-surface-container border border-outline-variant rounded-lg px-4 py-2" value={newListing.location} onChange={e => setNewListing({...newListing, location: e.target.value})} />
                  </div>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="w-full bg-primary text-on-primary py-2 rounded-lg font-label-sm hover:opacity-90 transition-opacity">{t('dashboard.btn_submit')}</motion.button>
                </form>
              </div>
            )}
            
            <div className="bg-surface rounded-2xl p-6 border border-outline-variant shadow-sm">
              <h3 className="font-headline-md mb-4">{t('dashboard.recent')}</h3>
              <ul className="space-y-4">
                {userRole === 'Supplier' && (
                  <li className="flex items-center gap-3 text-sm">
                    <span className="material-symbols-outlined text-primary">notifications</span>
                    {t('dashboard.act_supplier')}
                  </li>
                )}
                {userRole === 'Community Processor' && (
                  <li className="flex items-center gap-3 text-sm">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    {t('dashboard.act_processor')}
                  </li>
                )}
                {userRole === 'Consumer' && (
                  <li className="flex items-center gap-3 text-sm">
                    <span className="material-symbols-outlined text-primary">local_shipping</span>
                    {t('dashboard.act_consumer')}
                  </li>
                )}
              </ul>
            </div>
          </div>
        )}
        
        {(activeTab === 'My Supplies' || activeTab === 'My Products') && (
           <div className="bg-surface rounded-2xl p-6 border border-outline-variant shadow-sm">
              <h3 className="font-headline-md mb-6">{activeTab === 'My Supplies' ? t('dashboard.tab_supplies') : t('dashboard.tab_products')}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                <AnimatePresence>
                  {myListings.length > 0 ? myListings.map(item => (
                    <motion.div 
                      key={item.id} 
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      whileHover={{ y: -5, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                      className="border border-outline-variant rounded-xl overflow-hidden hover:border-primary transition-colors bg-surface-container-lowest"
                    >
                      <img src={item.image} alt={item.title} className="w-full h-32 object-cover" />
                      <div className="p-4">
                        <h4 className="font-bold text-md mb-1">{item.title}</h4>
                        <p className="text-sm text-on-surface-variant mb-2">{item.quantity} • ${item.price}</p>
                        <span className="text-xs bg-secondary-container text-on-secondary-container px-2 py-1 rounded-full">
                          {item.category === 'Waste Material' ? t('dashboard.cat_waste') : t('dashboard.cat_processed')}
                        </span>
                      </div>
                    </motion.div>
                  )) : (
                  <p className="text-on-surface-variant col-span-3">{t('dashboard.no_listings')}</p>
                )}
                </AnimatePresence>
              </div>
           </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
