import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-container">
      <h1>Contact Us</h1>
      <p className="contact-text">
        We'd love to hear from you. Feel free to contact us for any queries or
        maintenance-related support.
      </p>

      <div className="contact-content">

        <div className="contact-info">
          <h2>Society Office</h2>

          <p><strong>📍 Address:</strong> Green Valley Society, Borivali, Mumbai, Maharashtra</p>

          <p><strong>📞 Phone:</strong> +91 9876543210</p>

          <p><strong>📧 Email:</strong> support@maintenance.com</p>

          <p><strong>🕒 Office Hours:</strong> Monday - Saturday (9:00 AM - 6:00 PM)</p>
        </div>

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <input
            type="text"
            placeholder="Subject"
            required
          />

          <textarea
            rows="5"
            placeholder="Write your message..."
            required
          ></textarea>

          <button type="submit">Send Message</button>

        </form>

      </div>
    </div>
  );
}

export default Contact;