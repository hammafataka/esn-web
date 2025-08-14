import React, { useEffect, useState } from "react";
import { Tag, Input, Button, message } from "antd";
import styled, { keyframes } from "styled-components";
import { CheckOutlined } from "@ant-design/icons";
import { useApi } from "../../api/AxiosInstance.ts";

const floatAnimation = keyframes`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
`;

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const Container = styled.div`
  background: #ffffff;
  padding: 30px;
  border-radius: 16px;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
  width: 100%;
  max-width: 90%;
  margin: 50px auto;
  animation: ${fadeIn} 0.8s ease-in-out;
  display: flex;
  flex-direction: column;
  align-items: center;
`;
const StyledTag = styled(Tag)`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 12px; /* Adjusted padding to add more horizontal space */
  margin-bottom: 12px;
  font-size: 0.9em;
  transition: all 0.3s;
  cursor: pointer;
  background: ${(props) => (props.selected ? "rgb(255,0,0)" : "#ffffff")};
  border-color: #a10c1e;
  box-shadow: 0 3px 5px rgba(255, 0, 0, 0.4);
  color: ${(props) => (props.selected ? "#fff" : "black")};
  border-radius: 8px;
  animation: ${floatAnimation} 3s ease-in-out infinite;
  min-width: 140px; /* Increased minimum width to ensure tags have enough space */
  max-width: 100%; /* Ensure the tag doesn't exceed its parent's width */
  white-space: nowrap; /* Prevent text wrapping */
  overflow: hidden;
  text-overflow: ellipsis; /* Truncate text if it's too long */

  &:hover {
    transform: scale(1.05);
  }

  span {
    display: inline-block;
    margin-right: 4px;
  }
`;

const TagGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); /* Adjust minmax to fit the layout */
  gap: 12px; /* Increased gap to provide more space between tags */
  margin-bottom: 20px;
  width: 100%;

  @media (max-width: 600px) {
    grid-template-columns: repeat(auto-fit, minmax(90px, 2fr)); /* Adjust minmax to fit the layout */
  }
`;
const DescriptionInput = styled(Input.TextArea)`
  background: #f5f5f5;
  color: #333;
  border: none;
  border-radius: 10px;
  padding: 12px;
  margin-bottom: 20px;
  width: 100%;

  &:hover,
  &:focus {
    transition: 1s;
    border: 1px solid #1890ff;
  }
`;

const SubmitButton = styled(Button)`
  width: 100%;
  max-width: 200px;
  background-color: rgba(78, 37, 255, 0.84);
  border-color: rgba(78, 37, 255, 0.84);
  color: white;

  &:hover {
    background-color: #40a9ff;
    border-color: #40a9ff;
  }
`;

const InterestForm = ({ incrementStage }) => {
  const { api, cancelTokenSource } = useApi();
  const [description, setDescription] = useState("");
  const [interests, setInterests] = useState<any[]>([]);
  useEffect(() => {
    api
      .get("/open/available/interests")
      .then((response) => setInterests(response.data))
      .catch((error) => message.error(error));

    return cancelTokenSource.cancel();
  }, []);
  const [selectedInterests, setSelectedInterests] = useState([]);

  const handleTagClick = (interestName) => {
    const currentSelection = [...selectedInterests];
    if (currentSelection.includes(interestName)) {
      setSelectedInterests(currentSelection.filter((item) => item !== interestName));
    } else {
      setSelectedInterests([...currentSelection, interestName]);
    }
  };

  const handleSubmit = () => {
    if (selectedInterests.length === 0) {
      message.warning("please choose some interests!");
      return;
    }
    if (!description) {
      message.warning("please add some description about yourself!");
      return;
    }
    const data = {
      description: description,
      interests: selectedInterests,
    };
    api
      .post("/user/update/about/", data)
      .then((response) => {
        if (response.status !== 200) {
          message.warning("something went wrong!");
          return;
        }
        message.success("successfully saved");
        setTimeout(() => incrementStage(), 2000);
      })
      .catch(() => message.error("error saving your infos, make sure the description is not too long."));
  };

  return (
    <Container>
      <h2 style={{ color: "black", marginBottom: "30px", fontWeight: "bold" }}>Tell us about yourself</h2>
      <DescriptionInput onChange={(event) => setDescription(event.target.value)} rows={4} placeholder="A brief description about yourself..." />

      <h3 style={{ color: "black", marginBottom: "40px", fontWeight: "bold" }}>Select Your Interests</h3>
      <TagGrid>
        {interests.map((interest) => (
          <StyledTag
            style={{ whiteSpace: "nowrap" }}
            key={interest.name}
            selected={selectedInterests.includes(interest.name)}
            onClick={() => handleTagClick(interest.name)}
          >
            {interest.name + " "}
            {interest.icon}
            {selectedInterests.includes(interest.name) && <CheckOutlined style={{ marginLeft: "8px" }} />}
          </StyledTag>
        ))}
      </TagGrid>

      <SubmitButton onClick={handleSubmit}>Submit</SubmitButton>
    </Container>
  );
};

export default InterestForm;
