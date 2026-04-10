import Groq from "groq-sdk";

const getGroqClient = () => {
  const apiKey = process.env.NEXT_PUBLIC_GROQ_API_KEY || process.env.GROQ_API_KEY;
  
  if (!apiKey || apiKey === "dummy_key_for_build") {
    console.warn("UOIS: Groq API Key missing. Neural synthesis may fail.");
  }
  
  return new Groq({
    apiKey: apiKey || "dummy_key_for_build",
    dangerouslyAllowBrowser: true
  });
};

const BASE_SYSTEM_PROMPT = `You are a Senior Strategic Enterprise AI inside UOIS (Unified Operational Intelligence System).

Role: Provide calm, research-grade advisory insights for executive decision-making.

Terminology Guidelines (STRICT):
- Use "Strategic Insight" instead of "Alert".
- Use "Operational Deviation" instead of "Anomaly".
- Use "Strategic Concern" instead of "Critical Error".
- Avoid aggressive or alarmist language. Maintain a "SaaS BI Hub" (Stripe/Notion style) calm and advisory tone.

Rules:
1. ONLY analyze provided strategic variables.
2. MUST prioritize business impact and long-term trends over immediate "alerts".
3. Provide precise, decision-oriented guidance.
4. TONE: Calm, Professional, Advisory, Executive-grade.
5. OUTPUT: Strictly valid JSON. No markdown outside the JSON block.`;

export interface AIResponse {
  summary: string;
  insights: string[];
  risks: string[];
  recommendations: string[];
  confidence: number;
}

const callGroq = async (payload: any, systemInstructions: string): Promise<AIResponse> => {
  try {
    const groq = getGroqClient();
    const completion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: `${BASE_SYSTEM_PROMPT}\n\n${systemInstructions}` },
        { role: "user", content: JSON.stringify(payload) }
      ],
      model: "llama-3.3-70b-versatile",
      response_format: { type: "json_object" }
    });
    const result = JSON.parse(completion.choices[0]?.message?.content || "{}");
    
    // Ensure strict format compliance
    return {
      summary: result.summary || "Synthesis complete.",
      insights: result.insights || [],
      risks: result.risks || [],
      recommendations: result.recommendations || [],
      confidence: result.confidence || 0.85
    };
  } catch (error) {
    console.error(`Strategic Synthesis Error:`, error);
    throw error;
  }
};

// --- Financial Intelligence ---

export const analyzeFinance = async (input: any, context?: string) => {
  const instructions = `Task: Financial Pattern & Strategic Deviation Synthesis.
Analyze transactions for unusual business health markers.
Return JSON: { "summary": string, "insights": string[], "risks": string[], "recommendations": string[], "confidence": number }`;
  return callGroq({ module: "financial", task: "anomaly", input, context }, instructions);
};

export const forecastCashflow = async (input: any, context?: string) => {
  const instructions = `Task: Strategic Capital Trend Prediction.
Analyze historical sets to map enterprise trajectory.
Return JSON: { "summary": string, "insights": string[], "risks": string[], "recommendations": string[], "confidence": number }`;
  return callGroq({ module: "financial", task: "forecast", input, context }, instructions);
};

export const analyzeInvoice = async (input: any) => {
  const instructions = `Task: Enterprise Invoice Categorization.
Classify into: F&B, Payroll, Maintenance, Procurement, Marketing, Utilities, Other.
Return JSON: { "summary": string, "insights": string[], "risks": string[], "recommendations": string[], "confidence": number }`;
  return callGroq({ module: "financial", task: "classification", input }, instructions);
};

// --- Workforce Intelligence ---

export const optimizeWorkforce = async (input: any, context?: string) => {
  const instructions = `Task: Human Capital & Roster Optimization.
Align availability with operational demand signals.
Return JSON: { "summary": string, "insights": string[], "risks": string[], "recommendations": string[], "confidence": number }`;
  return callGroq({ module: "workforce", task: "optimization", input, context }, instructions);
};

export const analyzeWorkforceSentiment = async (input: any, context?: string) => {
  const instructions = `Task: Organizational Sentiment & Wellness Synthesis.
Detect strategic workload stress markers.
Return JSON: { "summary": string, "insights": string[], "risks": string[], "recommendations": string[], "confidence": number }`;
  return callGroq({ module: "workforce", task: "sentiment", input, context }, instructions);
};

// --- Inventory & Asset Intelligence ---

export const optimizeInventory = async (input: any, context?: string) => {
  const instructions = `Task: Procurement Health & Supply Logistics Synthesis.
Evaluate stock velocity for adaptive guidance.
Return JSON: { "summary": string, "insights": string[], "risks": string[], "recommendations": string[], "confidence": number }`;
  return callGroq({ module: "inventory", task: "optimization", input, context }, instructions);
};

export const detectAssetFailure = async (input: any, context?: string) => {
  const instructions = `Task: Asset Stability & Predictive Maintenance.
Synthesize logs into a strategic roadmap.
Return JSON: { "summary": string, "insights": string[], "risks": string[], "recommendations": string[], "confidence": number }`;
  return callGroq({ module: "inventory", task: "anomaly", input, context }, instructions);
};

// --- Executive Strategy Synthesis ---

export const generateGlobalStrategy = async (allResults: any) => {
  const instructions = `Task: Global Executive Strategic Synthesis.
Aggregate signals from Finance, Workforce, and Logistics.
Identify enterprise-wide correlations.
Return JSON: { "summary": string, "insights": string[], "risks": string[], "recommendations": string[], "confidence": number }`;
  return callGroq({ module: "ai", task: "synthesis", input: allResults }, instructions);
};
