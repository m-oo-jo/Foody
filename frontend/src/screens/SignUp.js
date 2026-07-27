import React, { useState } from "react";
import { Link,useNavigate } from "react-router-dom";

export default function SignUp() {    //Store all input field values in a single state object

   const navigate = useNavigate();

  const [credentials, setcredentials] = useState({
    name: "",
    email: "",
    password: "",
    geolocation: "",
  });

  const handleSubmit = async (e) => { // Runs when the form is submitted
    //use fetch api
    e.preventDefault();  // Stop the browser from refreshing after form submission

    // Send signup data to the backend API
    try {
      const response = await fetch("http://localhost:5000/api/createuser", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: credentials.name,
          email: credentials.email,
          password: credentials.password,
          location: credentials.geolocation,
        }),
      });

      const json = await response.json(); // Convert backend response into JavaScript object
      console.log(json);  // Print response in browser console

      if (!json.success) {   // If signup failed, show an alert
        alert("Enter valied credentials");
      }
      else{
        alert("Account created successfully!"); // or use a message state instead of alert
        setcredentials({ name: "", email: "", password: "", geolocation: "" }); // clear fields
        navigate("/Login");
    }
      
    } catch (error) {
      console.error("Signup failed:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  // Update the corresponding input field whenever the user types
  const onChange = (event) => {
    setcredentials({ ...credentials, [event.target.name]: event.target.value });// Copy previous values,Update only the field that changed
  };

  return (
    <>
      <div className="d-flex justify-content-center align-items-center login-bg"
        style={{ minHeight: "100vh" }}>
          <div className="glass-box">
          <h3
            className="text-center mb-4"
            style={{ fontFamily: "'Baloo 2', sans-serif", fontWeight: "bold" }}
          >
            SignUp
          </h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="Name" className="form-label">
              Name
            </label>
            <input
              type="text"
              className="form-control"
              id="name"
              name="name"
              value={credentials.name}
              onChange={onChange}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">
              Email address
            </label>
            <input
              type="email"
              className="form-control"
              id="exampleInputEmail1"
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
              id="exampleInputPassword1"
              name="password"
              value={credentials.password}
              onChange={onChange}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="Address" className="form-label">
              Address
            </label>
            <input
              type="text"
              className="form-control"
              id="address"
              name="geolocation"
              value={credentials.geolocation}
              onChange={onChange}
            />
          </div>

          <button
            type="submit"
            className="m-3 btn"
            style={{
              backgroundColor: "black",
              color: "white",
              border: "2px solid",
            }}
          >
            Submit
          </button>
          <Link
            to="/Login"
            className="m-3 btn"
            style={{ backgroundColor: "black", color: "white" }}
          >
            Already a user
          </Link>
        </form>
      </div>
      </div>
    </>
  );
}
