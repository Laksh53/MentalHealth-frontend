import { useState } from "react";
import "./App.css";

export default function App() {
  const [sleep, setSleep] = useState("");
  const [stress, setStress] = useState("");
  const [work, setWork] = useState("");
  const [energy, setEnergy] = useState(null);
  const [error, setError] = useState("");

  const calculateEnergy = () => {
    if (sleep === "" || stress === "" || work === "") {
      setError("⚠ Please fill all inputs");
      setEnergy(null);
      return;
    }

    if (
      sleep < 0 || sleep > 10 ||
      stress < 0 || stress > 10 ||
      work < 0 || work > 24
    ) {
      setError("⚠ Values must be within allowed range");
      setEnergy(null);
      return;
    }

    setError("");

    let base = sleep * 10;
    let stressLoss = stress * 5;
    let workLoss = work * 2;

    let total = base - stressLoss - workLoss;

    if (total < 0 || total > 100) {
      setError("⚠ 0%");
      setEnergy(null);
      return;
    }

    setEnergy(total);
  };

  return (
    <div className="container">
      <h1>Mental Energy Calculator</h1>

      <input
        type="number"
        placeholder="Sleep Quality (0-10)"
        value={sleep}
        onChange={(e) => setSleep(e.target.value === "" ? "" : +e.target.value)}
      />

      <input
        type="number"
        placeholder="Stress Level (0-10)"
        value={stress}
        onChange={(e) => setStress(e.target.value === "" ? "" : +e.target.value)}
      />

      <input
        type="number"
        placeholder="Work Hours (0-24)"
        value={work}
        onChange={(e) => setWork(e.target.value === "" ? "" : +e.target.value)}
      />

      <button onClick={calculateEnergy}>Calculate</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {energy !== null && (
        <h2>
          Mental Energy: {energy}% <br />
          {energy >= 70
            ? "🔥 High Energy"
            : energy >= 40
            ? "🙂 Medium Energy"
            : "⚠ Low Energy"}
        </h2>
      )}
    </div>
  );
}