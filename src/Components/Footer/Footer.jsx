import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div id="Footer_Component_Section">
      <div id="Footer_Section_Container">
        <div id="Footer_Left_Component">
          <div id="Footer_Left_Top_Nav">
            <div id="Footer_top_logo">
              <img
                src="https://www.ziel.works/_next/image?url=%2Flogo%2Fzielviolet.png&w=1080&q=75"
                alt=""
              />
              <h1>Masthan</h1>
            </div>
            <p>
              I’m a Frontend Developer crafting interactive, accessible, and
              visually engaging digital experiences with a strong focus on
              modern UI/UX principles. I specialize in building intuitive,
              user-centric interfaces that deliver seamless, responsive, and
              high-performance web solutions. By combining clean, scalable code
              with thoughtful design thinking, I aim to create digital products
              that are both functional and visually compelling.
            </p>
          </div>
          <div id="Footer_top_Bottom">
            <div id="Footer_Social_Icon_Logos">
              <div className="Social_Icons">
                <a href="https://github.com/Masthan798?tab=repositories">
                  <i class="fa-brands fa-github"></i>
                </a>
                <a href="https://www.linkedin.com/feed">
                  <i class="fa-brands fa-linkedin"></i>
                </a>
                <a href="#">
                  <i class="fa-brands fa-instagram"></i>
                </a>
                <a href="#">
                  <i class="fa-brands fa-square-facebook"></i>
                </a>
                <a href="https://github.com/Masthan798?tab=repositories">
                  <i class="fa-brands fa-github"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div id="Footer_Right_Component">
          <div className="Footer_Right_Lists">
            <Link to="/" className="Footer_links">
              <p>Home</p>
            </Link>
            <a href="#" className="Footer_links">
              <p>Analytics</p>
            </a>
            <Link to="/about" className="Footer_links">
              <p>About</p>
            </Link>
            <a href="https://drive.google.com/file/d/1GgCqvTe_lw-cBHTtzos0oiFrGagGxDRV/view?usp=drive_link" className="Footer_links">
              <p>Resume</p>
            </a>
          </div>
          <div className="Footer_Right_Lists">
            <Link to="/contact" className="Footer_links">
              <p>Contact</p>
            </Link>
            <a href="https://github.com/Masthan798?tab=repositories" className="Footer_links">
              <p>Github</p>
            </a>
            <a href="#" className="Footer_links">
              <p>Instagram</p>
            </a>
            <a href="https://www.linkedin.com/feed" className="Footer_links">
              <p>Linkedin</p>
            </a>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
