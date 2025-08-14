import React from "react";
import LoggedInProvider from "../context/LoggedInProvider.tsx";
import UserContextProvider from "../context/UserContextProvider.tsx";
import CartProvider from "../context/CartProvider.tsx";

const AppProviders = ({ children }) => {
  return (
    <LoggedInProvider>
      <UserContextProvider>
        <CartProvider>{children}</CartProvider>
      </UserContextProvider>
    </LoggedInProvider>
  );
};

export default AppProviders;
