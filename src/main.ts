import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import "./style.css";

const root = document.getElementById("root");
if (root) {
  ReactDOM.createRoot(root).render(React.createElement(React.StrictMode, null, React.createElement(RouterProvider, { router })));
}
