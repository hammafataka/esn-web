import React from "react";
import { ConfigProvider, Layout, theme } from "antd";
import styled from "styled-components";
import AppLayout from "./AppLayout.tsx";
import { useTheme } from "./context/ThemeProvider.tsx";
import { darkTheme, lightTheme } from "./themes/ThemeSetting.ts";

const MainLayout = styled(Layout).attrs({ className: "main-layout" })`
  min-height: 100vh;
  max-height: 100vh;
`;

function App() {
  const { isDarkMode } = useTheme();
  return (
    <ConfigProvider theme={isDarkMode ? darkTheme : lightTheme}>
      <MainLayout>
        <AppLayout />
      </MainLayout>
    </ConfigProvider>
  );
}

export default App;
