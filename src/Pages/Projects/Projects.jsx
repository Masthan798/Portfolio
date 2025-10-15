import React from 'react'
import './Projects.css'
import Project from '../../assets/Projects_Assests/Project'

const Projects = () => {


  


  return (
    <div id='Projects_pages_Section'>
       <div id="Home_Project_Section">
        <div id="Home_Project_Container">
          <h1>Where Design Meets Development</h1>
          <div id="Home_Project_Box">

            {Project.map((item, index) => (
              <a href={item.link} id="Home_Project_Card" key={index} className='fade-up'>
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
        </div>
      </div>
    </div>
  )
}

export default Projects
