import React from "react";
import { useTheme } from "../context/ThemeProvider";
import { BsMoonStars } from "react-icons/bs";
import { RxSun } from "react-icons/rx";
import styled, { keyframes } from "styled-components";
import { PiShoppingCartThin } from "react-icons/pi";

// Define keyframes for the sun rotation
const rotateSun = keyframes`
  0% {
    opacity: 0;
    transform: rotate(0deg);
  }
  100% {
    opacity: 1;
    transform: rotate(180deg);
  }
`;

// Define keyframes for the moon rising
const moonRise = keyframes`
  0% {
    opacity: 0;
    transform: translateY(20px); // Start below the view
  }
  100% {
    opacity: 1;
    transform: translateY(0); // Rise to the original position
  }
`;

// Styled component for the sun with rotation animation
const SunWrapper = styled.div`
  display: inline-block;
  animation: ${rotateSun} 1s ease-in-out;
  cursor: pointer;
`;

// Styled component for the moon with rising animation
const MoonWrapper = styled.div`
  display: inline-block;
  animation: ${moonRise} 1s ease-in-out;
  cursor: pointer;
`;

const ThemeSwitcher = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <div style={{ marginRight: "23px" }} onClick={toggleTheme}>
      {isDarkMode ? (
        <MoonWrapper key="moon">
          <BsMoonStars size={30} color={"white"} />
        </MoonWrapper>
      ) : (
        <SunWrapper key="sun">
          <RxSun size={30} color={"orange"} />
        </SunWrapper>
      )}
    </div>
  );
};

export default ThemeSwitcher;
