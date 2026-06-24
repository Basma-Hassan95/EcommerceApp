import React, { createContext, useState, useContext } from 'react';

const WishlistContext = createContext();

// ✅ Helper — backend _id aur local id dono handle karo
const getId = (item) => item._id || item.id;

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setwishlistItems] = useState([]);

  const addToWishlist = (product) => {
    setwishlistItems((prev) => {
      if (prev.find(item => getId(item) === getId(product))) {
        return prev; // already hai
      }
      return [...prev, product];
    });
  };

  const removeFromWishlist = (id) => {
    setwishlistItems((prev) => prev.filter(item => getId(item) !== id));
  };

  const isInWishlist = (id) => {
    return wishlistItems.some(item => getId(item) === id);
  };

  return (
    <WishlistContext.Provider value={{ wishlistItems, addToWishlist, removeFromWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within WishlistProvider');
  return context;
};