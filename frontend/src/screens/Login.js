import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  let navigate = useNavigate();

  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    // Runs when the form is submitted
    //use fetch api
    e.preventDefault(); // Stop the browser from refreshing after form submission

    // Send login data to the backend API
    try {
      const response = await fetch("http://localhost:5000/api/loginuser", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: credentials.email,
          password: credentials.password,
        }),
      });

      const json = await response.json(); // Convert backend response into JavaScript object
      console.log(json); // Print response in browser console

      if (!json.success) {
        // If login failed, show an alert
        alert("Enter valied credentials");
      } else {
        localStorage.setItem("userEmail",credentials.email)
        localStorage.setItem("authToken",json.authToken)
        console.log(localStorage.getItem("authToken"))
        navigate("/");
      }
    } catch (error) {
      console.error("login failed:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  // Update the corresponding input field whenever the user types
  const onChange = (event) => {
    setCredentials({ ...credentials, [event.target.name]: event.target.value }); // Copy previous values,Update only the field that changed
  };

  return (
    <>
      <div
        className=" d-flex justify-content-center align-items-center login-bg"
        style={{ minHeight: "100vh" }}
      >
        <div className="glass-box">
          <h3
            className="text-center mb-4"
            style={{ fontFamily: "'Baloo 2', sans-serif", fontWeight: "bold" }}
          >
            Login
          </h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="exampleInputEmail1" className="form-label">
                Email address
              </label>
              <input
                type="email"
                className="form-control"
                id="Email"
                aria-describedby="emailHelp"
                name="email"
                value={credentials.email}
                onChange={onChange}
              />
              <div id="emailHelp" className="form-text">
                We'll never share your email with anyone else.
              </div>
            </div>

            <div className="mb-3">
              <label htmlFor="exampleInputPassword1" className="form-label">
                Password
              </label>
              <input
                type="password"
                className="form-control"
                id="password"
                name="password"
                value={credentials.password}
                onChange={onChange}
              />
            </div>

            <button type="submit" className="btn btn-dark m-3">
              Login
            </button>

            <Link to="/SignUp" className="btn btn-dark m-3">
              New User
            </Link>
          </form>
        </div>
      </div>
    </>
  );
}
