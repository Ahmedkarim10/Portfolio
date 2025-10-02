

import React from "react";

function Projects() {
  return (
    <section id="projects" className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center fw-bold mb-5">My Projects</h2>
        <div className="row g-4">
          
          {/* HTML & CSS Projects */}
          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <img src="https://via.placeholder.com/300x200" className="card-img-top" alt="Project 1" />
              <div className="card-body">
                <h5 className="card-title">Portfolio Website</h5>
                <p className="card-text">A clean and responsive portfolio website built with HTML & CSS.</p>
                <a href="#" target="_blank" className="btn btn-primary btn-sm">Live Demo</a>
              </div>
            </div>
          </div>
          
          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <img src="https://via.placeholder.com/300x200" className="card-img-top" alt="Project 2" />
              <div className="card-body">
                <h5 className="card-title">Landing Page</h5>
                <p className="card-text">A modern landing page design using pure HTML & CSS with flexbox and grid.</p>
                <a href="#" target="_blank" className="btn btn-primary btn-sm">Live Demo</a>
              </div>
            </div>
          </div>

          {/* JavaScript Projects */}
          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <img src="https://via.placeholder.com/300x200" className="card-img-top" alt="Project 3" />
              <div className="card-body">
                <h5 className="card-title">To-Do List App</h5>
                <p className="card-text">A simple JavaScript To-Do List app with add, delete, and mark-as-done features.</p>
                <a href="#" target="_blank" className="btn btn-primary btn-sm">Live Demo</a>
              </div>
            </div>
          </div>
          
          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <img src="https://via.placeholder.com/300x200" className="card-img-top" alt="Project 4" />
              <div className="card-body">
                <h5 className="card-title">Weather App</h5>
                <p className="card-text">JavaScript app that fetches real-time weather data using an API.</p>
                <a href="#" target="_blank" className="btn btn-primary btn-sm">Live Demo</a>
              </div>
            </div>
          </div>

          {/* React Projects */}
          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <img src="https://via.placeholder.com/300x200" className="card-img-top" alt="Project 5" />
              <div className="card-body">
                <h5 className="card-title">React Counter App</h5>
                <p className="card-text">A simple React counter app with increment, decrement, and reset functionality.</p>
                <a href="#" target="_blank" className="btn btn-primary btn-sm">Live Demo</a>
              </div>
            </div>
          </div>
          
          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <img src="https://via.placeholder.com/300x200" className="card-img-top" alt="Project 6" />
              <div className="card-body">
                <h5 className="card-title">React Portfolio</h5>
                <p className="card-text">A complete personal portfolio website built using React and Bootstrap.</p>
                <a href="#" target="_blank" className="btn btn-primary btn-sm">Live Demo</a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Projects;

