import styled from "styled-components";

export const LogoDiv = styled.div`
  display: flex;
  flex-direction: column; /* Arrange children vertically */
  justify-content: space-between; /* Ensure space between top and bottom elements */
  justify-items: center;
  align-items: center;
  height: 100px;
  list-style: none;
  text-decoration: none;
  margin-bottom: 19px;
  font-size: 18px;
  position: relative;
  color: ${({ token }) => token.colorText};
  white-space: pre-wrap; /* Prevents text from wrapping */
`;

export const Logo = styled.img`
  height: 60px;
  transition:
    transform 1s ease,
    font-size 0.5s ease; /* Smooth transition for rotation and size */
  transform: ${({ collapsed }) => (collapsed === "true" ? "rotate(70deg)" : "rotate(0deg)")};
`;
export const UserP = styled.p`
  color: ${({ token }) => token.colorText};
  opacity: 1;
  margin-left: 1rem;
`;

export const UserSubDiv = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 70px;
`;
export const UserDiv = styled.div.attrs({
  className: "user",
})`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0;
  gap: 20px;
  white-space: nowrap; /* Prevents text from wrapping */
  transition: width 1s ease;
`;

export const SidebarLabel = styled.span`
  display: inline-block;
  overflow: hidden;
  white-space: nowrap;
  opacity: ${({ collapsed }) => (collapsed ? "0" : "1")};
  transition:
    opacity 0.4s ease,
    max-width 0.4s ease,
    transform 0.4s ease; /* Adjust the transition duration as needed */
  margin-left: 8px; /* Consistent space between icon and label */
  text-align: left; /* Text always starts from the left */
`;

export const ProfileImageDiv = styled.div`
  display: flex;
  align-items: center;
  width: 80px; /* Fixed size */
  height: 80px; /* Fixed size */
  border-radius: 50%;
  overflow: hidden;
  justify-content: center;
  cursor: pointer;

  /* Increase icon size */

  svg {
    font-size: 1.7rem; /* Adjust size for collapsed/expanded state */
    transition: font-size 0.5s ease; /* Smooth transition for icon size */
  }

  &:hover img {
    transform: scale(1.1); /* Zoom effect on hover */
  }
`;

export const UserImageSideBar = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover; /* Maintains aspect ratio, filling the container */
  transition: transform 0.3s ease-in-out; /* Smooth zoom transition */
`;

// Modal Background
export const ModalBackground = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  opacity: ${({ isOpen }) => (isOpen ? 1 : 0)};
  visibility: ${({ isOpen }) => (isOpen ? "visible" : "hidden")};
  transition:
    opacity 1.5s ease,
    visibility 1.5s ease;
`;

// Modal Content
export const ModalContent = styled.div`
  width: 80%;
  max-width: 500px;
  background-color: #fff;
  padding: 1rem;
  border-radius: 10px;
  position: relative;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
  animation: zoomIn 0.3s ease;

  @keyframes zoomIn {
    from {
      transform: scale(0.8);
      opacity: 0;
    }
    to {
      transform: scale(1);
      opacity: 1;
    }
  }
`;

// Close Button
export const CloseButton = styled.button`
  position: absolute;
  top: 10px;
  right: 10px;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #333;

  &:hover {
    color: #000;
  }
`;

export const ModalImage = styled.img`
  width: 100%;
  height: auto;
  border-radius: 10px;
`;
