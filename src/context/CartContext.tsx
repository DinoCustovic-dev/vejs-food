'use client';

import React, { createContext, ReactNode, useContext, useState } from 'react';
import { v4 as uuid } from 'uuid';

import { featureFlags } from '@/constant/config';

import { CartItem, Product } from '@/types/types';

// Tip za context state
interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  incrementQuantity: (id: string) => void;
  decrementQuantity: (id: string) => void;
  updateAddonQuantity: (
    itemId: string,
    addonId: string,
    increment: boolean,
  ) => void;
  clearCart: () => void;
  isCartEnabled: boolean;
}

// Kreiranje context-a
const CartContext = createContext<CartContextType | undefined>(undefined);

// Provider komponenta
export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const isCartEnabled = featureFlags.cart;

  const addToCart = (product: Product) => {
    if (!isCartEnabled) return;
    setCartItems((prevItems) => [
      ...prevItems,
      {
        id: uuid(),
        title: product.title,
        price: product.price,
        quantity: 1,
        addons:
          product.addons?.map((addonTitle) => ({
            id: uuid(),
            title: addonTitle,
            quantity: 1,
            price: 0,
          })) || [],
      },
    ]);
  };

  const removeFromCart = (id: string) => {
    if (!isCartEnabled) return;
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const incrementQuantity = (id: string) => {
    if (!isCartEnabled) return;
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const decrementQuantity = (id: string) => {
    if (!isCartEnabled) return;
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      ),
    );
  };

  const updateAddonQuantity = (
    itemId: string,
    addonId: string,
    increment: boolean,
  ) => {
    if (!isCartEnabled) return;
    setCartItems((prevItems) =>
      prevItems.map((item) => {
        if (item.id === itemId) {
          return {
            ...item,
            addons: item.addons.map((addon) =>
              addon.id === addonId
                ? {
                    ...addon,
                    quantity: increment
                      ? Math.min(addon.quantity + 1, 2)
                      : Math.max(addon.quantity - 1, 0),
                  }
                : addon,
            ),
          };
        }
        return item;
      }),
    );
  };

  const clearCart = () => {
    if (!isCartEnabled) return;
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        incrementQuantity,
        decrementQuantity,
        updateAddonQuantity,
        clearCart,
        isCartEnabled,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Hook za lakši pristup contextu
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw Error('useCart must be used within a CartProvider');
  }
  return context;
};
