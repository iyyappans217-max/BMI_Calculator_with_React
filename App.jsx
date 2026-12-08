import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  useLocation
} from "react-router-dom";

import "./App.css";

// Home Page
function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="card">

        <h1>⚖️ BMI Calculator</h1>

        <p>
          Calculate your Body Mass Index
          and understand your health category.
        </p>

        <button onClick={() => navigate("/bmi")}>
          Get Started
        </button>

      </div>
    </div>
  );
}

// BMI Calculator Page
function BMICalculator() {

  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const calculateBMI = (e) => {
    e.preventDefault();

    const h = Number(height);
    const w = Number(weight);

    if (!height || !weight || h <= 0 || w <= 0) {
      setError("Please enter valid height and weight!");
      return;
    }

    const heightInMeter = h / 100;
    const bmi = w / (heightInMeter * heightInMeter);

    let category = "";

    if (bmi < 18.5) {
      category = "Underweight";
    } else if (bmi < 25) {
      category = "Normal Weight";
    } else if (bmi < 30) {
      category = "Overweight";
    } else {
      category = "Obese";
    }

    navigate("/result", {
      state: {
        bmi: bmi.toFixed(2),
        category: category
      }
    });
  };

  return (
    <div className="container">
      <div className="card">

        <h1>🧮 BMI Calculator</h1>

        <form onSubmit={calculateBMI}>

          <label>Height (cm)</label>

          <input
            type="number"
            placeholder="Enter your height"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />

          <label>Weight (kg)</label>

          <input
            type="number"
            placeholder="Enter your weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <button type="submit">
            Calculate BMI
          </button>

        </form>

      </div>
    </div>
  );
}

// Result Page
function Result() {

  const location = useLocation();
  const navigate = useNavigate();

  const result = location.state;

  if (!result) {
    return (
      <div className="container">
        <div className="card">
          <h2>No BMI Result Found</h2>
          <button onClick={() => navigate("/bmi")}>
            Go to Calculator
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">

        <h1>📊 Your BMI Result</h1>

        <h2 className="bmi-value">
          {result.bmi}
        </h2>

        <h3 className="category">
          {result.category}
        </h3>

        <p>
          Your Body Mass Index has been
          calculated successfully.
        </p>

        <button onClick={() => navigate("/bmi")}>
          Calculate Again
        </button>

        <button
          className="home-btn"
          onClick={() => navigate("/")}
        >
          Home
        </button>

      </div>
    </div>
  );
}

// Main Application
function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/bmi" element={<BMICalculator />} />

        <Route path="/result" element={<Result />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
