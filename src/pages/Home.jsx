import React from "react";
import "./Home.css";
import Card from "./Card";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Maintenance Payment Management System</h1>
          <p>
            Efficiently manage maintenance payments, bills, fines, and
            transactions for your residential complex with a secure and
            user-friendly platform.
          </p>

          <button
            className="hero-btn"
            onClick={() => navigate("/payment")}
          >
            Make Payment
          </button>
        </div>
      </section>

      {/* Services */}
      <section className="services">
        <h2>Our Services</h2>
        <p>
          We provide complete maintenance management services for residential
          societies.
        </p>

        <Card />
      </section>

      {/* Features */}
      <section className="features">
        <h2>Why Choose Us?</h2>

        <div className="feature-container">
          <div className="feature-box">
            <h3>💳 Secure Payments</h3>
            <p>Safe and encrypted online payment system.</p>
          </div>

          <div className="feature-box">
            <h3>📄 Instant Receipt</h3>
            <p>Receive a digital receipt immediately after payment.</p>
          </div>

          <div className="feature-box">
            <h3>📱 Easy Access</h3>
            <p>Pay maintenance anytime from any device.</p>
          </div>

          <div className="feature-box">
            <h3>⏰ 24×7 Availability</h3>
            <p>Access your payment details whenever you need.</p>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="statistics">
        <h2>Society Overview</h2>

        <div className="stats-container">
          <div className="stat-box">
            <h1>500+</h1>
            <p>Residents</p>
          </div>

          <div className="stat-box">
            <h1>250+</h1>
            <p>Flats</p>
          </div>

          <div className="stat-box">
            <h1>₹10L+</h1>
            <p>Maintenance Collected</p>
          </div>

          <div className="stat-box">
            <h1>98%</h1>
            <p>Successful Payments</p>
          </div>
        </div>
      </section>

      {/* Notices */}
      <section className="notice">
        <h2>Latest Notices</h2>

        <div className="notice-box">
          <p>📢 Maintenance payment due before the 10th of every month.</p>
          <p>📢 Water supply maintenance on Sunday (9 AM – 12 PM).</p>
          <p>📢 Society meeting on Friday at 7:00 PM.</p>
        </div>
      </section>

      {/* Call To Action */}
      <section className="cta">
        <h2>Pay Your Maintenance Easily</h2>

        <p>
          Manage your maintenance payments securely and keep track of your
          payment history with just a few clicks.
        </p>

        <button
          className="hero-btn"
          onClick={() => navigate("/payment")}
        >
          Pay Now
        </button>
      </section>
    </>
  );
}

export default Home;