import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Eclogo from "../assets/sportsPageImgs/esportlogo.png";
import Loginpgaeimg from "../assets/sportsPageImgs/loginpageimg.png";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const API = "/api";  // <-- IMPORTANT

      await axios.post(`${API}/auth/login`, {
        username,
        password,
      });

      localStorage.setItem("loggedInUser", username);

      alert("Login successful!");
      navigate("/");
    } catch (err) {
      alert("Invalid username or password.");
    }
  };

  return (
    <div className="main-container">
      <style>{`
          .main-container { display:flex;min-height:100vh;width:100vw;overflow:hidden;background:#000;color:#E0E0E0;font-family:Inter }
          .left-panel { flex:1;position:relative;background:#121212;overflow:hidden }
          .slideshow-image { position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover }
          .right-panel { width:520px;background:rgba(35,31,31,0.9);padding:50px;display:flex;flex-direction:column;justify-content:center }
          @media(max-width:768px){ .left-panel{display:none} .right-panel{width:100%;padding:30px} }
          .auth-card{ background:#1a1a1a;padding:2.5rem;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,0.5);max-width:400px;margin:auto }
          .logo{ width:80px;height:80px;border-radius:50%;border:1px solid #707070;box-shadow:0 0 15px rgba(112,112,112,0.4) }
          .title{ color:#F0F0F0;text-align:center;margin-bottom:20px;font-size:1.5rem;font-weight:700 }
          .input{ width:100%;padding:12px;margin:10px 0;border:2px solid transparent;border-radius:6px;background:#222;color:#E0E0E0 }
          .input:focus{ border:2px solid #707070 }
          .button{ background:white;color:#111;border:none;padding:14px;width:100%;margin-top:10px;border-radius:6px;font-weight:bold }
        `}</style>

      <div className="left-panel">
        <img className="slideshow-image" src={Loginpgaeimg} alt="" />
      </div>

      <div className="right-panel">
        <div className="auth-card">
          <img className="logo" src={Eclogo} alt="" />

          <form onSubmit={handleLogin}>
            <h2 className="title">Login Account</h2>

            <input className="input" type="text" placeholder="Username"
              value={username} onChange={(e)=>setUsername(e.target.value)} required />

            <input className="input" type="password" placeholder="Password"
              value={password} onChange={(e)=>setPassword(e.target.value)} required />

            <button className="button" type="submit">Login</button>

            <div className="small-text">
              Don’t have an account?
              <Link to="/auth/signup" className="link"> Create New</Link>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
}
