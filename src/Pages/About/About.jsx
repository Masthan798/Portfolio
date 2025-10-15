import React from "react";
import "./About.css";
import diamond from "../../assets/diamond.png";
import screen from "../../assets/maximize.png";
import Stream from "../../assets/stream.png";
import Game from "../../assets/game.png";
import TechStack from "../../assets/StackFolder/TechStack";
import Live from "../../assets/Streaming/Stream";
import Skill from "../../assets/StackFolder/Skill";

import btech from "../../assets/Education/ASIT.jpg";
import diploma from "../../assets/Education/Vikas.jpg";
import SSC from "../../assets/Education/ssc.jpg";



import me from "../../assets/you.jpg"

const Data = [
  "Playing Cricket",
  "Watching Movies",
  "Playing",
  "Indoor",
  "OutDoor",
  "BGM",
  "Listening Music",
];

const Experience = [
  {
    id:1,
    image:"https://www.ziel.works/_next/image?url=%2Fabout%2Fexperience%2Ftth.png&w=1080&q=75",
    date : "Aug 2024-Feb 2025",
    title:"Web Developer Intern",
    company:"Demy Software Solutions",
    place:"Visakhapatnam, Andhra Pradesh 530048",
    desc : "Trained in modern web development practices while contributing to real-world projects. Designed and developed responsive interfaces, improving usability and aligning applications with organizational standards."
  },
  {
    id:2,
    image:"https://www.ziel.works/_next/image?url=%2Fabout%2Fexperience%2Fptgas.png&w=1080&q=75",
    date : "Jun 2025- Dec 2025",
    company:"Tap Academy",
    title:"Full Stack Web Developer Intern",
    place:"Bengaluru, Karnataka 560076",
    desc : "Designed and developed web interfaces for internal management tools, focusing on usability and design consistency. Supported team efforts in optimizing workflows and maintaining a cohesive visual identity"
  }
]



