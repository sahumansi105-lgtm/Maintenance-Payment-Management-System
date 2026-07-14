import React, { useState } from "react";
import "./Payment.css";

function Payment() {
  const [formData, setFormData] = useState({
    flatNo: "",
    name: "",
    amount: "",
    type: "",
    method: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(`
Payment Successful!

Flat No : ${formData.flatNo}
Name : ${formData.name}
Maintenance : ${formData.type}
Amount : ₹${formData.amount}
Method : ${formData.method}
    `);

    setFormData({
      flatNo: "",
      name: "",
      amount: "",
      type: "",
      method: "",
    });
  };

  return (
    <div className="payment-container">
      <form className="payment-box" onSubmit={handleSubmit}>
        <h2>Make Payment</h2>

        <input
          type="text"
          name="flatNo"
          placeholder="Flat Number (e.g., A-203)"
          value={formData.flatNo}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="amount"
          placeholder="Enter Amount"
          value={formData.amount}
          onChange={handleChange}
          required
        />

        {/* Maintenance Type */}
        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
          required
        >
          <option value="">Select Maintenance Type</option>
          <option value="Security Services">Security Services</option>
          <option value="Cleaning / Housekeeping">
            Cleaning / Housekeeping
          </option>
          <option value="Plumbing & Water Supply">
            Plumbing & Water Supply
          </option>
          <option value="Lift / Elevator Maintenance">
            Lift / Elevator Maintenance
          </option>
          <option value="Swimming Pool Maintenance">
            Swimming Pool Maintenance
          </option>
          <option value="Gym / Clubhouse Maintenance">
            Gym / Clubhouse Maintenance
          </option>
        </select>

        {/* Payment Method */}
        <select
          name="method"
          value={formData.method}
          onChange={handleChange}
          required
        >
          <option value="">Select Payment Method</option>
          <option value="UPI">UPI</option>
          <option value="Credit Card">Credit Card</option>
          <option value="Debit Card">Debit Card</option>
          <option value="Net Banking">Net Banking</option>
          <option value="Cash">Cash</option>
        </select>

        <button type="submit" className="payment-btn">
          Pay Now
        </button>
      </form>
    </div>
  );
}

export default Payment;