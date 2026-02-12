import React from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import LoginPage from "./features/LoginPage";
import SignupPage from "./features/SignupPage";

function App() {
  return (
    <React.StrictMode>
      <Router>
        <Routes>
          {/* Think of these like your Flutter Routes */}
          <Route path="/" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
        </Routes>
      </Router>
    </React.StrictMode>
  );
}

export default App;
