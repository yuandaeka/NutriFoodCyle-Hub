import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [userRole, setUserRole] = useState('Supplier'); // 'Supplier', 'Community Processor', 'Consumer'

  const [marketplaceListings, setMarketplaceListings] = useState([
    {
      id: 1,
      title: 'Upcycled Veggie Crisps',
      description: 'Gourmet upcycled snacks made from vegetable trimmings.',
      price: 6.50,
      quantity: '50 packs',
      location: 'Local Hub',
      seller: 'Reno Noodle',
      category: 'Processed Food Product',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDAtJtPiTp4ktaMu15kFdxB2JjJovDd4ztPxv7TyIxaycJYLT1IJdXHNusH3qXQ1IvJ6Ne5idoWdIGIq3fP0Q8kU_rgxJ9cHQXgkQTzwXEQukaDLt-y03PvYcckKNmxekGigyUzB3QnfIjkzQ-C8izorDxaCXY18UAFduodd7glG58tUCpfL7gyl_lirxUNGzyidgGTiV_J2C27nkYUtAoiI7VUBHDY_cEAKi6U13isqKkwlySQFC3y3PGQdae7Ce7qRTghVaJ_qLE'
    },
    {
      id: 2,
      title: 'Zest Umami Seasoning',
      description: 'Vibrant organic seasonings and dried herbs.',
      price: 12.00,
      quantity: '20 jars',
      location: 'Downtown Market',
      seller: 'Spice Cycle',
      category: 'Processed Food Product',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8G9-5sdJ41lFnwy0q1cRln5gxrvQ8F6nPpR-AA52oAwGQLcKRS78eM-dzLosonVOEBfsP5yGWU7KTlR9B6JC9pk5fqrGJY6on4JwE9uFHp8_n68onDBm-fgawm92MQrbF2QRzk-WdDeSXa6EvRug_IimBvTPkQ5xoPnzqL--zZNu2sjusw6sI3b3607ZHgux6DcYg5xg9VjFeJAlQia5cD2X7TseI0mcEc3RounBzNNArTgpPNtmgDoPaLHy3X6qAYN_WCKAyV0Y'
    },
    {
      id: 3,
      title: 'Liquid Gold Plant Fuel',
      description: 'High-quality organic fertilizer derived from circular food waste.',
      price: 18.99,
      quantity: '100 bottles',
      location: 'Green Valley',
      seller: 'EcoGrow',
      category: 'Processed Food Product',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCza11wYo_INt6gyM82Qm9RwXDl6qatRaIolxmhh5vTH9wcOsWLdcCD2F6fRQeNq5iNvzAGG5u1GcCOvtjRmMuuB1LYxgS8YbAL7bYhE1DlBZr8F7E11dTMhy6jVgQfjtyWkjoQRrBJKH4yCTm-iEgXcaIgABwKU8DJb7Qaqdmk3NcfoJ8BHiHAGqBZVNgCYfM_dsDgIhf7kiU18E0yE8yB9VkCClb3T6iobbLbbFhSjqrh4DYcTW5andTja-AvMd0COnuR7oAHX8o'
    },
    {
      id: 4,
      title: 'Nutrient-Rich Cycle Flour',
      description: 'Protein flour made from upcycled grains.',
      price: 14.50,
      quantity: '30 bags',
      location: 'Westside Bakery',
      seller: 'Grain Loop',
      category: 'Processed Food Product',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBOjEX3g8b7R1MsRe-I-qiZgbGmZJSt2QI69WCYDOXJdAoO-ODNU8Rn_9H9cBaUOkKZi0MrQqkqt-Yephe5QE5I66AdWmxQyWGhOj6VWSOKlr16futAy5Yr063vQwkmHMdP9gcd2N1UDCw9yAIyl20DPbGpfY0j0BPK8CjV6XNj9N27mgky_vFB5wKOy1wjfjAWPJeA17qoU_L2VHX2a5jaAWhI2tMztI3cXlYpVk6vy6X_bq0Q53eCmjPPCE_QywCSuMX_x50P6Q'
    },
    {
      id: 5,
      title: 'Organic Vegetable Trimmings',
      description: 'Mixed vegetable peels and trimmings suitable for composting or broth.',
      price: 0,
      quantity: '10 lbs',
      location: 'City Center',
      seller: 'Local Resto',
      category: 'Waste Material',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4XMohQsUjmKocMQRRetIBTmy03vlYILKdsR8ZJ4EL5xMgnea_lgTSl_5UxZ7fZ9eapr70yYWauB6CTABIbWdMP48t-FSNVnNvDHtuX7dSQN3wfCsYSshfWwowd7DBehLm7oSW0X14-9NKFpzkV4XkMU_6PaiFAwpG1EEoYPNA-ghPBFLfhQeRrr1troDTwVZbAktlWdt0lF11H2GMBeq7jibUm0tO1hGTJHR0J4ZArqNCQmE5jT02WjySUvK1OpkrgUVdaZbboY0'
    }
  ]);

  const addListing = (listing) => {
    setMarketplaceListings([...marketplaceListings, { ...listing, id: Date.now() }]);
  };

  return (
    <AppContext.Provider value={{ userRole, setUserRole, marketplaceListings, addListing }}>
      {children}
    </AppContext.Provider>
  );
};
