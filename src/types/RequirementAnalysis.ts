export type RequirementAnalysis = {
  componentName: string;
  complexity: "LOW" | "MEDIUM" | "HIGH";
  needsApi: boolean;
  needsState: boolean;
  explanation: string;
};
