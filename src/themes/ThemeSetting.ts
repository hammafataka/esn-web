export const lightTheme = {
  token: {
    colorPrimary: "rgba(166,255,245,0)", // Lighter gradient primary color
    colorBgBase: "#ffffff", // Light background
    colorText: "#ffffff", // text color
    colorPrimaryHover: "#3a5042", // Hover state color
    colorPrimaryActive: "#d1ced3", // Active state color
    colorPrimaryText: "#000000", // Text in primary color
    colorLink: "linear-gradient(45deg, #d4a5ff, #9d4edd)", // Link color with gradient

    colorInfo: "#7b2cbf", // Info color
    colorSuccess: "#00bfa6", // Success color
    colorWarning: "#ff9800", // Warning color
    colorError: "#ff5252", // Error color

    // Subtle neon-like glow for borders
    borderRadius: "8px",
    borderWidth: "2px",
    borderStyle: "solid",
    boxShadow: "-1px 0 0.4em #bcff8c",

    //NeonButton
    neonBtnBg: "linear-gradient(120deg, #1674d2, #9ecaf8, #1674d2)",
    neonBtnHover: "linear-gradient(120deg, #1E88E5, #81D4FA, #1E88E5)",
    neonBtnHoverBoxShadow: "0 0 10px #4DA8DA, 0 0 10px #4DA8DA, 0 0 10px #4DA8DA, 0 0 0 #4DA8DA",
    neonBtnTextColor: "#ffffff",
  },

  components: {
    Popover: {
      colorBgElevated: "#c5c5c5",
      colorText: "#000000",
      colorTextHeading: "#ff0000",
    },
    Typography: {
      colorText: "#000000",
    },
    Form: {
      bgColor: "#ffffff",
      labelColor: "#1e1e2e", // Dark text color
      colorText: "#1e1e2e", // Dark text color
      labelRequiredMarkColor: "red",
      controlOutline: "linear-gradient(45deg, #d4a5ff, #9d4edd)", // Gradient border
      colorBorder: "#bcff8c",
      boxShadow: "2px 2px 15px #83867f",
    },
    FloatButton: {
      colorBgElevated: "#012533",
    },
    Drawer: {
      colorText: "#012533",
      colorIcon: "#012533",
    },
    Layout: {
      siderBg: "#012533",
      headerBg: "#012533",
      footerBg: "#012533",
      colorText: "#ffffff", // Dark text color
    },
    Menu: {
      colorText: "#ffffff", // Dark text color
      itemSelectedColor: "#d6dbf8", // Selected text color
      colorBgContainer: "#012533", // Light background
      subMenuItemBg: "#184657", // Light background
      itemSelectedBg: "rgba(106,206,195,0.67)",
      itemHeight: "3.5",
    },
    Tag: {
      boxShadow: "2px 2px 0.4em red, -2px 0 0.4em #bcff8c",
    },
    Button: {
      colorPrimary: "#157a15",
      defaultColor: "#157a15",
      primaryColor: "#ffffff",
      defaultBg: "#ffffff",
      defaultHoverBg: "#f3f0f0", // Hover state color
      borderRadius: "8px",
      borderWidth: "2px",
      borderColor: "linear-gradient(45deg, #d4a5ff, #9d4edd)",
      hoverBg: "linear-gradient(45deg, #d4a5ff, #9d4edd)",
    },
    Steps: {
      colorPrimary: "#2b5e4c", // Dark text color
      colorText: "#2b5e4c", // Dark text color
      colorTextDescription: "#000000",
      navArrowColor: "#157a15",
    },
    DatePicker: {
      colorTextLightSolid: "#ec4147",
      colorTextPlaceholder: "#000000",
      colorText: "#1e1e2e",
      colorSplit: "#1e1e2e",
      colorTextDescription: "#1e1e2e",
      colorTextHeading: "#1e1e2e",
      colorIcon: "#1e1e2e",
      colorBgElevated: "#dadada",
      activeBg: "#e5dede",
      cellHoverBg: "#c0baba",
      hoverBg: "#dadada",
      cellBgDisabled: "#987777",
      cellRangeBorderColor: "#381281",
    },
    Upload: {
      colorText: "#000000",
      colorTextHeading: "#000000",
    },
    Radio: {
      buttonColor: "#1e1e2e",
    },
    Select: {
      clearBg: "rgba(0, 0, 0, 0.06)",
      colorText: "#1e1e2e",
      optionActiveBg: "#dadada",
      optionSelectedBg: "#dadada",
      selectorBg: "#ffffff",
    },
    Card: {
      colorBgContainer: "#ffffff",
      colorBorderSecondary: "#dcdcf6",
      colorTextHeading: "#000000",
      borderRadiusLG: 12,
      actionsBg: "#ffffff",
      textColor: "#1e1e2e",
      boxShadow: "1px 1px 10px 3px rgba(111,94,119,0.3)",
    },
    InputNumber: {
      activeBorderColor: " #2b5e4c",
      activeShadow: "0 0 5px 0 #2b5e4c",
      borderRadius: "8px",
      borderWidth: "2px",
      colorPrimary: "#1e1e2e",
      colorText: "#1e1e2e",
      borderColor: "#d4a5ff",
      hoverBorderColor: "#007c52",
      textColor: "#1e1e2e",
      placeholderColor: "#7b2cbf",
    },
    Input: {
      activeBorderColor: " #2b5e4c",
      activeShadow: "0 0 5px 0 #2b5e4c",
      borderRadius: "8px",
      borderWidth: "2px",
      colorPrimary: "#1e1e2e",
      colorText: "#1e1e2e",
      borderColor: "#d4a5ff",
      hoverBorderColor: "#007c52",
      textColor: "#1e1e2e",
      placeholderColor: "#7b2cbf",
    },
    Modal: {
      colorText: "#1e1e2e", // General text color inside the modal
      colorTitleText: "#3a5042", // Title text color
      borderColor: "#d1ced3", // Modal border color
      paddingContentHorizontal: 24, // Horizontal padding inside modal
      paddingContentVertical: 24, // Vertical padding inside modal
      borderRadius: "8px",
      boxShadow: "0 0 10px 0 rgba(212, 165, 255, 0.3)",
    },
    Checkbox: {
      colorText: "#000000", // Dark text color
    },
  },
};
export const darkTheme = {
  token: {
    colorPrimary: "linear-gradient(45deg, #9d4edd, #7b2cbf)", // Gradient primary color
    colorBgBase: "#1e1b46", // Dark background
    colorText: "#ffffff", // White text color
    colorBorder: "rgba(255, 255, 255, 0.12)", // Light border color
    colorPrimaryBorder: "linear-gradient(45deg, #9d4edd, #7b2cbf)", // Gradient border
    colorPrimaryHover: "#5a189a", // Hover state color
    colorPrimaryActive: "#7b2cbf", // Active state color
    colorPrimaryText: "#c77dff", // Text in primary color
    colorLink: "linear-gradient(45deg, #c77dff, #9d4edd)", // Link color with gradient
    colorInfo: "#9d4edd", // Info color
    colorSuccess: "#00bfa6", // Success color
    colorWarning: "#ff9800", // Warning color
    colorError: "#ff5252", // Error color

    // Neon-like glow for borders
    borderRadius: "8px",
    borderWidth: "2px",
    borderStyle: "solid",
    boxShadow: "2px 2px 0.4em red,    -2px 0 0.4em #bcff8c",
    lineHeight: 1.5,

    //NeonButton
    neonBtnBg: "linear-gradient(120deg, #400a64 , #9c0bb2 , #400a64)",
    neonBtnHover: "linear-gradient(120deg, #6a00b3, #361070, #6a00b3)",
    neonBtnHoverBoxShadow: "0 0 10px #931d59, 0 0 10px #931d59, 0 0 10px #931d59, 0 0 0 #931d59",
    neonBtnTextColor: "#ffffff",
  },
  components: {
    Popover: {
      colorBgElevated: "#3b1f29",
      colorText: "#ffffff",
      colorTextHeading: "#ff0000",
    },
    Layout: {
      siderBg: "#130e31",
      headerBg: "#130e31",
      footerBg: "#130e31",
      colorText: "#ffffff", // text color
    },
    FloatButton: {
      colorBgElevated: "#401a83",
    },
    Drawer: {
      colorText: "#ffffff",
      colorIcon: "#ffffff",
    },
    Menu: {
      colorText: "#ffffff", // Dark text color
      itemSelectedColor: "#d6dbf8", // Selected text color
      colorBgContainer: "##151522", // Light background
      subMenuItemBg: "#341857", // Light background
      itemSelectedBg: "#352D54",
    },
    Button: {
      defaultBg: "#352D54",
      colorPrimary: "#765eef",
      primaryColor: "#ffffff",
      defaultHoverBg: "rgba(67,121,192,0)", // Hover state color
      borderRadius: "8px",
      borderWidth: "2px",
      borderColor: "linear-gradient(45deg, #d4a5ff, #9d4edd)",
      textColor: "#1e1e2e",
    },
    Steps: {
      colorPrimary: "#5b5dcc", // Dark text color
      colorText: "#ffffff", // Dark text color
      colorTextDescription: "#f2f2f6",
      navArrowColor: "#ffc916",
    },
    DatePicker: {
      colorTextHeading: "#ece9e9",
      colorIcon: "#ece9e9",
      colorTextLightSolid: "#0062e7",
      colorTextPlaceholder: "#b395f1",
      colorSplit: "#ece9e9",
      colorText: "#ece9e9",
      colorTextDescription: "#ece9e9",
      colorBgElevated: "#61429a",
      activeBg: "#735ca2",
      cellHoverBg: "#381281",
      hoverBg: "#8868c5",
      cellBgDisabled: "#987777",
      cellRangeBorderColor: "#381281",
    },
    Upload: {
      colorPrimary: "#ffffff",
      colorTextHeading: "#ffffff",
    },
    Radio: {
      buttonColor: "#ffffff",
      buttonCheckedBg: "#735ca2",
    },
    Form: {
      labelColor: "#f6eeee", // Dark text color
      colorText: "#e3e3e3", // Dark text color
      labelRequiredMarkColor: "red",
      boxShadow: "5px 5px 15px #7220c7, -5px -5px 15px #af03af",
    },
    Select: {
      clearBg: "rgba(0, 0, 0, 0.06)",
      colorText: "#ece9e9",
      optionActiveBg: "#5c4983",
      optionSelectedBg: "#5c4983",
      selectorBg: "#5c4983",
    },
    Card: {
      colorBgContainer: "#323279",
      colorBorderSecondary: "#5555a2",
      colorTextHeading: "#ffffff",
      borderRadiusLG: 12,
      actionsBg: "#323279",
      borderColor: "linear-gradient(45deg, #9d4edd, #5a189a)",
      textColor: "#c0c0dd",
      boxShadow: "0 0 10px 0 rgba(157, 78, 221, 0.5)",
    },
    InputNumber: {
      activeBg: "#291469",
      activeBorderColor: " #f63eed",
      activeShadow: "0 0 10px 0 #a81356",
      borderRadius: "8px",
      borderWidth: "2px",
      borderColor: "#9d4edd",
      hoverBorderColor: "#c77dff",
      colorTextPlaceholder: "#c0c0dd",
      textColor: "#c0c0dd",
      placeholderColor: "#7b2cbf",
    },
    Input: {
      activeBg: "#291469",
      activeBorderColor: " #f63eed",
      activeShadow: "0 0 10px 0 #a81356",
      borderRadius: "8px",
      borderWidth: "2px",
      borderColor: "#9d4edd",
      colorTextPlaceholder: "#c0c0dd",
      hoverBorderColor: "#c77dff",
      textColor: "#c0c0dd",
      placeholderColor: "#7b2cbf",
    },
    Modal: {
      headerBg: "#2e2e4a",
      bodyBg: "#1e1e2e",
      footerBg: "#2e2e4a",
      textColor: "#c0c0dd",
      borderRadius: "8px",
      boxShadow: "0 0 10px 0 rgba(157, 78, 221, 0.5)",
    },
    Checkbox: {
      colorText: "#ece9e9", // Dark text color
    },
    Tag: {
      boxShadow: "2px 2px 0.4em red, -2px 0 0.4em #bcff8c",
    },
  },
};
