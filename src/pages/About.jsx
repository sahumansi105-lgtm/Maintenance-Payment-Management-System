import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-container">

      <div className="about-header">
        <h1>About Us</h1>
        <p>
          Welcome to the Maintenance Payment Management System – a smart and
          secure platform designed to simplify maintenance fee collection and
          residential society management.
        </p>
      </div>

      <div className="about-content">

        <div className="about-box">
          <h2>🏢 Our Mission</h2>
          <p>
            Our mission is to provide an easy, transparent, and efficient way
            for residents to pay maintenance charges while helping society
            administrators manage payments, notices, and records digitally.
          </p>
        </div>

        <div className="about-box">
          <h2>🎯 Our Vision</h2>
          <p>
            To create a modern digital solution that reduces paperwork,
            improves communication, and makes society maintenance management
            simple for everyone.
          </p>
        </div>

        <div className="about-box">
          <h2>⭐ Key Features</h2>

          <ul>
            <li>✔ Secure Online Payments</li>
            <li>✔ Payment History</li>
            <li>✔ Digital Payment Receipts</li>
            <li>✔ Notice Board</li>
            <li>✔ Resident Management</li>
            <li>✔ Complaint Management</li>
            <li>✔ User-Friendly Interface</li>
          </ul>
        </div>

        <div className="about-box">
          <h2>💙 Why Choose Us?</h2>

          <p>
            We provide a secure, reliable, and easy-to-use platform that saves
            time for both residents and society administrators. Our system
            offers transparent payment tracking, quick access to maintenance
            records, and a convenient digital experience.
          </p>
        </div>

      </div>
    </div>
  );
}

export default About;