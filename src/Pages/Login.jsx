
import React, { useState } from "react";
import "./Login.css";

function Login() {
  const [role, setRole] = useState("partner");
  const [mode, setMode] = useState("login");

  const partnerQuestions = [
    { label: "Business Name", type: "text" },
    {
      label: "Business Type",
      type: "select",
      options: ["Restaurant", "Hotel", "Bakery", "Catering Service", "Event Organizer", "Other"]
    },
    { label: "Contact Person", type: "text" },
    { label: "Contact Number", type: "tel" },
    { label: "Business Address", type: "text" },
    {
      label: "Food Category",
      type: "select",
      options: ["Breakfast", "Lunch", "Dinner", "Snacks", "Bakery Items"]
    },
    {
      label: "Food Type",
      type: "select",
      options: ["Vegetarian", "Non-Vegetarian", "Both"]
    },
    {
      label: "How frequently do you have surplus food?",
      type: "select",
      options: ["Daily", "Weekly", "Occasionally"]
    },
    { label: "Average Surplus Quantity (Meals)", type: "number" },
    { label: "FSSAI Registration Number", type: "text" }
  ];

  const ngoQuestions = [
    { label: "Organization Name", type: "text" },
    {
      label: "Organization Type",
      type: "select",
      options: ["Registered NGO", "Charity", "Orphanage", "Old Age Home", "Community Kitchen", "Shelter Home"]
    },
    { label: "Contact Person", type: "text" },
    { label: "Contact Number", type: "tel" },
    { label: "Organization Address", type: "text" },
    {
      label: "Whom Do You Serve?",
      type: "select",
      options: ["Children", "Senior Citizens", "Homeless People", "Low-Income Families", "General Community"]
    },
    { label: "Number of People Served Daily", type: "number" },
    { label: "Food Receiving Capacity (Meals)", type: "number" },
    {
      label: "Do You Have Transportation?",
      type: "select",
      options: ["Yes", "No"]
    },
    { label: "NGO Registration Number", type: "text" }
  ];

  const questions =
    role === "partner" ? partnerQuestions : ngoQuestions;

  const handleSubmit = (e) => {
    e.preventDefault();

    // Backend API connection will come here
    console.log("Role:", role);
    console.log("Mode:", mode);
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <h1>Welcome to ShareAPlate</h1>
        <p>Share More, Waste Less</p>

        <h3>Select Your Account Type</h3>

        <div className="role-selection">

          <button
            type="button"
            className={role === "partner" ? "role active" : "role"}
            onClick={() => setRole("partner")}
          >
            🍱 Food Partner
          </button>

          <button
            type="button"
            className={role === "ngo" ? "role active" : "role"}
            onClick={() => setRole("ngo")}
          >
            💚 NGO
          </button>

        </div>

        <div className="mode-selection">
          <button
            type="button"
            className={mode === "login" ? "selected" : ""}
            onClick={() => setMode("login")}
          >
            Login
          </button>

          <button
            type="button"
            className={mode === "register" ? "selected" : ""}
            onClick={() => setMode("register")}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit}>

          {mode === "register" && (
            <>
              <h3>
                {role === "partner"
                  ? "Food Partner Details"
                  : "NGO Details"}
              </h3>

              {questions.map((question, index) => (
                <div className="form-group" key={index}>
                  <label>{question.label}</label>

                  {question.options ? (
                    <select required defaultValue="">
                      <option value="" disabled>
                        Select an option
                      </option>

                      {question.options.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={question.type}
                      placeholder={`Enter ${question.label}`}
                      required
                    />
                  )}
                </div>
              ))}
            </>
          )}

          <h3>Account Credentials</h3>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              required
            />
          </div>

          {mode === "login" && (
            <div className="forgot-password">
              <a href="/forgot-password">Forgot Password?</a>
            </div>
          )}

          <button className="submit-btn" type="submit">
            {mode === "login" ? "Login" : "Create Account"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;
