import React, { useContext } from "react";
import { Checkbox, Form, Input, message, theme } from "antd";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";
import { useApi } from "../api/AxiosInstance.ts";
import { login } from "../service/AuthService.ts";
import { LoggedInContext } from "../context/LoggedInProvider.tsx";
import { UserContext } from "../context/UserContextProvider.tsx";
import NeonButton from "../components/NeonButton.tsx";

const StyledForm = styled(Form)`
  display: flex;
  flex-direction: column;
  width: 600px;
  align-items: center;
  justify-content: center;
  box-shadow: ${({ token }) => token.Form.boxShadow};
  border-radius: 16px; /* Increased border radius for more rounded corners */
  padding: 20px;

  * {
    max-width: 100%;
  }

  @media (max-width: 600px) {
    width: 90%;
  }
`;

export const SignIn = () => {
  const api = useApi().api;
  const navigate = useNavigate();
  const setUser = useContext(UserContext).setUser;
  const setIsLoggedIn = useContext(LoggedInContext).setIsLoggedIn;
  const token = theme.useToken().token;

  function handleLogin() {
    return (values) =>
      login({
        email: values.email,
        password: values.password,
        api,
        setUser,
      }).then(async (result) => {
        setIsLoggedIn(result);
        if (result) {
          navigate("/");
        } else {
          await message.error("failed to login! please verify your login again");
        }
      });
  }

  const [form] = Form.useForm();
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        width: "100%",
      }}
    >
      <StyledForm
        form={form}
        token={token}
        name="basic"
        labelAlign="left"
        initialValues={{ remember: false }}
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 18 }}
        onFinish={handleLogin()}
        autoComplete="on"
      >
        <Form.Item style={{ display: "flex", justifyContent: "center" }}>
          <span style={{ fontSize: "xx-large" }}>Sign in</span>
        </Form.Item>
        <Form.Item>
          Welcome to Esn zlin, please sign in or create account to experience all futures ESN Zlin provides. Signing in allows you to access to buddy system,
          all types of events, and etc! although some events are public which does not require to be signed in.
        </Form.Item>
        <Form.Item style={{ width: "80%" }} label="Email" name="email" rules={[{ required: true, message: "Please input your username!" }]}>
          <Input />
        </Form.Item>

        <Form.Item style={{ width: "80%" }} label="Password" name="password" rules={[{ required: true, message: "Please input your password!" }]}>
          <Input.Password />
        </Form.Item>

        <Form.Item name="remember" valuePropName="checked">
          <Checkbox>Remember me</Checkbox>
        </Form.Item>

        <Form.Item style={{ width: "100%" }}>
          <NeonButton handleClicked={() => form.submit()}>Sign in</NeonButton>
        </Form.Item>

        <Form.Item>
          <p style={{ whiteSpace: "nowrap" }}>Don't have an account yet? {<Link to={"/signup/basic"}>Sign Up!</Link>}</p>
        </Form.Item>
      </StyledForm>
    </div>
  );
};

export default SignIn;
