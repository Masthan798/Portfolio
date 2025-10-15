import React from "react";
import "./Home.css";
import StackLogo from "../../assets/StackFolder/StackFolder";
import axe from "../../assets/axe.png";
import screen from "../../assets/maximize.png";
import diamond from "../../assets/diamond.png";
import music from "../../assets/wave-sound.png";

import Projects from "../../assets/Projects_Assests/Project";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div id="Home_Page_Section_Container">
      <div id="Home_page_Section">
        <div id="Home_Text_Container">
          <span id="Home_Intro">
            <p>Creative Designer & Developer</p>
            <i class="fa-regular fa-lightbulb"></i>
          </span>
          <h1>
            Design Engineer who makes pixels pixels dance and ideas ideas come
            alive.
          </h1>
          <p className="Home_intro_p">
            Digital should feel fun and engaging. I craft immersive experiences
            that blend creativity<br></br> with technology, ensuring
            functionality meets aesthetics.
          </p>
        </div>
        <div id="Spinliner_Container">
          <spline-viewer
            url="https://prod.spline.design/Go7-8KuerMVrrmba/scene.splinecode"
            id="Spline"
          ></spline-viewer>
        </div>
      </div>
      <div id="Home_Intro_Slider_Section">
        <h1>The Stack That Powers My Creations</h1>

        <div id="Home_Section_All_Cards">
          <div className="Home_Card_Sections">
            <div id="Home_Top_Intro">
              <div className="Home_Slider_Section">
                <div className="Home_Slider">
                  {StackLogo.map((logo) => (
                    <img src={logo.image} alt="" />
                  ))}
                </div>
                <h2>Tech Stack Mainly Use</h2>
              </div>

              <div id="Card_Flip_top" className="fadeUp">
                <div className="card_inner">
                  <div className="front_Card">
                    <div className="front_top_nav">
                      <img src={axe} alt="" />
                    </div>
                    <div className="front_bottom_nav">
                      <p>Scope Of Work</p>
                      <img src={screen} alt="" />
                    </div>
                  </div>

                  <div className="back_Card">
                    <span>Scope Of Work</span>
                    <ul className="backcard_list">
                      <li>UI / UX</li>
                      <li>Web Design</li>
                      <li>Development</li>
                      <li>Prototyping</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="Home_Card_Sections_Second">
            <div id="Card_Flip_top" className="fadeUp">
              <div className="card_inner">
                <div className="front_Card">
                  <div className="front_top_nav">
                    <img src={diamond} alt="" />
                  </div>
                  <div className="front_bottom_nav">
                    <p>Principles</p>
                    <img src={screen} alt="" />
                  </div>
                </div>

                <div className="back_Card">
                  <span>Principles</span>
                  <ul className="backcard_list">
                    <li>Performance matters, fast and lightweight</li>
                    <li>Iterate and improve</li>
                    <li>Clarity over complexity</li>
                    <li>It's not user, it's human</li>
                  </ul>
                </div>
              </div>
            </div>
            <div id="Home_Card_right">
              <div id="Home_Card_left_Nav">
                <img src={music} alt="" />
                <p>Jio Music Last Played</p>
              </div>
              <div id="Home_Card_Music_Container">
                <div id="Left_Card_music">
                  <img
                    src="https://www.ziel.works/_next/image?url=https%3A%2F%2Fi.scdn.co%2Fimage%2Fab67616d0000b273582ec471820177aba5124562&w=2048&q=75"
                    alt=""
                  />
                  <div id="Card_music_Text">
                    <p>We don't Talk AnyMore</p>
                    <p>もう話さない</p>
                    <a href="#" className="Music_Btn">
                      <span>Play On Jio</span>
                      <i className="fa-solid fa-arrow-right"></i>
                    </a>
                  </div>
                </div>

                <div id="Card_Music_Animation">
                  <div className="loader"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="Home_Project_Section">
        <div id="Home_Project_Container">
          <h1>Where Design Meets Development</h1>
          <div id="Home_Project_Box">

            {Projects.slice(0,3).map((item, index) => (
              <a href={item.link} id="Home_Project_Card" key={index}>
                <img
                  src={item.image}
                  alt=""
                />

                <div id="Home_Project_Text">
                  <p>{item.tittle.toUpperCase()}</p>
                  <p>PROJECT</p>
                </div>

                <div id="Home_Project_Slide_Carsoul">
                  <div id="Home_Project_Slide">
                    {item.title.map((p,i)=>
                     <span>{p}</span>
                    )}
                  </div>
                </div>
              </a>
            ))}

          </div>
          <Link to="/projects" className="Home_Project_Section_Btn">
            <p>See More</p>
            <i class="fa-solid fa-arrow-right"></i>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
