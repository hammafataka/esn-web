import React, { useEffect, useState } from "react";
import { Button, Col, DatePicker, Drawer, Form, Input, InputNumber, message, Row, Select } from "antd";
import GooglePlacesAutocomplete from "react-google-places-autocomplete";
import { normFile } from "../../Utils/FileUtils.ts";
import SingleImageUpload from "../SingleImageUpload.tsx";
import { useApi } from "../../api/AxiosInstance.ts";
import { EventModel } from "./EventModel.ts";
import moment from "moment";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onEventCreated: (event: EventModel) => void;
  eventModel?: EventModel;
}

const EventDrawer = ({ isOpen, onClose, onEventCreated, eventModel }: Props) => {
  const [image, setImage] = useState<String>();
  const [address, setAddress] = useState();
  const { api } = useApi();

  const [form] = Form.useForm();
  const isUpdate = eventModel !== undefined;

  function handleEventCreation(values) {
    if (!address && !eventModel) {
      message.error("Event address is required!");
    }
    const body = {
      id: eventModel?.id,
      title: values.title,
      eventAddress: isUpdate ? eventModel.eventAddress : address.label,
      description: values.description,
      eventType: values.type,
      image: image ? image : eventModel && eventModel.image,
      startDateTime: values.dateTime[0],
      endDateTime: values.dateTime[1],
      price: values.price,
    };
    api
      .post(`event/${isUpdate ? "update" : "save"}`, body)
      .then((response) => {
        if (response.status === 200) {
          message.info(`event ${isUpdate ? "updated" : "created"} successfully`);
          onEventCreated(response.data.data as EventModel);
          form.resetFields();
          onClose();
          return;
        }
        message.warning(`could not ${isUpdate ? "updated" : "create"} event!`);
      })
      .catch(() => message.error("error uploading event"));
  }

  return (
    <Drawer
      title="Create a new Event"
      width={720}
      onClose={onClose}
      open={isOpen}
      styles={{
        body: {
          paddingBottom: 80,
        },
      }}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleEventCreation}
        initialValues={{
          title: eventModel?.title,
          dateTime: [eventModel && moment(eventModel?.startDateTime), eventModel && moment(eventModel?.endDateTime)],
          price: eventModel?.price,
          description: eventModel?.description,
          type: eventModel?.eventType,
        }}
      >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item name="title" label="Title" rules={[{ required: true, message: "Please enter user name" }]}>
              <Input placeholder="Event title" />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item name="address" label="Address">
              <GooglePlacesAutocomplete
                selectProps={{
                  defaultInputValue: eventModel?.eventAddress,
                  onChange: setAddress,
                  placeholder: "somewhere",
                }}
                apiOptions={{ language: "cz", region: "cz" }}
                apiKey={`${import.meta.env.VITE_GOOGLE_MAPS_API_KEY}`}
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item name="dateTime" label="Date & Time" rules={[{ required: true, message: "Please choose the dateTime" }]}>
              <DatePicker.RangePicker style={{ width: "100%" }} getPopupContainer={(trigger) => trigger.parentElement!} />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item name="type" label="Event Type" rules={[{ required: true, message: "Please choose the type" }]}>
              <Select>
                <Select.Option value="private">Private</Select.Option>
                <Select.Option value="public">Public</Select.Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item name="price" label="Price" rules={[{ required: true, message: "Price is required" }]}>
              <InputNumber placeholder="Price" addonAfter={"Kč"} />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={24}>
            <Form.Item
              name="description"
              label="Description"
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
                  required: false,
                  message: "please upload an Event image",
                },
              ]}
              getValueFromEvent={normFile}
            >
              <SingleImageUpload onUpload={(result) => setImage(result)}></SingleImageUpload>
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={18} offset={1}>
            <Button type={"default"} onClick={onClose}>
              Cancel
            </Button>
          </Col>

          <Col span={2}>
            <Button htmlType={"submit"} type="primary">
              {isUpdate ? "Update" : "Create"}
            </Button>
          </Col>
        </Row>
      </Form>
    </Drawer>
  );
};

export default EventDrawer;
