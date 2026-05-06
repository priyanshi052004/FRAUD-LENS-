// ============================================================
//  agent.js  —  Agent / Orchestrator Layer
//  This is the brain that connects the Gen AI module (ai.js)
//  and the RAG module (rag.js) together.
//  The agent receives input text and returns a full analysis.
// ============================================================

const ai  = require("./ai");
const rag = require("./rag");

function runAgent(text) {
  // Step 1: Gen AI — analyze the text for risk
  const aiResult = ai.analyzeText(text);

  // Step 2: RAG — retrieve similar known patterns
  const similar = rag.getSimilar(text);

  // Step 3: Combine and return full result
  return {
    summary: aiResult.summary,
    risk:    aiResult.risk,
    score:   aiResult.score,
    reason:  aiResult.reason,
    similar: similar
  };
}

module.exports = { runAgent };
