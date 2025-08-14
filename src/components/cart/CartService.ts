import { useContext } from "react";
import { CartContext } from "../../context/CartProvider.tsx";
import { CartItem } from "./CartItem.ts";

export function incrementItemCount(item: CartItem) {
  const { setCartItems } = useContext(CartContext);
  setCartItems((prevItems) =>
    prevItems.map((cartItem) => {
      if (cartItem.id === item.id) {
        return { ...cartItem, count: cartItem.count + 1 };
      }
      return cartItem;
    }),
  );
}

export function decrementItemCount(item: CartItem) {
  const { setCartItems } = useContext(CartContext);
  setCartItems((prevItems) =>
    prevItems
      .filter((cartItem) => cartItem.id !== item.id || cartItem.count > 1) // Remove if count is 1
      .map((cartItem) => {
        if (cartItem.id === item.id) {
          return { ...cartItem, count: cartItem.count - 1 };
        }
        return cartItem;
      }),
  );
}
