import React, { createContext, useEffect, useState } from "react";
import { CartItem } from "../components/cart/CartItem.ts";

export const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [badge, setBadge] = useState(cartItems.length);
  useEffect(() => {
    setBadge(cartItems.length);
  }, [cartItems, setCartItems]);

  return <CartContext.Provider value={{ cartItems, setCartItems, badge }}>{children}</CartContext.Provider>;
};

export default CartProvider;
