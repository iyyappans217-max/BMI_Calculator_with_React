🙋 Name: IYYAPPAN S<br>
🆔 **Register Number:** 212225230108 <br>
📅 **Date:** 02-12-2026 <br>

---

## 🎯 AIM

To develop a responsive and interactive **Body Mass Index (BMI) Calculator** using React that allows users to enter their height and weight, calculates their BMI, and displays the corresponding health category such as Underweight, Normal Weight, Overweight, or Obese.

## 🛠️ TECHNOLOGIES USED

- ⚛️ React.js
- 🟨 JavaScript (ES6)
- 🎨 CSS3
- 🔀 React Router DOM
- ⚡ Vite
- 💻 Visual Studio Code

## 📋 DESIGN STEPS / ALGORITHM

**Step 1 – Initialize React Project:**
- Create a new React application using Vite.
- Install the required dependencies.
- Install React Router DOM using `npm install react-router-dom`.

**Step 2 – Set Up Routing:**
- Create three routes using React Router:
  - `/` – Home Page
  - `/bmi` – BMI Calculator Page
  - `/result` – BMI Result Page

**Step 3 – Design BMI Form:**
- Create input fields for Height (cm) and Weight (kg).
- Add a Calculate BMI button.
- Use React state to store the entered values.

**Step 4 – Input Validation:**
- Check whether height and weight are valid numbers.
- Display an error message if the inputs are empty or invalid.
- Prevent calculation using zero or negative values.

**Step 5 – BMI Calculation:**
- Convert height from centimeters into meters.
- Calculate BMI using the formula:

  **BMI = Weight (kg) / Height (m)²**

**Step 6 – Display Result:**
- Display the calculated BMI value.
- Identify the health category based on the BMI range:
  - Underweight: BMI < 18.5
  - Normal Weight: BMI 18.5 – 24.9
  - Overweight: BMI 25 – 29.9
  - Obese: BMI ≥ 30

**Step 7 – Navigation:**
- Navigate to the result page after calculation.
- Provide a button to return to the calculator.

**Step 8 – Styling and Execution:**
- Apply CSS styling to create a responsive user interface.
- Save the files and execute the application.

---

## 💻 PROGRAM

### 1️⃣ Install Dependencies

Create the React project:

```bash
npm create vite@latest bmi-calculator -- --template react
```

Navigate to the project directory:

```bash
cd bmi-calculator
```

Install dependencies:

```bash
npm install
```

Install React Router DOM:

```bash
npm install react-router-dom
```

### 2️⃣ App.jsx

Replace the existing code in `src/App.jsx`:

```jsx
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
```

### 3️⃣ App.css

Replace the existing code in `src/App.css`:

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: linear-gradient(135deg, #667eea, #764ba2);
  min-height: 100vh;
}

.container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
}

.card {
  background: white;
  padding: 40px;
  width: 100%;
  max-width: 400px;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}

h1 {
  color: #333;
  margin-bottom: 20px;
}

p {
  color: #666;
  margin: 15px 0;
  line-height: 1.5;
}

label {
  display: block;
  text-align: left;
  margin-top: 20px;
  margin-bottom: 8px;
  font-weight: bold;
  color: #444;
}

input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 16px;
  outline: none;
}

input:focus {
  border-color: #667eea;
}

button {
  width: 100%;
  padding: 13px;
  margin-top: 20px;
  border: none;
  border-radius: 8px;
  background: #667eea;
  color: white;
  font-size: 16px;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  background: #764ba2;
}

.error {
  color: red;
  font-size: 14px;
}

.bmi-value {
  font-size: 55px;
  color: #667eea;
  margin: 20px 0;
}

.category {
  color: #764ba2;
  font-size: 25px;
}

.home-btn {
  background: #444;
}

@media (max-width: 480px) {
  .card {
    padding: 25px;
  }

  h1 {
    font-size: 24px;
  }
}
```

### 4️⃣ index.css

Replace the existing code in `src/index.css`:

```css
body {
  margin: 0;
  min-width: 320px;
}
```

### 5️⃣ main.jsx

Make sure `src/main.jsx` contains:

```jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

---

## ▶️ EXECUTION

**Step 1:** Open the project folder in Visual Studio Code.

**Step 2:** Open the terminal and install dependencies.

```bash
npm install
npm install react-router-dom
```

**Step 3:** Run the application.

```bash
npm run dev
```

**Step 4:** Open the localhost URL displayed in the terminal.

**Step 5:** Click Get Started and enter your height and weight.

**Step 6:** Click Calculate BMI to view the calculated BMI value and health category.

---

## 📸 OUTPUT

The BMI Calculator application displays three main pages:

### 🏠 1. Home Page

- Displays the BMI Calculator title.
- Provides a Get Started button.
- Navigates to the calculator page.

### 🧮 2. BMI Calculator Page

- Accepts height in centimeters.
- Accepts weight in kilograms.
- Calculates BMI when the user clicks the Calculate BMI button.
- Displays validation messages for invalid inputs.

### 📊 3. Result Page

- Displays the calculated BMI value.
- Shows the corresponding health category.
- Provides Calculate Again and Home buttons.

### Sample Calculation

| Input | Value |
|---|---:|
| Height | 170 cm |
| Weight | 65 kg |
| BMI | 22.49 |
| Category | Normal Weight |

** Output Application Screenshot:**
<img width="1672" height="941" alt="image" src="https://github.com/user-attachments/assets/9d100707-387a-4f78-9806-609cddc1121c" />
<img width="1671" height="941" alt="image" src="https://github.com/user-attachments/assets/bef624af-41b9-4177-a717-80b298eba7a9" />
<img width="1671" height="941" alt="image" src="https://github.com/user-attachments/assets/fcc94eef-e4cd-49a6-a77d-a678c0f1d373" />

---

## ✅ RESULT

Thus, the **BMI Calculator application using React** was successfully developed and executed. The application accepts user inputs for height and weight, calculates the Body Mass Index, and displays the corresponding health category with navigation between pages.

---

<p align="center">
  <b>⚖️ Experiment 06 – BMI Calculator Using React</b>
  <br>
  <i>Developed using React.js, JavaScript, React Router DOM and CSS3</i>
  <br><br>
  ⭐ Happy Coding! ⭐
</p>
