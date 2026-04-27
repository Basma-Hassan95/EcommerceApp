import { View, Text } from 'react-native'
import React, { createContext, useState, useContext } from 'react';


// Context create krna hai

const CartContext = createContext();

// Provider component -- sab screens ko cart data dyga

export const CartProvider =({children}) =>{
    const [cartItems, setCartItems] = useState([]);

    // Add to Cart

    const addtoCart = (product,size) => {
            setCartItems((prevItems) =>{
                // check krna hoga ky product with same size already exists hai 

                const existingItem = prevItems.find((item) => item.id === product.id && item.selectedSize === size);

                if(existingItem){
                    // Increase quantity

                    return prevItems.map((item) => item.id === product.id && item.selectedSize === size ? {...item, quantity: item.quantity + 1} : item)
                } else {
                    //  Add new item

                    return [...prevItems, {...product, selectedSize: size, quantity: 1}];
                }


            })
    };



// Remove from Cart

const removeFromCart = (id, size) =>{
    setCartItems((prevItems) => prevItems.filter((item) => !(item.id === id && item.selectedSize === size)));
};

// update quantity

const updateQuantity =(id,size, newQuantity) => {
    if(newQuantity < 1) {
        removeFromCart(id,size);
        return;
    }

    setCartItems((prevItems) => 
        prevItems.map((item) => 
            item.id === id && item.selectedSize === size
             ? {...item, quantity: newQuantity}
             : item
        )
    )
};

// Get total price

const getTotalPrice = () => {
    return cartItems.reduce((total,item)=> total + item.price * item.quantity, 0);
};

// Get Cart item count

const getCartCount = () =>{
    return cartItems.reduce((total, item) => total + item.quantity, 0 );
};

return(
    <CartContext.Provider
    value={{
        cartItems,
        addtoCart,
        removeFromCart,
        updateQuantity,
        getTotalPrice,
        getCartCount,
    }}
    >
        {children}

    </CartContext.Provider>
)
 }

 // Custom Hook - useCart (easy access ky lye)

 export const useCart = () =>{
    const context = useContext(CartContext);
    if(!context){
        throw new Error('useCart must be used within CartProvider')
    }
    return context;
 }