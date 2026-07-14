import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-section">
          <h2>MyMaintenance</h2>
          <p>
            A smart and secure Maintenance Payment Management System
            that helps residents pay maintenance fees quickly and easily.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>

          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Payment</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Services</h3>

          <ul>
            <li>Maintenance Payment</li>
            <li>Payment History</li>
            <li>Digital Receipt</li>
            <li>Notice Board</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>

          <p>📍 Mumbai, Maharashtra</p>
          <p>📞 +91 9876543210</p>
          <p>📧 support@mymaintenance.com</p>
        </div>

      </div>

      <hr />

      <div className="footer-bottom">
        <p>© 2026 MyMaintenance. All Rights Reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;