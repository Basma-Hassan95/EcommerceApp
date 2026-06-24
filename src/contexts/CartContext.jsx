import React, { createContext, useState, useContext, useEffect } from 'react';
import {
  fetchCart,
  addToCartAPI,
  updateCartItemAPI,
  removeFromCartAPI,
  clearCartAPI,
} from '../services/api';
import { useAuth } from './AuthContext';

// ─── Context Create ────────────────────────────────────────────────────────
const CartContext = createContext();

// ─── Provider ─────────────────────────────────────────────────────────────
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [cartLoading, setCartLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  // User login hone pe backend se cart load karo
  useEffect(() => {
    if (isAuthenticated) {
      loadCartFromBackend();
    } else {
      // Logout hone pe local cart clear karo
      setCartItems([]);
    }
  }, [isAuthenticated]);

  // ── Backend se cart fetch karna ──────────────────────────────────────────
  const loadCartFromBackend = async () => {
    try {
      setCartLoading(true);
      const data = await fetchCart();
      // Backend response ko local format mein convert karo
      const formatted = (data.items || []).map((item) => ({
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

  // ── Add to Cart (same signature as before: addtoCart(product, size)) ─────
  const addtoCart = async (product, size) => {
    // Pehle local state update karo (fast UI response)
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.id === product.id && item.selectedSize === size
      );
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id && item.selectedSize === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...product, selectedSize: size, quantity: 1 }];
      }
    });

    // Phir backend sync karo (agar logged in hai)
    if (isAuthenticated) {
      try {
        await addToCartAPI(product.id, 1, size);
      } catch (error) {
        console.log('Cart sync error:', error.message);
        // Backend fail hone pe cart reload karo
        loadCartFromBackend();
      }
    }
  };

  // ── Remove from Cart ─────────────────────────────────────────────────────
  const removeFromCart = async (id, size) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => !(item.id === id && item.selectedSize === size))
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

  // ── Update Quantity ──────────────────────────────────────────────────────
  const updateQuantity = async (id, size, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(id, size);
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id && item.selectedSize === size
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

  // ── Clear Cart (order place ke baad) ─────────────────────────────────────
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

  // ── Total Price ──────────────────────────────────────────────────────────
  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  // ── Cart Item Count ──────────────────────────────────────────────────────
  const getCartCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartLoading,
        addtoCart,        // ← same naam, koi screen nahi tutegi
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

// ─── Custom Hook ──────────────────────────────────────────────────────────
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};