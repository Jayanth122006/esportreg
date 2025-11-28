import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import styled, { css } from "styled-components";
import logo from "../assets/esportlogo.png";
import profileIcon from "../assets/profile.png";

// Navbar Container
const NavContainer = styled.nav`
  position: fixed;
  top: 0; left: 0;
  width: 100%;
  display: flex; justify-content: center; align-items: center;
  padding: 15px 30px;
  z-index: 1000;
  background: rgba(10,10,10,0.25);
  backdrop-filter: blur(15px);
  border-bottom: 1px solid rgba(255,255,255,0.1);
`;

// Content Wrapper
const NavContent = styled.div`
  width: 100%;
  max-width: 1200px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.img` height: 40px; border-radius: 14px; `;

// Menu Links
const Links = styled.ul`
  display: flex; gap: 40px;
  list-style: none;

  @media(max-width:768px){ display:none; }
`;

const LinkItem = styled(NavLink)`
  color: #e0e0e0;
  font-weight: 500;
  text-decoration: none;
  transition: 0.3s;

  &.active, &:hover { color:#fff; }
`;

// Buttons
const Button = styled.button`
  background:${({ $primary })=> $primary ?"#fff":"transparent"};
  color:${({ $primary })=> $primary ?"#000":"#fff"};
  border:1px solid #fff;
  border-radius:50px;
  padding:10px 25px;
  cursor:pointer;
  font-weight:600;
`;

const ProfileImg = styled.img`
  width: 42px;
  height: 42px;
  border-radius: 50%;
  cursor: pointer;
  border: 2px solid #fff;
`;

const Dropdown = styled.div`
  position: absolute;
  top: 70px;
  right: 20px;
  background: #222;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 0 20px rgba(0,0,0,0.4);
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export default function Navbar() {
  const navigate = useNavigate();
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [dropdown, setDropdown] = useState(false);

  // Check login state
  useEffect(() => {
    const u = localStorage.getItem("loggedInUser");
    if (u) setLoggedInUser(u);
  }, []);

  const logout = () => {
    localStorage.removeItem("loggedInUser");
    setLoggedInUser(null);
    navigate("/");
  };

  return (
    <NavContainer>
      <NavContent>

        <NavLink to="/"><Logo src={logo} /></NavLink>

        <Links>
          <li><LinkItem to="/">Home</LinkItem></li>
          <li><LinkItem to="/games">Games</LinkItem></li>
          <li><LinkItem to="/news">News</LinkItem></li>
          <li><LinkItem to="/contact">Contact</LinkItem></li>
        </Links>

        {/* Show Login + Signup if NOT logged in */}
        {!loggedInUser && (
          <div style={{display:"flex",gap:"15px"}}>
            <Button onClick={()=>navigate("/auth/login")}>Login</Button>
            <Button $primary onClick={()=>navigate("/auth/signup")}>Sign Up</Button>
          </div>
        )}

        {/* Show Profile if logged in */}
        {loggedInUser && (
          <div style={{ position:"relative" }}>
            <ProfileImg src={profileIcon} onClick={()=>setDropdown(!dropdown)} />

            {dropdown && (
              <Dropdown>
                <p style={{color:"#fff"}}>Hi, {loggedInUser}</p>
                <Button onClick={logout}>Logout</Button>
              </Dropdown>
            )}
          </div>
        )}

      </NavContent>
    </NavContainer>
  );
}
