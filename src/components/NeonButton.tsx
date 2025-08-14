import React from "react";
import { Button, theme } from "antd";
import styled, { keyframes } from "styled-components";

/* Moving glow animation */
const moveGlow = keyframes`
  0% {
    background-position: 0 50%;
  }
  100% {
    background-position: 100% 50%;
  }
`;

const StyledButton = styled(Button)`
  background: ${({ token }) => token.neonBtnBg}; /* Dynamic background color */
  background-size: 200% 200%;
  border: none;
  color: ${({ token }) => token.neonBtnTextColor};
  text-align: center;
  text-decoration: none;
  display: inline-block;
  font-size: 16px;
  font-weight: bold;
  transition: all 0.3s ease;
  cursor: pointer;
  animation: ${moveGlow} 2s infinite alternate;
  width: 100%;

  &:hover {
    background: ${({ token }) => token.neonBtnHover} !important;
    box-shadow: ${({ token }) => token.neonBtnHoverBoxShadow} !important;
    color: ${({ token }) => token.neonBtnTextColor} !important;
  }
}
`;

const NeonButton = ({ children, handleClicked }) => {
  const { token } = theme.useToken();
  return (
    <StyledButton htmlType="submit" onClick={handleClicked} token={token}>
      {children}
    </StyledButton>
  );
};
export default NeonButton;
