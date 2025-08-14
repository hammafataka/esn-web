import { useContext } from "react";
import { UserContext } from "../context/UserContextProvider.tsx";

export function isUserAdmin() {
  const { user } = useContext(UserContext);
  return user.role === "ADMIN";
}