const About = () => {
  return (
    <div id="About_Pages_Section" className="page">
      <div id="About_Page_Cpntainer">
        <div id="About_Home_Page_Sction">
          <div id="About_Intro_Container">
            <h1>
              Practicing Frontend Developer and Designer dedicated to crafting
              exceptional digital experiences.
            </h1>
            <div id="About_Intro_Social_Icons">
              <a href="https://github.com/Masthan798?tab=repositories" className="About_Intro_Icons">
                <i class="fa-brands fa-square-github"></i>
              </a>
              <a href="https://www.linkedin.com/feed" className="About_Intro_Icons">
                <i class="fa-brands fa-square-linkedin"></i>
              </a>
              <a href="#" className="About_Intro_Icons">
                <i class="fa-brands fa-square-instagram"></i>
              </a>
              <a href="#" className="About_Intro_Icons">
                <i class="fa-brands fa-square-dribbble"></i>
              </a>
            </div>
          </div>

          <div id="About_Img_Wrapper">
            <img
              src={me}
              alt=""
            />
            <div className="About_Wrapper"></div>
          </div>
        </div>

        <div id="About_Tech_Stack_Page_Section">
          <h1>Tools & Technologies I Work With</h1>
          <div id="About_Tech_Stack_Page_Container">
            <div id="About_Tech_Stack_Left_Page_Section">
              <div className="About_Left_Page_Top">
                <p>Our Tools & Technologies</p>
                <div className="About_Left_Page_Slide_Container">
                  <div className="About_left_Slides_Images">
                    {TechStack.map((item, index) => (
                      <img src={item.image} alt="" />
                    ))}
                  </div>
                </div>
              </div>

              <div className="About_Left_Page_Bottom">
                <div className="About_Page_Left_card_inner">
                  <div id="About_Page_LeftCard_Flip_top">
                    <div className="About_Page_card_inner">
                      <div className="About_Page_front_Card">
                        <div className="front_top_nav">
                          <img src={diamond} alt="" />
                        </div>
                        <div className="front_bottom_nav">
                          <p>Principles</p>
                          <img src={screen} alt="" />
                        </div>
                      </div>

                      <div className="About_Page_back_Card">
                        <span>Principles</span>
                        <ul className="About_Page_backcard_list">
                          <li>Performance matters, fast and lightweight</li>
                          <li>Iterate and improve</li>
                          <li>Clarity over complexity</li>
                          <li>It's not user, it's human</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="About_Card_Container">
                  <div className="About_Card_Innner">
                    <div className="About_Stream_Container">
                      <div className="Stream_Card_Front">
                        <img src={Stream} alt="" />
                        <div className="Stream_Card_Front_Icons">
                          <p>Dive Into the Stream</p>
                          <img src={screen} alt="" />
                        </div>
                      </div>

                      <div className="Stream_Card_Back">
                        <span>Dive Into the Stream</span>
                        <div className="Stream_Card_Back_Images">
                          <div className="scroll-track">
                            {Live.concat(Live).map((item, index) => (
                              <img src={item.image} alt="" key={index} />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="About_Card_Innner">
                    <div className="About_Stream_Container">
                      <div className="Stream_Card_Front">
                        <img src={Game} alt="" />
                        <div className="Stream_Card_Front_Icons">
                          <p>Finding Balance</p>
                          <img src={screen} alt="" />
                        </div>
                      </div>

                      <div className="Stream_Card_Back">
                        <span>Finding Balance</span>
                        <div className="Stream_Card_Back_Images">
                          <div className="scroll-track">
                            {Data.map((item, index) => (
                              <p key={index}>{item}</p>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div id="About_Tech_Stack_Right_Page_Section">
              <div className="About_Right_Page_front_Card">
                <p>Our Tec Stack Progress</p>

                <div className="About_All_Skill_Container">
                  {Skill.map((item, index) => (
                    <div className="About_Page_Skill_Container">
                      <p>{item.Catogery}</p>
                      <div className="About_Card_Container_Skills_Section">
                        {item.Data.map((item) => (
                          <div className="About-Skill-conatiner">
                            <img src={item.image} alt="" />
                            <div className="About_Tech_Card_Right_Text">
                              <div className="progress-bar">
                                <div
                                  className="progress-fill"
                                  style={{ width: `${item.level}%` }}
                                ></div>
                              </div>
                              <div className="About_Card_Right_Tech_Range">
                                <p>{item.name.toUpperCase()}</p>
                                <p>{item.level}%</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* <div id="About_Education_Section">
          <h1>Steps of My Knowledge</h1>
          <div id="About_Education_Container">
            {Education.map((item, index) => (
              <div id="About_Education_Card" key={index}>
                <img src={item.image} alt="" />
                <div id="Education_Bottom_Container">
                  <span>{item.institution}</span>
                  <div id="About_Education_Detailes">
                    <div className="detailes">
                      <p>{item.deg}</p>
                      <p>Degree</p>
                    </div>
                    <div className="detailes">
                      <p>{item.duration}</p>
                      <p>duration</p>
                    </div>
                    <div className="detailes">
                      <p>{item.grade}</p>
                      <p>Grade</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div> */}

        <div id="About_Experince_Section">
          <h1>Professional Experience & Organizations</h1>
          <div id="About_Experince_Container">
            <p>EXPERIENCE & ORGANIZATION</p>
            <span className="Container_txt">
              Building elegant, fast, and human-centered interfaces—merging
              creativity with functionality
            </span>
            <div id="About_Experince_Container_Box">
              {Experience.map((item,index)=>
               <div id="About_Experince_Card" key={index}>
                <div className="About_Card_Info">
                  <p>{item.date}</p>
                </div>
                <div className="About_Card_Info">
                  <h2>{item.title}</h2>
                  <p>{item.place}</p>
                </div>
                <div className="About_Card_Info">
                  <span className="Card_text">{item.desc}</span>
                </div>
                <div className="About_Card_Info">
                  <img
                    src={item.image}
                    alt=""
                  />
                </div>
              </div>
              )}
             
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
