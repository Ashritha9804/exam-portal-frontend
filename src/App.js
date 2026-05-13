import React from "react";
import TestPage from "./pages/TestPage";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Exams from "./pages/Exams";
import Results from "./pages/Results";
import Profile from "./pages/Profile";


function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/exams" element={<Exams />} />

        <Route path="/results" element={<Results />} />

        <Route path="/profile" element={<Profile />} />
        <Route path="/test" element={<TestPage />} />

      </Routes>

    </BrowserRouter>

  );
}

export default App;