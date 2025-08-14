import React from "react";
import Title from "antd/es/skeleton/Title";
import { Button, Card, Input } from "antd";

const Home = () => {
  return (
    <div style={{ padding: 24, backgroundColor: "#0A0A0A", minHeight: "100vh" }}>
      <Title style={{ background: "linear-gradient(45deg, #FF6B6B, #FFD93D)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
        Hello, Geek Theme
      </Title>
      <Text style={{ color: "#A0A0A0" }}>This theme is based on the token system of Ant Design. Have a nice day~</Text>
      <br />
      <br />
      <Button type="primary" style={{ boxShadow: "0px 0px 12px #4A00E0" }}>
        Toggle Theme
      </Button>
      <br />
      <br />
      <Card title="Card Title" style={{ backgroundColor: "#1E1E1E", border: "1px solid #444444", boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.8)" }}>
        <p>Hello, Geek Theme</p>
      </Card>
      <br />
      <Input placeholder="Input some text..." style={{ backgroundColor: "#333333", border: "1px solid #444444", color: "#ffffff" }} />
    </div>
  );
};

export default Home;
