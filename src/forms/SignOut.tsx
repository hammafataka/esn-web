import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { DefaultEmptyUser } from "../data/User.ts";
import { LoggedInContext, LoggedOutTriggeredContext } from "../context/LoggedInProvider.tsx";
import { logout } from "../service/AuthService.ts";
import { useApi } from "../api/AxiosInstance.ts";
import { UserContext } from "../context/UserContextProvider.tsx";

const SignOut = () => {
  const navigate = useNavigate();
  const { setUser } = useContext(UserContext);
  const { setIsLoggedIn } = useContext(LoggedInContext);
  const { setLogoutTriggered } = useContext(LoggedOutTriggeredContext);

  const { api } = useApi();
  setIsLoggedIn(false);
  setLogoutTriggered(true);
  setUser(DefaultEmptyUser);
  navigate("/sign-in");
  logout(api);
  return <div></div>;
};

export default SignOut;
