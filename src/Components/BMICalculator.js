import { useState } from "react";

function BMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");
  const [color, setColor] = useState("white");

  function calculateBMI() {
    if (!height || !weight) return;

    const heightInMeters = height / 100;
    const result = weight / (heightInMeters * heightInMeters);
    const rounded = result.toFixed(2);

    let category = "";
    let statusColor = "white";

    if (result < 18.5) {
      category = "Poor (Underweight)";
      statusColor = "red";
    } else if (result < 25) {
      category = "Healthy";
      statusColor = "limegreen";
    } else if (result < 30) {
      category = "Overweight";
      statusColor = "orange";
    } else {
      category = "High (Obese)";
      statusColor = "red";
    }

    setBmi(rounded);
    setStatus(category);
    setColor(statusColor);
  }

  return (
    <section id="bmi" style={{ padding: "60px 20px", textAlign: "center" }}>
      <h2 style={{ fontSize: "40px", marginBottom: "20px" }}>
        BMI <span style={{ color: "#caac00" }}>Calculator</span>
      </h2>

      <div style={{ maxWidth: "400px", margin: "0 auto" }}>
        <input
          type="number"
          placeholder="Height (cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          style={inputStyle}
        />

        <input
          type="number"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          style={inputStyle}
        />

        <button onClick={calculateBMI} style={buttonStyle}>
          Calculate
        </button>

        {bmi && (
          <div style={{ marginTop: "24px", fontSize: "18px" }}>
            <p>
              Your BMI is <strong>{bmi}</strong>
            </p>
            <p>
              <p>
                Status: <strong style={{ color }}>{status}</strong>
              </p>
            </p>
            <div
              style={{
                marginTop: "20px",
                textAlign: "left",
                background: "#1b1b1b",
                padding: "16px",
                borderRadius: "8px",
              }}
            >
              <p>
                <strong>BMI Guide:</strong>
              </p>
              <p>• Below 18.5 → Poor</p>
              <p>• 18.5 – 24.9 → Healthy</p>
              <p>• 25 – 29.9 → Overweight</p>
              <p>• 30 and above → High</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "16px",
  borderRadius: "6px",
  border: "none",
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  backgroundColor: "#caac00",
  color: "white",
  fontSize: "16px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

export default BMICalculator;
