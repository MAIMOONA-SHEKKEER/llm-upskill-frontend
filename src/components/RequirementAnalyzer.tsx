// src/components/RequirementAnalyzer.tsx

import { useState } from "react";
import { analyzeRequirement } from "../api/requirementApi";
import type { RequirementAnalysis } from "../types/RequirementAnalysis";

export default function RequirementAnalyzer() {
  const [requirement, setRequirement] = useState("");
  const [result, setResult] = useState<RequirementAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleAnalyze() {
    if (!requirement.trim()) {
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const response = await analyzeRequirement(requirement);

      setResult(response);
    } catch (error) {
      console.error(error);
      setError("Something went wrong while analyzing the requirement.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container">
      <h1>AI Requirement Analyzer</h1>

      <p className="subtitle">
        Describe a React requirement and let the LLM analyze its architecture.
      </p>

      <textarea
        rows={8}
        value={requirement}
        onChange={(event) => setRequirement(event.target.value)}
        placeholder="Example: Build a product listing page with search, filters, pagination and data loaded from an API."
      />

      <button onClick={handleAnalyze} disabled={loading || !requirement.trim()}>
        {loading ? "Analyzing..." : "Analyze with AI"}
      </button>

      {error && <p className="error">{error}</p>}

      {result && (
        <section className="result">
          <h2>Analysis</h2>

          <p>
            <strong>Component:</strong> {result.componentName}
          </p>

          <p>
            <strong>Complexity:</strong> {result.complexity}
          </p>

          <p>
            <strong>Needs API:</strong> {result.needsApi ? "Yes" : "No"}
          </p>

          <p>
            <strong>Needs state:</strong> {result.needsState ? "Yes" : "No"}
          </p>

          <p>
            <strong>Reason:</strong> {result.explanation}
          </p>
        </section>
      )}
    </main>
  );
}
