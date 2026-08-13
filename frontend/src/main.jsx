import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App.jsx";

import "./index.css";


<<<<<<< HEAD
const root =
  document.getElementById("root");


if (!root) {
  throw new Error(
    'Root element "#root" was not found.'
  );
}


ReactDOM.createRoot(root).render(
=======
ReactDOM.createRoot(
  document.getElementById("root")
).render(

>>>>>>> b5fb3bd (Updated main.jsx)
  <React.StrictMode>

    <App />

  </React.StrictMode>

);