import React, { useState } from "react";

export default function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState("");

  const uploadResume = async () => {
    const formData = new FormData();
    formData.append("resume", file);

    const res = await fetch("http://localhost:5000/analyze", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setResult(data.analysis);
  };

return (
  <div style={{ padding: 40, fontFamily: "Arial" }}>
    <h1>🧠 AI Resume Analyzer</h1>

    <input type="file" onChange={(e) => setFile(e.target.files[0])} />

    <br /><br />

    <button onClick={uploadResume}>Analyze Resume</button>

    <h2>📊 Analysis Result:</h2>
    <div style={{
      whiteSpace: "pre-wrap",
      background: "#f5f5f5",
      padding: 20,
      borderRadius: 10
    }}>
      {result || "Upload a resume to see analysis"}
    </div>
  </div>
);
}
