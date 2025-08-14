import React from "react";
import { checkLogInReloaded } from "../service/AuthService.ts";

const AppInitializer = ({ children }) => {
  checkLogInReloaded();
  return <>{children}</>;
};

export default AppInitializer;
