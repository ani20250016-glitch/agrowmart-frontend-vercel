import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { VendorProvider } from "./context/VendorContext";
import "./styles/index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>  {/* <-- Must wrap App with Router */}
      <VendorProvider>
        <App />
      </VendorProvider>
    </BrowserRouter>
  </React.StrictMode>
);
