import React, { useState } from "react";
import { DatePicker, Col, Form, Input, Row, Select, message } from "antd";
import GooglePlacesAutocomplete from "react-google-places-autocomplete";
import { fileToBase64, normFile } from "../Utils/FileUtils.ts";
import SingleImageUpload from "../components/SingleImageUpload.tsx";
import { RcFile } from "antd/es/upload";

const CreateEventForm = () => {
  const [image, setImage] = useState<String>();
  return (
    <Form layout="vertical">
      <Row gutter={16}>
        <Col span={12}>
          <Form.Item name="title" label="Title" rules={[{ required: true, message: "Please enter user name" }]}>
            <Input placeholder="Please enter user name" />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item name="address" label="Address" rules={[{ required: true, message: "Address is required" }]}>
            <GooglePlacesAutocomplete apiOptions={{ language: "cz", region: "cz" }} apiKey={`${import.meta.env.VITE_GOOGLE_MAPS_API_KEY}`} />
          </Form.Item>
        </Col>
        {/*<Col span={12}>*/}
        {/*  <Form.Item name="url" label="Url" rules={[{ required: true, message: "Please enter url" }]}>*/}
        {/*    <Input style={{ width: "100%" }} addonBefore="http://" addonAfter=".com" placeholder="Please enter url" />*/}
        {/*  </Form.Item>*/}
        {/*</Col>*/}
      </Row>
      <Row gutter={16}>
        <Col span={12}>
          <Form.Item name="dateTime" label="Date & Time" rules={[{ required: true, message: "Please choose the dateTime" }]}>
            <DatePicker.RangePicker style={{ width: "100%" }} getPopupContainer={(trigger) => trigger.parentElement!} />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item name="type" label="Event Type" rules={[{ required: true, message: "Please choose the type" }]}>
            <Select placeholder="Please choose the type">
              <Option value="private">Private</Option>
              <Option value="public">Public</Option>
            </Select>
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={16}></Row>
      <Row gutter={16}>
        <Col span={24}>
          <Form.Item
            name="description"
            label="Event Description"
            rules={[
              {
                required: true,
                message: "please enter event description",
              },
            ]}
          >
            <Input.TextArea rows={4} placeholder="please enter event description" />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={16}>
        <Col span={24}>
          <Form.Item
            label="Upload Event image"
            valuePropName="fileList"
            name="profilePic"
            rules={[
              {
                required: true,
                message: "please upload an Event image",
              },
            ]}
            getValueFromEvent={normFile}
          >
            <SingleImageUpload onUpload={(result) => setImage(result)}></SingleImageUpload>
          </Form.Item>
        </Col>
      </Row>
    </Form>
  );
};

export default CreateEventForm;
