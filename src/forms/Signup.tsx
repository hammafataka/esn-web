import React, { useContext, useState, useEffect } from "react";
import { Steps, Button, Grid } from "antd";
import BasicDataLoginForm from "./sub-forms/BasicDataLoginForm.tsx";
import AuthenticationLoginForm from "./sub-forms/AuthenticationLoginForm.tsx";
import EmailVerificationWaitingView from "../views/EmailVerificationWaitingView.tsx";
import InterestForm from "./sub-forms/InterestsForm.tsx";
import { useNavigate, useLocation } from "react-router-dom";
import { LoggedInContext } from "../context/LoggedInProvider.tsx";
import CompleteSignUp from "./sub-forms/CompleteSignUp.tsx";

const { useBreakpoint } = Grid;

const steps = [
  {
    title: "Basic data",
    description: "Insert basic data ",
    path: "/signup/basic", // URL for this step
  },
  {
    title: "Authentication",
    description: "Create a username & password",
    path: "/signup/auth", // URL for this step
  },
  {
    title: "Verification",
    path: "/signup/verification", // URL for this step
  },
  {
    title: "About you",
    description: "Pick some of your hobbies and likings",
    path: "/signup/about", // URL for this step
  },
  {
    title: "Finish",
    path: "/signup/complete", // URL for this step
  },
];

const SignUp = () => {
  const { setIsLoggedIn } = useContext(LoggedInContext);
  const navigate = useNavigate();
  const location = useLocation();
  const screens = useBreakpoint();
  const isPhone = !screens.sm;

  // Detect the current step based on URL
  const initialStage = steps.findIndex((step) => step.path === location.pathname) || 0;
  const [currentStage, setCurrentStage] = useState(initialStage);

  // Update the URL and stage when user progresses
  function incrementStage() {
    const nextStage = currentStage + 1;
    if (nextStage < steps.length) {
      setCurrentStage(nextStage);
      navigate(steps[nextStage].path); // Change the URL
    }
  }

  function handleFinish() {
    setTimeout(() => {
      setIsLoggedIn(true);
      navigate("/");
    }, 4000);
  }

  // Optional: Allow direct URL navigation to the correct step
  useEffect(() => {
    if (steps[currentStage].path !== location.pathname) {
      navigate(steps[currentStage].path);
    }
  }, [currentStage, navigate, location.pathname]);

  // Back button
  const backBtn = (
    <Button
      danger
      onClick={() => {
        const prevStage = currentStage - 1;
        if (prevStage >= 0) {
          setCurrentStage(prevStage);
          navigate(steps[prevStage].path); // Change the URL
        }
      }}
    >
      Go back
    </Button>
  );

  return (
    <div
      style={{
        overflow: "auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        height: "100%",
        justifyContent: "start",
        gap: "40px",
      }}
    >
      <Steps
        current={currentStage}
        responsive
        size={isPhone ? "small" : "default"}
        labelPlacement="vertical"
        direction={"horizontal"}
        items={steps}
        type={isPhone ? "inline" : "navigation"}
      />

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "90%" }}>
        {currentStage === 0 && <BasicDataLoginForm incrementStage={incrementStage} />}
        {currentStage === 1 && <AuthenticationLoginForm incrementStage={incrementStage} backBtn={backBtn} />}
      </div>

      {currentStage === 2 && <EmailVerificationWaitingView incrementStage={incrementStage} />}
      {currentStage === 3 && <InterestForm incrementStage={incrementStage} />}
      {currentStage === 4 && <CompleteSignUp handleFinish={handleFinish} />}

      <div></div>
    </div>
  );
};

export default SignUp;
