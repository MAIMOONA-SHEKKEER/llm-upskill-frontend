import type { RequirementAnalysis } from "../types/RequirementAnalysis";

const API_URL = "http://localhost:8080/api";

export async function analyzeRequirement(
  requirement: string,
): Promise<RequirementAnalysis> {
  const response = await fetch(`${API_URL}/requirements/analyze`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      requirement,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to analyze requirement");
  }

  return response.json();
}
