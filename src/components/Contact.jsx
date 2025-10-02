

import React from "react";

function Contact() {
  return (
    <section id="contact" className="py-5 bg-light">
      <div className="container text-center">
        <h2 className="fw-bold mb-4">Contact Me</h2>
        <p className="lead mb-4">
          I’d love to connect with you! Feel free to reach out through email, phone,
          or check out my work on GitHub & LinkedIn.
        </p>

        {/* Contact Info */}
        <div className="mb-4">
          <p><strong>Email:</strong> ahmed3333karim@gmail.com</p>
          <p><strong>Phone:</strong> +92-330-3639093</p>
        </div>

        {/* Social Links */}
        <div className="d-flex justify-content-center gap-3">
          <a
            href="https://github.com/Ahmedkarim10?tab=overview&from=2025-10-01&to=2025-10-03"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-dark"
          >
            <i className="bi bi-github"></i> GitHub
          </a>

          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <i className="bi bi-linkedin"></i> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;

