import React from "react";
import * as FaIcons from "react-icons/fa";
import * as IoIcons from "react-icons/io";
import { RxCalendar } from "react-icons/rx";
import { PiHandWavingBold } from "react-icons/pi";
import { BsPersonArmsUp } from "react-icons/bs";
import { Link } from "react-router-dom";
import { TiShoppingCart } from "react-icons/ti";
import { Badge } from "antd";

interface TopSidebarData {
  title: string;
  icon: React.JSX.Element;
}

export const topSideBarData: TopSidebarData = {
  title: "ESN Zlin Dashboard",
  icon: <FaIcons.FaStarOfLife size={40} color={"blue"} />,
};

export function sidebarData(isLoggedIn: boolean, badge: number) {
  const style = { textDecoration: "none" };
  return [
    {
      title: "Events",
      icon: <RxCalendar size={30} />,
      label: (
        <Link style={style} to="/events">
          Events
        </Link>
      ),
    },
    {
      title: "For Internationals",
      label: (
        <Link style={style} to={"/internationals"}>
          For Internationals
        </Link>
      ),
      icon: <PiHandWavingBold size={30} />,
    },
    {
      title: "For locals",
      label: (
        <Link style={style} to={"/locals"}>
          For locals
        </Link>
      ),
      icon: <BsPersonArmsUp size={30} />,
    },
    {
      title: "Buddy System",
      label: (
        <Link style={style} to={"/buddy-sys"}>
          Buddy System
        </Link>
      ),
      children: [
        {
          key: 1,
          label: <p>what is buddy system</p>,
          path: "/",
          icon: <FaIcons.FaQuestion />,
        },
      ],
      icon: <FaIcons.FaUserFriends size={30} />,
    },
    {
      label: (
        <Link style={style} to={"/cart"}>
          Cart
        </Link>
      ),
      icon: (
        <Badge count={badge} size="small">
          <TiShoppingCart size={30} />
        </Badge>
      ),
    },
    {
      label: isLoggedIn ? (
        <Link style={style} to={"/sign-out"}>
          Sign Out
        </Link>
      ) : (
        <Link style={style} to={"/sign-in"}>
          Sign in
        </Link>
      ),
      icon: isLoggedIn ? <IoIcons.IoIosLogOut size={30} /> : <IoIcons.IoIosLogIn size={30} />,
    },
  ];
}
