# Ex06 BMI Calculator
## Date: 07-12-2026

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM
## App.jsx
```jsx

import React, { useState } from "react";
import {
  Routes,
  Route,
  Link,
  useNavigate,
  useSearchParams
} from "react-router-dom";

function Home() {
  return (
    <div className="container">
      <h1>BMI Calculator</h1>
      <p>Check your Body Mass Index easily.</p>
      <Link to="/bmi">
        <button>Start Calculator</button>
      </Link>
    </div>
  );
}

function BMIForm() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const calculateBMI = (e) => {
    e.preventDefault();

    const h = Number(height);
    const w = Number(weight);

    if (!height || !weight || h <= 0 || w <= 0 ||
        !Number.isFinite(h) || !Number.isFinite(w)) {
      setError("Please enter valid height and weight.");
      return;
    }

    if (h > 300 || w > 500) {
      setError("Please enter realistic height and weight.");
      return;
    }

    navigate(`/result?height=${h}&weight=${w}`);
  };

  return (
    <div className="container">
      <h1>BMI Calculator</h1>

      <form onSubmit={calculateBMI}>
        <label>Height (cm)</label>
        <input
          type="number"
          placeholder="Enter height in cm"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />

        <label>Weight (kg)</label>
        <input
          type="number"
          placeholder="Enter weight in kg"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">Calculate BMI</button>
      </form>

      <Link to="/">Back to Home</Link>
    </div>
  );
}

function Result() {
  const [searchParams] = useSearchParams();

  const height = Number(searchParams.get("height"));
  const weight = Number(searchParams.get("weight"));

  if (
    !searchParams.has("height") ||
    !searchParams.has("weight") ||
    !Number.isFinite(height) ||
    !Number.isFinite(weight) ||
    height <= 0 ||
    weight <= 0
  ) {
    return (
      <div className="container">
        <h1>Invalid Input</h1>
        <Link to="/bmi">
          <button>Go to Calculator</button>
        </Link>
      </div>
    );
  }

  const heightInMeter = height / 100;
  const bmi = weight / (heightInMeter * heightInMeter);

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

  return (
    <div className="container">
      <h1>BMI Result</h1>

      <h2>Your BMI: {bmi.toFixed(2)}</h2>

      <h3>Category: {category}</h3>

      <Link to="/bmi">
        <button>Calculate Again</button>
      </Link>

      <br /><br />

      <Link to="/">Home</Link>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/bmi" element={<BMIForm />} />
      <Route path="/result" element={<Result />} />
    </Routes>
  );
}

export default App;
```
## App.css
```css

.container {
  width: 400px;
  margin: 80px auto;
  padding: 30px;
  text-align: center;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
  font-family: Arial, sans-serif;
}

h1 {
  color: #2563eb;
}

label {
  display: block;
  text-align: left;
  margin-top: 15px;
  font-weight: bold;
}

input {
  width: 95%;
  padding: 12px;
  margin-top: 8px;
  border: 1px solid #ccc;
  border-radius: 5px;
  box-sizing: border-box;
}

button {
  margin: 20px 0;
  padding: 12px 20px;
  background: #2563eb;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

button:hover {
  background: #1e40af;
}

a {
  color: #2563eb;
  text-decoration: none;
}

.error {
  color: red;
}

@media (max-width: 500px) {
  .container {
    width: 85%;
    margin: 40px auto;
    padding: 20px;
  }
}
```
## indx.css
```css

body {
  margin: 0;
  padding: 0;
  background-color: #eaf1ff;
  font-family: Arial, sans-serif;
}
```


## OUTPUT

![alt text](<images/Screenshot (254).png>)

![alt text](<images/Screenshot (255).png>)

![alt text](<images/Screenshot (256).png>)



## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.