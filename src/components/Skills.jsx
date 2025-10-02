

import React from "react";

function Skills() {
  return (
    <section id="skills" className="py-5 bg-dark text-white">
      <div className="container">
        <h2 className="text-center fw-bold mb-5">My Skills</h2>
        
        <div className="row">
          {/* Left Column */}
          <div className="col-md-6 mb-4">
            <h5>HTML & CSS</h5>
            <div className="progress mb-3">
              <div
                className="progress-bar bg-success"
                role="progressbar"
                style={{ width: "90%" }}
              >
                90%
              </div>
            </div>

            <h5>JavaScript</h5>
            <div className="progress mb-3">
              <div
                className="progress-bar bg-warning"
                role="progressbar"
                style={{ width: "70%" }}
              >
                70%
              </div>
            </div>

            <h5>Bootstrap</h5>
            <div className="progress mb-3">
              <div
                className="progress-bar bg-info"
                role="progressbar"
                style={{ width: "85%" }}
              >
                85%
              </div>
            </div>
          </div>

          
          <div className="col-md-6 mb-4">
            <h5>React.js</h5>
            <div className="progress mb-3">
              <div
                className="progress-bar bg-primary"
                role="progressbar"
                style={{ width: "55%" }}
              >
                55%
              </div>
            </div>

            

            <h5>Responsive Design</h5>
            <div className="progress mb-3">
              <div
                className="progress-bar bg-secondary"
                role="progressbar"
                style={{ width: "85%" }}
              >
                85%
              </div>
            </div>
                    <h5>Responsive Design</h5>
            <div className="progress mb-3">
              <div
                className="progress-bar bg-secondary"
                role="progressbar"
                style={{ width: "85%" }}
              >
                85%
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;

