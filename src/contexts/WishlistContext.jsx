import React, { createContext, useState, useContext } from 'react';

const WishlistContext = createContext();

<<<<<<< HEAD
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
=======
export const WishlistProvider= ({children})=>{
    const[wishlistItems, setwishlistItems] = useState([]);

    const addToWishlist = (product) =>{
        setwishlistItems((prev)=>{
        
            // Check if already in wishlist
               
            if(prev.find(item => item.id === product.id)){
                return prev; // already hai tw kuch mat karo
            }
            return [...prev,product]
        });
    };

    const removeFromWishlist = (id) =>{
        setwishlistItems((prev) => prev.filter(item => item.id !== id));
    };

    const isInWishlist = (id) =>{
        return wishlistItems.some(item => item.id === id);
    };

    return(
           <WishlistContext.Provider value ={{wishlistItems, addToWishlist, removeFromWishlist,isInWishlist}}>
              {children}
           </WishlistContext.Provider>
    )
}

export const useWishlist = () =>{
    const context = useContext(WishlistContext)
    if(!context) throw new Error('useWishlist must be used within WishlistProvider')
        return context;
}
>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
