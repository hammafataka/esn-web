import React, { useContext } from "react";
import { Button, Form, Input, message, theme } from "antd";
import { produce } from "immer";
import { BaseResponse } from "../../data/BaseResponse.ts";
import { useApi } from "../../api/AxiosInstance.ts";
import { UserContext } from "../../context/UserContextProvider.tsx";
import { UserModel } from "../../data/User.ts";

const formItemLayout = {
  labelCol: {
    xs: { span: 24 },
    sm: { span: 6 },
  },
  wrapperCol: {
    xs: { span: 24 },
    sm: { span: 14 },
  },
};

const AuthenticationLoginForm = ({ incrementStage, backBtn }) => {
  const { user, setUser } = useContext(UserContext);
  const { token } = theme.useToken();

  const { api } = useApi();

  async function handleFinishAuthentication(values) {
    const request = {
      email: values.email,
      password: values.password,
    };

    return await api
      .post<BaseResponse<string>>(`/auth/validate/credentials`, request)
      .then((resp) => {
        if (resp.status !== 200 && resp.data) {
          return alert("Failed to validate your credentials, " + resp.data);
        }
        if (resp.status !== 200) {
          return alert("Failed to validate your credentials, email is taken or password is weak");
        }

        if (resp.status === 200) {
          // Directly pass the updated user data to the signupUser function
          const updatedUser = {
            ...user, // existing user data
            email: request.email,
            password: request.password,
          };

          setUser(
            produce((draft) => {
              draft.email = request.email;
              draft.password = request.password;
            }),
          );
          signupUser(updatedUser).then((result) => {
            result && incrementStage();
          });
        }
      })
      .catch((ex) => {
        if (ex.response) {
          return message.error("Failed to validate your credentials, because " + ex.response.data);
        }
        return message.error("error validating your credentials!");
      });
  }

  async function signupUser(updatedUser: UserModel) {
    return await api
      .post(`/auth/signup`, updatedUser, {
        headers: {
          "Content-Type": "application/json",
        },
      })
      .then((resp) => {
        if (resp.status === 200 && resp.data.error) {
          message.warning("Failed to validate your credentials from server, " + resp.data.message);
          return false;
        }
        if (resp.status === 200) {
          return true;
        } else if (resp.status === 400) {
          if (resp.data.error && resp.data.userDisplayable) {
            message.warning("Failed to validate your credentials from server, " + resp.data.message);
            return false;
          }
        }
      })
      .catch((ex) => {
        if (ex.response) {
          message.error("Failed to validate your credentials, " + ex.response.data.message);
          return false;
        }
        message.error("error validating your credentials");
        return false;
      });
  }

  return (
    <Form
      {...formItemLayout}
      variant="outlined"
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        minWidth: "35%",
        padding: "10px",
        marginTop: "80px",
        gap: "10px",
        borderRadius: "10px",
        boxShadow: token.Form.boxShadow,
      }}
      scrollToFirstError
      labelAlign={"left"}
      labelCol={{ offset: 2, span: 10 }}
      wrapperCol={{ span: 13 }}
      onFinish={handleFinishAuthentication}
    >
      <Form.Item label="Email" name="email" rules={[{ required: true, message: "Email is required", type: "email" }]}>
        <Input />
      </Form.Item>

      <Form.Item label="Password" name="password" rules={[{ required: true, message: "Password is required" }]}>
        <Input.Password autoComplete={"on"} />
      </Form.Item>
      <Form.Item
        name="cpassword"
        label="Confirm Password"
        dependencies={["password"]}
        hasFeedback
        rules={[
          {
            required: true,
            message: "Please confirm your password!",
          },
          ({ getFieldValue }) => ({
            validator(_, value) {
              if (!value || getFieldValue("password") === value) {
                return Promise.resolve();
              }
              return Promise.reject(new Error("The new password that you entered do not match!"));
            },
          }),
        ]}
      >
        <Input.Password autoComplete={"on"} />
      </Form.Item>

      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "10px",
          justifyContent: "space-evenly",
          alignItems: "center",
        }}
      >
        {backBtn}
        <Button type="primary" htmlType="submit">
          Submit
        </Button>
      </div>
    </Form>
  );
};

export default AuthenticationLoginForm;
