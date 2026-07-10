import React from 'react'
import { Button } from './companents/button'
import { MySkills } from './companents/mySkills'
import { Experience } from './companents/experience'
import logo from "./assets/imgs/logo 1 (1).png"
import menu from "./assets/imgs/material-symbols_menu.png"
import images from "./assets/imgs/Frame 42.png"
import evan from "./assets/imgs/Group 1000015839.png"
import skill1 from "./assets/imgs/icon-git.png"
import java from "./assets/imgs/icon-javscript.png"
import sass from "./assets/imgs/icon-sass.png"
import nest from "./assets/imgs/icon-nest.png"
import story from "./assets/imgs/icon-storybook.png"
import socket from "./assets/imgs/icon-socket.png"
import google from "./assets/imgs/google.png"
import youtube from "./assets/imgs/youtube.png"
import apple from "./assets/imgs/apple.png"
import aboutme from "./assets/imgs/Group 1000015845.png"
import { Projects } from './companents/projects'
import image52 from "./assets/imgs/image (52).png"
import more from "./assets/imgs/Read More.png"
import image53 from "./assets/imgs/image (53).png"
import image54 from "./assets/imgs/image (54).png"
import img55 from "./assets/imgs/image.png"
import img56 from "./assets/imgs/image1.png"
import img771 from "./assets/imgs/image 771.png"
import frme18 from "./assets/imgs/Frame 18 (1).png"
import { Testimonial } from './companents/testimonial'
import frame182 from "./assets/imgs/Frame 18 (2).png"
import face from "./assets/imgs/Button.png"
import logoWhite from "./assets/imgs/logo 1 (2).png"

const isMobile = window.innerWidth <= 768;
const isButton = window.innerWidth <= 768;

