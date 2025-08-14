import React, { useContext, useState } from "react";
import * as Elements from "./SidebarElements.tsx";
import logo from "../../images/logo.png";
import * as Data from "./SidebarData.tsx";
import { MdCurrencyExchange, MdOutlineExpandMore } from "react-icons/md";
import { Avatar, Divider, Dropdown, Flex, Menu, MenuProps, theme } from "antd";
import { UserContext } from "../../context/UserContextProvider.tsx";
import { LoggedInContext } from "../../context/LoggedInProvider.tsx";
import useBreakpoint from "antd/es/grid/hooks/useBreakpoint";
import { CartContext } from "../../context/CartProvider.tsx";

interface Props {
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
}

const SidebarContent = ({ collapsed, setCollapsed }: Props) => {
  const { user } = useContext(UserContext);
  const { isLoggedIn } = useContext(LoggedInContext);
  const [imageOpened, setImageOpened] = useState(false);
  const { token } = theme.useToken();
  const screens = useBreakpoint();
  const isPhone = !screens.sm;
  const { badge } = useContext(CartContext);
  return (
    <Flex justify={"space-between"} vertical style={{ height: "100%" }}>
      <div style={{ paddingTop: "20px" }}>
        <Elements.LogoDiv token={token}>
          <Elements.Logo token={token} collapsed={collapsed.toString()} src={logo} alt={"logo"} />
          <Elements.SidebarLabel>{Data.topSideBarData.title}</Elements.SidebarLabel>
        </Elements.LogoDiv>

        <Menu
          selectable
          triggerSubMenuAction={"hover"}
          expandIcon={<MdOutlineExpandMore size={50} />}
          id={"menu-children"}
          defaultSelectedKeys={"events"}
          mode="inline"
          onSelect={() => isPhone && setCollapsed(true)}
          items={Data.sidebarData(isLoggedIn, badge)}
        />
      </div>

      {user && (
        <>
          <Elements.UserDiv>
            {!collapsed && (
              <Elements.UserSubDiv>
                <Elements.UserP token={token}>{user?.role}</Elements.UserP>
                <Elements.UserP token={token}>{user?.firstname + " " + user?.lastname}</Elements.UserP>
              </Elements.UserSubDiv>
            )}
            {user.profilePic && (
              <Elements.ProfileImageDiv>
                <Elements.UserImageSideBar onClick={() => setImageOpened(true)} src={user.profilePic} alt={"user image"} />
              </Elements.ProfileImageDiv>
            )}

            {imageOpened && (
              <Elements.ModalBackground isOpen={open} onClick={() => setImageOpened(false)}>
                <Elements.ModalContent onClick={(event) => event.stopPropagation()}>
                  <Elements.CloseButton onClick={() => setImageOpened(false)}>&times;</Elements.CloseButton>
                  <Elements.ModalImage src={user.profilePic} alt={"user profile pic zoomed in"} />
                </Elements.ModalContent>
              </Elements.ModalBackground>
            )}
          </Elements.UserDiv>
        </>
      )}
    </Flex>
  );
};

export default SidebarContent;
