import React from "react";
import { Drawer, Flex, Layout, theme } from "antd";
import useBreakpoint from "antd/es/grid/hooks/useBreakpoint";
import SidebarContent from "./SidebarContent.tsx";
import styled from "styled-components";

const { Sider } = Layout;

interface Props {
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
}

const Sidebar = ({ collapsed, setCollapsed }: Props) => {
  const screens = useBreakpoint();
  const { token } = theme.useToken();
  const isPhone = !screens.sm;
  if (isPhone) {
    return (
      <Drawer
        autoFocus
        className="custom-drawer"
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          width: "70%",
          height: "100%",
          padding: "0px",
          margin: "0px",
          borderRadius: "0px", // No border radius to match the flat design
          boxShadow: "none", // No shadow to keep it flat
        }}
        bodyStyle={{
          padding: "0px",
          margin: "0px",
          backgroundColor: token.Layout.siderBg, // Consistent background
        }}
        size={"large"}
        closable={false} // No close button to avoid header-like appearance
        placement="left" // Place drawer at the top
        onClose={() => setCollapsed(true)} // Function to close the drawer
        open={isPhone && !collapsed} // Open only on phone screens when not collapsed
      >
        <SidebarContent collapsed={collapsed} setCollapsed={setCollapsed} />
      </Drawer>
    );
  }
  return (
    <>
      <Sider
        id={"sider-container"}
        style={{
          transition: `${import.meta.env.VITE_SIDEBAR_TRANSITION}`,
          display: "block",
        }}
        collapsed={collapsed}
        collapsible
        breakpoint="xs"
        collapsedWidth="0"
        trigger={null}
        onCollapse={() => setCollapsed(true)}
        width={"250"}
      >
        <SidebarContent collapsed={collapsed} setCollapsed={setCollapsed} />
      </Sider>
    </>
  );
};

export default Sidebar;
