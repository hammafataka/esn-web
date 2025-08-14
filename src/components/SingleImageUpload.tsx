import React from "react";
import { InboxOutlined } from "@ant-design/icons";
import { message, Upload } from "antd";
import { fileToBase64 } from "../Utils/FileUtils.ts";

const { Dragger } = Upload;

interface Props {
  onUpload: (file: string) => void;
}

const SingleImageUpload = ({ onUpload }: Props) => {
  return (
    <Dragger
      maxCount={1}
      accept={"image/*"}
      multiple={false} //only one pic
      listType="picture-circle"
      beforeUpload={(value) => {
        fileToBase64(value as File)
          .then((result) => onUpload(result))
          .catch((error) => message.error(error));
        return false;
      }} // Prevent automatic upload
    >
      <p className="ant-upload-drag-icon">
        <InboxOutlined />
      </p>
      <p className="ant-upload-text">Click or drag image to this area to upload</p>
    </Dragger>
  );
};

export default SingleImageUpload;
