import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Approutes from "./routes/Approutes";

function App() {
  return <div className="flex flex-col min-h-screen">
    <Approutes />
  </div>;
}

export default App;
