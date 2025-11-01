import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./i18n"; // ✅ make sure i18n is initialized before App renders

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