const App = () => {
  return (
    <>
      <header className='header'>
        <nav className='nav'>
          <div className='navLogo'>
            <img src={logo} alt="" />
            <h3>Personal</h3>
          </div>

          <div className='divH3'>
            <h3>About Me</h3>
            <h3>Skills</h3>
            <h3>Project</h3>
            <h3>Contact me</h3>
          </div>
          <img className='imgMenu' src={menu} alt="" />
          <Button style={{ background: "black", color: "white", padding: "10px 25px", borderRadius: "5px" }} text={"Resume"} />
        </nav>
      </header>

      <main className='main'>
        <section className='section1' style={{ marginTop: "40px" }}>
          <div className='divName'>
            <div>
              <h1 className='h1Name' style={{ fontWeight: "10" }}>Hello I’am <span style={{ fontWeight: "800" }}>Evren Shah. Frontend</span> Developer Based In <span style={{ fontWeight: "800" }}>India.</span></h1>

              <p>I'm Evren Shah Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to specimen book.</p>
            </div>

            <img src={images} alt="" />
          </div>
          <div>
            <img className='img1' src={evan} alt="" />
          </div>
        </section>

        <section className='section2'>
          <h1 style={{ fontWeight: "100", fontSize: "40px", textAlign: "center", marginTop: "100px" }}>My <span style={{ fontWeight: "800" }}>Skills</span></h1>

          <div className='divIcon1'>
            <MySkills icon={skill1} text={"Git"} />
            <MySkills style={{ background: "black", color: "white" }} icon={java} text={"javascript"} />
            <MySkills icon={sass} text={"Sass/scss"} />
            <MySkills icon={nest} text={"Nest.Js"} />
            <MySkills icon={story} text={"Storybook"} />
            <MySkills icon={nest} text={"Nest.Js"} />
            <MySkills icon={skill1} text={"Git"} />
            <MySkills icon={story} text={"Storybook"} />
            <MySkills icon={socket} text={"Socket.io"} />
            <MySkills icon={sass} text={"Sass/scss"} />
          </div>
        </section>

        <section className="section3">
          <div className='divSec3'>
            <h1 style={{ fontWeight: "100", fontSize: "40px", textAlign: "center" }}>My <span style={{ fontWeight: "800" }}>Experience</span></h1>

            <div className='divExperience'>
              <Experience icon={google} info={"Lead Software Engineer at Google"} about={"As a Senior Software Engineer at Google, I played a pivotal role in developing innovative solutions for Google's core search algorithms. Collaborating with a dynamic team of engineers, I contributed to the enhancement of search accuracy and efficiency, optimizing user experiences for millions of users worldwide."} />
              <Experience style={{ background: "#27272A" }} icon={youtube} info={"Software Engineer at Youtube"} about={"At Youtube, I served as a  Software Engineer, focusing on the design and implementation of backend systems for the social media giant's dynamic platform. Working on projects that involved large-scale data processing and user engagement features, I leveraged my expertise to ensure seamless functionality and scalability."} />
              <Experience icon={apple} info={"Junior Software Engineer at Apple"} about={"During my tenure at Apple, I held the role of Software Architect, where I played a key role in shaping the architecture of mission-critical software projects. Responsible for designing scalable and efficient systems, I provided technical leadership to a cross-functional team."} />
            </div>
          </div>
        </section>

        <section className='section4'>
          <div className='divAboutMeAll'>
            <img src={aboutme} alt="" />
            <div className='divAboutMe'>
              <h1 style={{ fontWeight: "100", fontSize: "40px" }}>About <span style={{ fontWeight: "800" }}>Me</span></h1>

              <p style={{ fontSize: "19px" }}>I'm a passionate, self-proclaimed designer who specializes in full stack development (React.js & Node.js). I am very enthusiastic about bringing the technical and visual aspects of digital products to life. User experience, pixel perfect design, and writing clear, readable, highly performant code matters to me.</p>
              <p style={{ fontSize: "19px" }}>I began my journey as a web developer in 2015, and since then, I've continued to grow and evolve as a developer, taking on new challenges and learning the latest technologies along the way. Now, in my early thirties, 7 years after starting my web development journey, I'm building cutting-edge web applications using modern technologies such as Next.js, TypeScript, Nestjs, Tailwindcss, Supabase and much more.</p>
              <p style={{ fontSize: "19px" }}>When I'm not in full-on developer mode, you can find me hovering around on twitter or on indie hacker, witnessing the journey of early startups or enjoying some free time. You can follow me on Twitter where I share tech-related bites and build in public, or you can follow me on GitHub.</p>
            </div>
          </div>
        </section>

        <section className='section5'>
          <div className='divSection5'>
            <h1 style={{ fontWeight: "100", textAlign: "center", fontSize: "40px" }}>My <span style={{ fontWeight: "800" }}>Projects</span></h1>

            <div>
              <Projects pic1={img55} pic={image52} num={"01"} info={"Crypto Screener Application"} desc={"I'm Evren Shah Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to specimen book."} more={more} />
              <Projects pic1={img56} style={{ display: "flex", flexDirection: isMobile ? "column" : "row-reverse" }} pic={image53} num={"02"} info={"Euphoria - Ecommerce (Apparels) Website Template"} desc={"I'm Evren Shah Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to specimen book.when an unknown printer took a galley of type and scrambled it to specimen book."} more={more} />
              <Projects pic1={img771} pic={image54} num={"03"} info={"Blog Website Template"} desc={"I'm Evren Shah Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to specimen book."} more={more} />
            </div>
          </div>
        </section>

        <section className='section6'>
          <h1 style={{ fontWeight: "100", textAlign: "center", fontSize: "40px" }}>My <span style={{ fontWeight: "800" }}>Testimonial</span></h1>

          <div className='divCardAll'>
            <Testimonial pic={frme18} info={"I recently had to jump on 10+ different calls across eight different countries to find the right owner."} name={"Evren Shah"} job={"Designer"} />
            <Testimonial style={{ background: "black", color: "white" }} pic={frame182} info={"I recently had to jump on 10+ different calls across eight different countries to find the right owner."} name={"Flora sheen"} job={"Designer"} />
            <Testimonial pic={frme18} info={"I recently had to jump on 10+ different calls across eight different countries to find the right owner."} name={"Evren Shah"} job={"Designer"} />
          </div>
        </section>

        <section className='section7'>
          <div className='divInput'>
            <input className='input1' type="text" placeholder='Your name' />
            <input className='input1' type="text" placeholder='Email' />
            <input className='input1' type="text" placeholder='Your website (If exists)' />
            <textarea className='textArea' placeholder='How can I help?*'></textarea>

            <div className='bobImages'>
              <Button style={{ background: "black", color: "white", padding: "17px 25px", borderRadius: "5px", fontSize: "18px", display: isButton ? "block" : "block" }} text={"Get In Touch"} />
              <img src={images} alt="" />
            </div>
          </div>

          <div className='divspecial'>
            <h1 className='something'>Let’s talk for Something special</h1>
            <h3>I seek to push the limits of creativity to create high-engaging, user-friendly, and memorable interactive experiences.</h3>
            <div>
              <h2>Youremail@gmail.com</h2>
              <h2>1234567890</h2>
            </div>
          </div>
        </section>
      </main>

      <footer className='footer'>
        <div className='divFooter'>
          <div className='divLogoWhite'>
            <img src={logoWhite} alt="" />
            <h3>Personal</h3>
          </div>

          <div style={{textAlign:"end"}}>
            <h4>@ 2019-2023 Personal</h4>
            <h4>Made In Figma</h4>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App