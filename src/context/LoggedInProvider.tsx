import React, { createContext, useMemo, useState } from "react";

export const LoggedInContext = createContext();
export const LoggedOutTriggeredContext = createContext();

const LoggedInProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [logoutTriggered, setLogoutTriggered] = useState(false);

  return (
    <LoggedInContext.Provider value={{ isLoggedIn, setIsLoggedIn }}>
      <LoggedOutTriggeredContext.Provider value={{ logoutTriggered, setLogoutTriggered }}>{children}</LoggedOutTriggeredContext.Provider>
    </LoggedInContext.Provider>
  );
};

export default LoggedInProvider;
