import { useState } from "react";

function App() {
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function generateResearch() {
    console.log("Button clicked");

    if (!topic.trim()) {
      setErrorMessage("Please enter a topic first.");
      return;
    }

    setLoading(true);
    setResult(null);
    setErrorMessage("");

    try {
      const response = await fetch("http://localhost:8000/research", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ topic }),
      });

      console.log("Response status:", response.status);

      if (!response.ok) {
        throw new Error(`Backend returned status ${response.status}`);
      }

      const data = await response.json();
      console.log("Data from backend:", data);

      setResult(data);
    } catch (error) {
      console.error("Frontend error:", error);
      setErrorMessage(
        "Something went wrong. Make sure FastAPI is running on http://localhost:8000."
      );
    }

    setLoading(false);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "2rem",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f3f4f6",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        <h1 style={{ marginBottom: "0.5rem" }}>AI Research Assistant</h1>

        <p style={{ color: "#555", marginBottom: "1.5rem" }}>
          Enter a topic and let the agent pipeline generate a research plan,
          draft, critique, web search strategy, and citation review.
        </p>

        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "1rem",
          }}
        >
          <input
            type="text"
            placeholder="Enter a research topic..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            style={{
              flex: 1,
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "1rem",
            }}
          />

          <button
            onClick={generateResearch}
            disabled={loading}
            style={{
              padding: "12px 20px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: loading ? "#999" : "#2563eb",
              color: "white",
              fontSize: "1rem",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Generating..." : "Generate"}
          </button>
        </div>

        {loading && (
          <p style={{ color: "#555" }}>
            Generating research... this may take a minute.
          </p>
        )}

        {errorMessage && (
          <p
            style={{
              color: "#b91c1c",
              backgroundColor: "#fee2e2",
              padding: "12px",
              borderRadius: "8px",
              marginTop: "1rem",
            }}
          >
            {errorMessage}
          </p>
        )}

        {result && (
          <div style={{ marginTop: "2rem" }}>
            <h2 style={{ marginBottom: "1rem" }}>
              Results for: {result.topic}
            </h2>

            {result.agents &&
              Object.entries(result.agents).map(([agentName, agent]) => (
                <div
                  key={agentName}
                  style={{
                    border: "1px solid #ddd",
                    padding: "1.25rem",
                    marginBottom: "1.25rem",
                    borderRadius: "12px",
                    backgroundColor: "#ffffff",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                  }}
                >
                  <h3
                    style={{
                      marginTop: 0,
                      marginBottom: "0.25rem",
                      textTransform: "capitalize",
                    }}
                  >
                    {agentName.replaceAll("_", " ")}
                  </h3>

                  <p style={{ color: "#555", marginTop: 0 }}>
                    <strong>Role:</strong> {agent.role}
                  </p>

                  <div
                    style={{
                      whiteSpace: "pre-wrap",
                      lineHeight: "1.6",
                      backgroundColor: "#f9fafb",
                      padding: "1rem",
                      borderRadius: "8px",
                      border: "1px solid #eee",
                    }}
                  >
                    {agent.output}
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;