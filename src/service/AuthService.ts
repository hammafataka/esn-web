import axios, { AxiosResponse } from "axios/index";
import { DefaultEmptyUser, UserModel } from "../data/User.ts";
import { useNavigate } from "react-router-dom";
import { useContext, useEffect } from "react";
import { LoggedInContext, LoggedOutTriggeredContext } from "../context/LoggedInProvider.tsx";
import { UserContext } from "../context/UserContextProvider.tsx";
import { useApi } from "../api/AxiosInstance.ts";
import { produce } from "immer";

interface Props {
  email?: string;
  password?: string;
  api: axios.AxiosInstance;
  setUser: (user: UserModel) => any;
}

export function clearLogout() {
  const navigate = useNavigate();
  const { setUser } = useContext(UserContext);
  const { setIsLoggedIn } = useContext(LoggedInContext);
  const { setLogoutTriggered } = useContext(LoggedOutTriggeredContext);

  setIsLoggedIn(false);
  setLogoutTriggered(true);
  setUser(DefaultEmptyUser);
  navigate("/login");
}

export async function logout(api) {
  return api
    .get("/user/logout")
    .then(() => {
      return true;
    })
    .catch((error) => {
      console.error(error);
      return false;
    });
}

export async function logInReloaded({ api, setUser }: Props) {
  return login({ email: "reload@user.com", password: "reloaded", api, setUser });
}

export async function login({ email, password, api, setUser }: Props) {
  const body = {
    email: email,
    password: password,
  };
  return await api
    .post<UserModel>(`/auth/signin`, body)
    .then((resp) => {
      const response = resp as AxiosResponse<UserModel>;
      const data = response.data;
      setUser(data);
      return true;
    })
    .catch((ex) => {
      console.error(ex);
      return false;
    });
}

export function checkLogInReloaded() {
  const setUser = useContext(UserContext).setUser;
  const { isLoggedIn, setIsLoggedIn } = useContext(LoggedInContext);
  const logoutTriggered = useContext(LoggedOutTriggeredContext).logoutTriggered;
  const api = useApi().api;
  return useEffect(() => {
    if (!isLoggedIn && !logoutTriggered) {
      logInReloaded({
        api,
        setUser,
      }).then((result) => setIsLoggedIn(result));
    }
  }, []);
}
