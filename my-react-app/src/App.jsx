import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [marks1, setMarks1] = useState("");
  const [marks2, setMarks2] = useState("");
  const [marks3, setMarks3] = useState("");

  const [result, setResult] = useState(null);

  const calculateGrade = () => {
    const m1 = Number(marks1);
    const m2 = Number(marks2);
    const m3 = Number(marks3);

    const total = m1 + m2 + m3;
    const percentage = total / 3;

    let grade = "";

    if (percentage >= 90) {
      grade = "A+";
    } else if (percentage >= 80) {
      grade = "A";
    } else if (percentage >= 70) {
      grade = "B";
    } else if (percentage >= 60) {
      grade = "C";
    } else if (percentage >= 40) {
      grade = "D";
    } else {
      grade = "Fail";
    }

    setResult({
      total,
      percentage,
      grade,
    });
  };

  return (
    <div className="container">
      <h1>Student Grade Calculator</h1>

      <input
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Subject 1 Marks"
        value={marks1}
        onChange={(e) => setMarks1(e.target.value)}
      />

      <input
        type="number"
        placeholder="Subject 2 Marks"
        value={marks2}
        onChange={(e) => setMarks2(e.target.value)}
      />

      <input
        type="number"
        placeholder="Subject 3 Marks"
        value={marks3}
        onChange={(e) => setMarks3(e.target.value)}
      />

      <button onClick={calculateGrade}>
        Calculate Grade
      </button>

      {result && (
        <div className="result">
          <h2>Result</h2>
          <p><strong>Name:</strong> {name}</p>
          <p><strong>Total:</strong> {result.total}</p>
          <p><strong>Percentage:</strong> {result.percentage.toFixed(2)}%</p>
          <p><strong>Grade:</strong> {result.grade}</p>
        </div>
      )}
    </div>
  );
}

export default App;