import React from "react";
import "./Navbar.css";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div id="Navbar_Component_Section">
      <nav id="Desktop_Nav_Bar">
        <img
          src="https://www.ziel.works/_next/image?url=%2Flogo%2Fzielviolet.png&w=1080&q=75"
          alt="Logo"
        />
        <div id="Desktop_Nav_List">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "Desktop_Nav_Items active" : "Desktop_Nav_Items"
            }
          >
            HOME
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "Desktop_Nav_Items active" : "Desktop_Nav_Items"
            }
          >
            ABOUT
          </NavLink>
          <NavLink
            to="/projects"
            className={({ isActive }) =>
              isActive ? "Desktop_Nav_Items active" : "Desktop_Nav_Items"
            }
          >
            PROJECTS
          </NavLink>
        </div>
        <Link to="/contact" id="Desktop_Nav_Button">
          <i className="fa-regular fa-hand"></i>
          <p>Get in Touch</p>
        </Link>
      </nav>
      <nav id="Mobile_Nav_Bar">
        <div id="Mobile_Nav_Font_Icons">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "Mobile_Nav_Active_Link active"
                : "Mobile_Nav_Active_Link"
            }
          >
            <i className="fa-solid fa-house"></i>
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive
                ? "Mobile_Nav_Active_Link active"
                : "Mobile_Nav_Active_Link"
            }
          >
            <i className="fa-solid fa-eject"></i>
          </NavLink>

          <NavLink
            to="/projects"
            className={({ isActive }) =>
              isActive
                ? "Mobile_Nav_Active_Link active"
                : "Mobile_Nav_Active_Link"
            }
          >
            <i className="fa-solid fa-diagram-project"></i>
          </NavLink>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
