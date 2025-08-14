import React from "react";
import { Typography } from "antd";

const { Text } = Typography;

const CompleteSignUp = ({ handleFinish }) => {
  return (
    <div>
      <Text>Successfully created an account. You will be redirected to the home page soon... {handleFinish()} </Text>
    </div>
  );
};

export default CompleteSignUp;
