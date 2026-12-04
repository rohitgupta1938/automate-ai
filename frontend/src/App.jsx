import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Home from "./pages/Home.jsx";
import { me } from "./features/auth.js";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "./redux/userSlice.js";
import CreateAgent from "./pages/CreateAgent.jsx";
import Agents from "./pages/Agents.jsx";

function App() {
  const dispach = useDispatch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchKare = async () => {
      try {
        const data = await me();
        dispach(setUserData(data));
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchKare();
  }, [dispach]);

  const { userData } = useSelector((state) => state.user);

  if (loading) {
    return null;
  }

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={userData ? <Navigate to="/" replace /> : <Login />}/>
          <Route path="/signup" element={userData ? <Navigate to="/" replace /> : <Signup />} />
          <Route path="/" element={userData ? <Home /> : <Navigate to="/login" replace />} />
          <Route path="/agents/new" element={userData ? <CreateAgent /> : <Navigate to="/login" replace />}/>
          <Route path="/agents" element={<Agents/>}/>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
