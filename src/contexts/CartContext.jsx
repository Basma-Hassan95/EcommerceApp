import React, { createContext, useState, useContext, useEffect } from 'react';
import {
  fetchCart,
  addToCartAPI,
  updateCartItemAPI,
  removeFromCartAPI,
  clearCartAPI,
} from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

// ✅ Helper — backend _id aur local id dono handle
const getId = (item) => item._id || item.id;

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [cartLoading, setCartLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      loadCartFromBackend();
    } else {
      setCartItems([]);
    }
  }, [isAuthenticated]);

  const loadCartFromBackend = async () => {
    try {
      setCartLoading(true);
      const data = await fetchCart();
      const formatted = (data.items || []).map((item) => ({
        _id: item.productId?._id || item.productId,
        id: item.productId?._id || item.productId,
        name: item.productId?.name,
        price: item.productId?.price,
        image: item.productId?.image,
        selectedSize: item.size,
        quantity: item.quantity,
      }));
      setCartItems(formatted);
    } catch (error) {
      console.log('Cart load error:', error.message);
    } finally {
      setCartLoading(false);
    }
  };

  const addtoCart = async (product, size) => {
    const productId = getId(product);

    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => getId(item) === productId && item.selectedSize === size
      );
      if (existingItem) {
        return prevItems.map((item) =>
          getId(item) === productId && item.selectedSize === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...product, selectedSize: size, quantity: 1 }];
      }
    });

    if (isAuthenticated) {
      try {
        await addToCartAPI(productId, 1, size);
      } catch (error) {
        console.log('Cart sync error:', error.message);
        loadCartFromBackend();
      }
    }
  };

  const removeFromCart = async (id, size) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => !(getId(item) === id && item.selectedSize === size))
    );
    if (isAuthenticated) {
      try {
        await removeFromCartAPI(id, size);
      } catch (error) {
        console.log('Remove cart sync error:', error.message);
        loadCartFromBackend();
      }
    }
  };

  const updateQuantity = async (id, size, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(id, size);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        getId(item) === id && item.selectedSize === size
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
    if (isAuthenticated) {
      try {
        await updateCartItemAPI(id, newQuantity, size);
      } catch (error) {
        console.log('Update cart sync error:', error.message);
        loadCartFromBackend();
      }
    }
  };

  const clearCart = async () => {
    setCartItems([]);
    if (isAuthenticated) {
      try {
        await clearCartAPI();
      } catch (error) {
        console.log('Clear cart error:', error.message);
      }
    }
  };

  const getTotalPrice = () =>
    cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const getCartCount = () =>
    cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartLoading,
        addtoCart,
        removeFromCart,
        updateQuantity,
        getTotalPrice,
        getCartCount,
        clearCart,
        refreshCart: loadCartFromBackend,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};