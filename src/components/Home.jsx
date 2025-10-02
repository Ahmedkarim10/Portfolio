

import React from "react";
import profilePic from "/profile.jpg";


function Home() {
  return (
    <section id="home" className="vh-100 d-flex align-items-center bg-light">
      <div className="container">
        <div className="row align-items-center">
          
          {/* Left Side - Intro Text */}
          <div className="col-md-6">
            <h1 className="fw-bold">Hi, I'm Ahmed 👋</h1>
            <h3 className="text-primary mb-3">Frontend Developer</h3>
            <p className="lead">
              I create responsive and modern websites using 
              <strong> React, JavaScript, HTML, CSS, and Bootstrap</strong>.
            </p>
            <a href="#projects" className="btn btn-primary btn-lg mt-3">
              View My Work
            </a>
          </div>

         
          <div className="col-md-6 text-center">
            <img
              src={profilePic}
              alt="Profile"
              className="img-fluid rounded-circle shadow"
              style={{ maxWidth: "500px" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;

