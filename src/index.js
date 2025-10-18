import React from "react";
import ReactDOM from "react-dom";
// Import Bootstrap CSS from the module path (inside src)
import "bootstrap/dist/css/bootstrap.min.css";
import App from "./App";
import "./index.css";

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById("root")
);
