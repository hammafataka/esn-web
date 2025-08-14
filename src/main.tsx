import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "bootstrap/dist/css/bootstrap.css";
import App from "./App.tsx";
import { ThemeProvider } from "./context/ThemeProvider.tsx";
import { BrowserRouter } from "react-router-dom";
import AppProviders from "./initializers/AppProviders.tsx";
import AppInitializer from "./initializers/AppInitializer.tsx";

createRoot(document.getElementById("root")!).render(
  <ThemeProvider>
    <BrowserRouter>
      <AppProviders>
        <AppInitializer>
          <App />
        </AppInitializer>
      </AppProviders>
    </BrowserRouter>
  </ThemeProvider>,
);
