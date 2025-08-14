import React, { useContext, useEffect, useState } from "react";
import { Button, DatePicker, Form, Input, Radio, Select, theme } from "antd";
import { CountrySelect, PhoneSelectorAnt } from "../../components/CountrySelect.tsx";
import { produce } from "immer";
import { useApi } from "../../api/AxiosInstance.ts";
import { UserContext } from "../../context/UserContextProvider.tsx";
import SingleImageUpload from "../../components/SingleImageUpload.tsx";
import { disabledDateFrom16YearsAgo } from "../../Utils/TimeUtils.ts";
import { normFile } from "../../Utils/FileUtils.ts";
import { loadFaculties } from "../../service/DataService.ts";

interface Faculty {
  name: string;
  description: string;
}

const BasicDataLoginForm = ({ incrementStage }) => {
  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const { setUser } = useContext(UserContext);
  const { token } = theme.useToken();

  const handleUploadChange = (result) => {
    setUser(
      produce((draft) => {
        draft.profilePic = result;
      }),
    );
  };

  function handleFinishBasicData(values) {
    setUser(
      produce((draft) => {
        draft.firstname = values.firstname;
        draft.lastname = values.lastname;
        draft.phone = values.phone;
        draft.nationality = values.nationality;
        draft.dateOfBirth = values.dateOfBirth;
        draft.gender = values.gender;
        draft.faculty = values.faculty;
        draft.role = values.role;
      }),
    );
    incrementStage();
  }

  const { api } = useApi();
  useEffect(() => {
    loadFaculties(api).then((response) => {
      if (response.status === 200) {
        setFaculties(response.data.data);
      }
    });
  }, []);

  return (
    <Form
      labelAlign={"left"}
      wrapperCol={{ span: 19 }}
      labelCol={{ span: 7, offset: 30 }}
      style={{
        backgroundColor: token.Form.bgColor,
        minWidth: "35%",
        padding: "20px",
        marginBottom: "30px",
        borderRadius: "10px",
        boxShadow: token.Form.boxShadow,
      }}
      scrollToFirstError
      onFinish={handleFinishBasicData}
    >
      <Form.Item label="First Name" name="firstname" rules={[{ required: true, message: "First name is required" }]}>
        <Input />
      </Form.Item>
      <Form.Item label="Last Name" name="lastname" rules={[{ required: true, message: "Last name is required" }]}>
        <Input />
      </Form.Item>

      <Form.Item name="phone" label="Phone" rules={[{ required: true, message: "Please input your phone number!" }]}>
        <Input addonBefore={<PhoneSelectorAnt displayFlag />} style={{ width: "100%" }} />
      </Form.Item>

      <Form.Item label="Nationality" name="nationality" rules={[{ required: true, message: "Nationality is required!" }]}>
        <CountrySelect onChange={() => {}} displayFlag displayName placeHolder={"Select your country"} />
      </Form.Item>

      <Form.Item label="Date of birth" name="dateOfBirth" rules={[{ required: true, message: "Date of birth is required!" }]}>
        <DatePicker
          format={{
            format: "YYYY-MM-DD",
            type: "mask",
          }}
          disabledDate={disabledDateFrom16YearsAgo}
        />
      </Form.Item>

      <Form.Item label="Gender" name="gender" rules={[{ required: true, message: "Gender is required!" }]}>
        <Radio.Group>
          <Radio.Button value="male">Male</Radio.Button>
          <Radio.Button value="female">Female</Radio.Button>
        </Radio.Group>
      </Form.Item>

      <Form.Item label="Role" name="role" rules={[{ required: true, message: "Role is required!" }]}>
        <Radio.Group>
          <Radio.Button value="erasmuser">Erasmuser</Radio.Button>
          <Radio.Button value="esner">ESN'er</Radio.Button>
        </Radio.Group>
      </Form.Item>

      <Form.Item label={"Faculty"} name="faculty" rules={[{ required: true, message: "Faculty is required!" }]}>
        <Select optionFilterProp="children" placeholder={"Select your faculty"}>
          {faculties.map((faculty, index) => (
            <Select.Option key={index} value={faculty.name}>
              {faculty.description}
            </Select.Option>
          ))}
        </Select>
      </Form.Item>
      <Form.Item
        label="Upload profile pic"
        valuePropName="fileList"
        name="profilePic"
        rules={[
          {
            required: false,
            message: "please upload an image as your profile picture",
          },
        ]}
        getValueFromEvent={normFile}
      >
        <SingleImageUpload onUpload={(result) => handleUploadChange(result)}></SingleImageUpload>
      </Form.Item>

      <Form.Item wrapperCol={{ offset: 6, span: 16 }}>
        <Button type="primary" htmlType="submit">
          Submit
        </Button>
      </Form.Item>
    </Form>
  );
};

export default BasicDataLoginForm;
