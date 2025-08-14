import React, { useState } from "react";
import { DefaultEmptyUser, UserModel } from "../data/User.ts";

export const UserContext = React.createContext();

const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState<UserModel>(DefaultEmptyUser);

  return <UserContext.Provider value={{ user, setUser }}>{children}</UserContext.Provider>;
};

export default UserContextProvider;
