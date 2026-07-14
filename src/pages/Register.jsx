import React, { useState } from "react";
import "../pages/Register.css";

const Register = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  console.log(email);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (fullName && email && password && confirmPass) {
      if (password === confirmPass) {
        alert("Register Successfully");
      } else {
        alert("Error: Password and Confirm Password must be the same!");
      }
    } else {
      alert("All fields are mandatory!");
    }
  };

  return (
    <div className="register-box">
      <form onSubmit={handleSubmit}>
        <p className="heading">Register Page</p>

        <div className="register-container">
          <p className="fieldName">Full Name</p>
          <input
            type="text"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            placeholder="Enter Full Name"
          />
          <p className={fullName ? "data" : "noData"}>
            {fullName ? "" : "Full Name is required"}
          </p>
        </div>

        <div className="register-container">
          <p className="fieldName">Email</p>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter Email"
          />
          <p className={email ? "data" : "noData"}>
            {email ? "" : "Email is required"}
          </p>
        </div>

        <div className="register-container">
          <p className="fieldName">Password</p>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter Password"
          />
          <p className={password ? "data" : "noData"}>
            {password ? "" : "Password is required"}
          </p>
        </div>

        <div className="register-container">
          <p className="fieldName">Confirm Password</p>
          <input
            type="password"
            value={confirmPass}
            onChange={(event) => setConfirmPass(event.target.value)}
            placeholder="Confirm Password"
          />
          <p className={confirmPass ? "data" : "noData"}>
            {confirmPass ? "" : "Confirm Password is required"}
          </p>
        </div>

        <div>
          <button type="submit">Register</button>
        </div>
      </form>
    </div>
  );
};

export default Register;