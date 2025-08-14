import React, { useContext, useEffect, useState } from "react";
import { Result, Spin } from "antd";
import { useApi } from "../api/AxiosInstance.ts";
import useModal from "antd/es/modal/useModal";
import { UserContext } from "../context/UserContextProvider.tsx";

const EmailVerificationWaitingView = ({ incrementStage }) => {
  const { user } = useContext(UserContext);
  const [modal, contextHolder] = useModal(); // Correct destructuring
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  function showModal() {
    modal.info({
      title: "Verify email",
      content: "Please check your inbox or spam folder to verify your email",
    });
  }

  const { api } = useApi();

  useEffect(() => {
    const pollingInterval = 5000;
    const timeout = 180_000;

    async function verify() {
      return await api
        .get(`user/verify/result/${user.email}`)
        .then((response) => {
          if (response.status === 200 && response.data.ok) {
            incrementStage();
            setMessage("Email Verified");
            setIsSuccess(true);
            showModal();
            return true;
          }
        })
        .catch((error) => {
          console.error(error);
          return false;
        });
    }

    let intervalId;

    function startPolling() {
      intervalId = setInterval(async () => {
        const result = await verify();
        if (result) {
          clearInterval(intervalId);
        }
      }, pollingInterval);
    }

    function stopPolling() {
      clearInterval(intervalId);
      setMessage("It's getting late!, please verify it later and try to sing in.");
      setIsSuccess(false);
      showModal();
    }

    startPolling();
    const timeoutId = setTimeout(() => {
      clearInterval(intervalId);
      stopPolling();
    }, timeout);
    return () => {
      clearInterval(intervalId);
      clearTimeout(timeoutId);
    };
  }, [isSuccess, message, modal]);

  return (
    <>
      <Result
        status="success"
        title="Details Confirmed, Verify Your Email to Proceed!"
        subTitle={`Your account details have been successfully validated! We’ve sent a verification link to your email address (${user.email}).
           Please check your inbox and click the link to verify your email and complete the registration process.
            If you don’t see the email, be sure to check your spam or junk folder.`}
        extra={[<Spin size="large" fullscreen delay={3000} />]}
      />
      {contextHolder}
    </>
  );
};

export default EmailVerificationWaitingView;
