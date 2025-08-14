import React, { useState } from "react";
import { Button, Layout, theme } from "antd";
import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import header from "./images/header.png";
import { Route, Routes } from "react-router-dom";
import Overview from "./pages/Overview.tsx";
import { Reports } from "./pages/Reports.tsx";
import Team from "./pages/Team.tsx";
import SignIn from "./forms/SignIn.tsx";
import SignUp from "./forms/Signup.tsx";
import SignOut from "./forms/SignOut.tsx";
import styled from "styled-components";
import Sidebar from "./components/Sidebar/Sidebar.tsx";
import ThemeSwitcher from "./themes/ThemeSwitcher.tsx";
import PollingEvent from "./components/event/PollingEvent.tsx";
import Cart from "./components/cart/Cart.tsx";
import BasicDataLoginForm from "./forms/sub-forms/BasicDataLoginForm.tsx";
import AuthenticationLoginForm from "./forms/sub-forms/AuthenticationLoginForm.tsx";
import EmailVerificationWaitingView from "./views/EmailVerificationWaitingView.tsx";
import InterestForm from "./forms/sub-forms/InterestsForm.tsx";
import CompleteSignUp from "./forms/sub-forms/CompleteSignUp.tsx";
import PaymentSuccess from "./pages/PaymentSuccess.tsx";

const { Header, Content, Footer } = Layout;

const StyledHeader = styled(Header)`
  display: flex;
  background: ${({ color }) => color};
  padding: 10px 0 0;
  margin: 0;
  object-fit: cover;
  height: 10%;
  align-items: flex-start;
  justify-content: space-between;
  flex-direction: row;
`;

const StyledFooter = styled(Footer)`
  height: 7%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  border-top-style: double;
  margin: 0;
  padding: 0;
`;

const AppLayout = () => {
  const { token } = theme.useToken();
  const [collapsed, setCollapsed] = useState(false);
  return (
    <>
      <Sidebar setCollapsed={setCollapsed} collapsed={collapsed} />
      <Layout id={"content-layout"}>
        <StyledHeader color={token.menuBg} className="header">
          <Button
            type="text"
            icon={
              collapsed ? (
                <MenuUnfoldOutlined style={{ color: "white", fontSize: "26px" }} />
              ) : (
                <MenuFoldOutlined style={{ color: "white", fontSize: "26px" }} />
              )
            }
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: "66px",
              width: 64,
              height: 64,
            }}
          />
          <img src={header} alt="Header" style={{ width: "140px", height: "70px" }} />
          <ThemeSwitcher />
        </StyledHeader>
        <Content
          id={"content-container"}
          style={{
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            maxHeight: "100%",
            maxWidth: "100%",
            padding: 10,
            backgroundColor: token.colorBgBase,
          }}
        >
          <Routes>
            <Route path="/overview" exact element={<Overview />} />
            <Route path="/reports" exact element={<Reports />} />
            <Route path="/events" exact element={<PollingEvent />} />
            <Route path="/cart" exact element={<Cart />} />
            <Route path="/team" exact element={<Team />} />
            <Route path="/sign-in" exact element={<SignIn />} />
            <Route path="/signup" exact element={<SignUp />}>
              <Route path="basic" exact element={<BasicDataLoginForm />} />
              <Route path="auth" exact element={<AuthenticationLoginForm />} />
              <Route path="verification" exact element={<EmailVerificationWaitingView />} />
              <Route path="about" exact element={<InterestForm />} />
              <Route path="complete" exact element={<CompleteSignUp />} />
            </Route>
            <Route path={"/payment-completion"} element={<PaymentSuccess />} />
            <Route path="/sign-out" exact Component={SignOut} />
          </Routes>
        </Content>
        <StyledFooter>ESN Zlin ©{new Date().getFullYear()} Developed by Hamma Fataka</StyledFooter>
      </Layout>
    </>
  );
};

export default AppLayout;
