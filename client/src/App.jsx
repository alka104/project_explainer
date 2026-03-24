import { useState } from "react";
import axios from "axios";

function App() {
  const [repoUrl, setRepoUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    try {
      setLoading(true);

      const res = await axios.post("http://localhost:5000/api/analyze", {
        repoUrl
      });

      setResult(res.data);
    } catch (error) {
      console.error(error);
      alert("Error analyzing repo");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>🚀 Smart Project Explainer</h1>

      <input
        type="text"
        placeholder="Enter GitHub Repo URL"
        value={repoUrl}
        onChange={(e) => setRepoUrl(e.target.value)}
        style={{
          width: "400px",
          padding: "10px",
          marginRight: "10px"
        }}
      />

      <button onClick={handleAnalyze}>
        {loading ? "Analyzing..." : "Analyze"}
      </button>

      {result && (
        <div style={{ marginTop: "30px" }}>
          <h2>📌 {result.name}</h2>

          <p><strong>Description:</strong> {result.description}</p>

          <p><strong>Tech Stack:</strong> {result.techStack.join(", ")}</p>

          <h3>🧠 AI Explanation</h3>
          <pre style={{ whiteSpace: "pre-wrap" }}>
            {result.aiSummary}
          </pre>
        </div>
      )}
    </div>
  );
}

export default App;