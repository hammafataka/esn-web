import React, { useState } from "react";
import { Select, Form, Input } from "antd";
import "flag-icon-css/css/flag-icons.css";
import countries from "../data/AllCountries.ts";

interface CountryProp {
  displayPhone?: boolean;
  displayFlag?: boolean;
  displayName?: boolean;
  placeHolder?: string;
  onChange: (value) => void;
  style?: React.CSSProperties;
}

const CountrySelect = ({ displayPhone, displayFlag, displayName, style, onChange, placeHolder }: CountryProp) => {
  // Function to render each Option
  const renderOption = ({ name, code, phone }) => {
    return (
      <Select.Option key={code} value={displayPhone ? phone : name}>
        <span className={`flag-icon ${displayFlag && "flag-icon-" + code}`} style={{ marginRight: 18 }} />
        {displayName && name}
        {displayPhone && displayName ? `(+${phone})` : displayPhone && `+${phone}`}
      </Select.Option>
    );
  };

  return (
    <Select
      showSearch
      onChange={onChange}
      style={style}
      placeholder={placeHolder}
      optionFilterProp="children"
      filterOption={(input, option) => {
        if (displayPhone) {
          return option.children[2].toLowerCase().includes(input.toLowerCase());
        }
        return option.children[1].toLowerCase().includes(input.toLowerCase());
      }}
    >
      {countries.map(renderOption)}
    </Select>
  );
};

interface AntPhoneProps {
  displayFlag: boolean;
}

const PhoneSelectorAnt = ({ displayFlag }: AntPhoneProps) => {
  return (
    <Form.Item name="prefix" noStyle rules={[{ required: true, message: "Please input your phone code prefix!" }]}>
      <Select
        showSearch
        style={{ width: 100 }}
        placeholder={"code"}
        optionFilterProp="children"
        filterOption={(input, option) => {
          return option?.value?.toString().includes(input.toLowerCase());
        }}
      >
        {countries.map((country) => (
          <Select.Option key={country.code} value={country.phone}>
            <span className={`flag-icon ${displayFlag && "flag-icon-" + country.code}`} style={{ marginRight: 1 }} />+{country.phone}
          </Select.Option>
        ))}
      </Select>
    </Form.Item>
  );
};

export { CountrySelect, PhoneSelectorAnt };
