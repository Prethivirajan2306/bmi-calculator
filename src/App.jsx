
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
