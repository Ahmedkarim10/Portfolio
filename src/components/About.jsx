import React from "react";

function About() {
  return (
    <section
      id="about"
      className="vh-100 d-flex align-items-center bg-secondary text-white"
    >
      <div className="container">
        <div className="row justify-content-center text-center">
          <div className="col-lg-8">
            <h2 className="fw-bold mb-4">About Me</h2>
            <p className="lead">
              Hi! I’m <strong>Ahmed</strong>, a passionate and self-driven 
              <span className="text-warning"> Frontend Developer</span> who loves 
              turning ideas into beautiful, responsive, and user-friendly websites. 
              My journey in web development started with curiosity, and today it has 
              become a skill I constantly polish.
            </p>
            <p>
              💻 I specialize in <strong>React, JavaScript, Bootstrap</strong> and 
              modern web technologies.  
              🎨 I enjoy creating clean designs that not only look great but also 
              provide smooth user experiences.  
              🚀 My goal is to grow as a developer, work on exciting projects, and 
              contribute to building the digital future.
            </p>
            <p>
              When I’m not coding, you’ll find me exploring new tech trends, learning 
              something new every day, or working on small creative projects.
            </p>
            <a href="#projects" className="btn btn-outline-light mt-3">
              See My Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
