import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles/index.css";
import { ThemeProvider } from "./lib/theme";
import { NotificationsProvider } from "./lib/notifications.jsx";
import { AuthProvider } from "./lib/auth";        // ⭐ MOVE HERE


createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <NotificationsProvider>
      <ThemeProvider>
        <BrowserRouter>
          <AuthProvider>          {/* ⭐ moved from App.jsx */}
            <App />
          </AuthProvider>
        </BrowserRouter>
      </ThemeProvider>
    </NotificationsProvider>
  </React.StrictMode>
);
