// ============================================================
//  rag.js  —  RAG Layer (Retrieval-Augmented Generation)
//  This module holds a knowledge base of known scam patterns.
//  It retrieves the most similar examples to the input text,
//  simulating how a real RAG system fetches context chunks.
// ============================================================

const KNOWLEDGE_BASE = [
  {
    text: "work from home earn 50000 per week no experience required",
    label: "Classic WFH scam with unrealistic pay"
  },
  {
    text: "data entry job typing work guaranteed income pay registration fee",
    label: "Data entry scam with upfront fee"
  },
  {
    text: "part time job 2 hours daily earn unlimited income whatsapp now",
    label: "Part-time unlimited income scam"
  },
  {
    text: "home based business guaranteed salary no experience fresher welcome",
    label: "Home business scam targeting freshers"
  },
  {
    text: "copy paste job earn fast from home no investment needed",
    label: "Copy-paste job scam"
  },
  {
    text: "online form filling job earn 80000 per month work from home",
    label: "Form filling scam with high salary"
  },
  {
    text: "send your resume pay security deposit to confirm your job",
    label: "Fake job with security deposit demand"
  },
  {
    text: "freelance typing earn guaranteed income contact on telegram immediately",
    label: "Freelance scam via informal channels"
  },
  {
    text: "software engineer 5 years experience required competitive salary",
    label: "Legitimate technical job posting"
  },
  {
    text: "sales executive required good communication skills salary plus incentives",
    label: "Legitimate sales job posting"
  },
  {
    text: "bca mca graduate required for software development role apply online",
    label: "Legitimate graduate hiring post"
  }
];

// Simple keyword-overlap similarity (simulates vector similarity)
function similarity(inputText, knowledgeText) {
  const inputWords = new Set(inputText.toLowerCase().split(/\W+/).filter(w => w.length > 3));
  const knownWords = knowledgeText.toLowerCase().split(/\W+/).filter(w => w.length > 3);

  let matches = 0;
  for (const word of knownWords) {
    if (inputWords.has(word)) matches++;
  }

  return matches;
}

function getSimilar(text, topN = 2) {
  const scored = KNOWLEDGE_BASE.map(entry => ({
    label: entry.label,
    score: similarity(text, entry.text)
  }));

  // Sort by similarity score, highest first
  scored.sort((a, b) => b.score - a.score);

  // Return top N that actually had some match, else top N anyway
  return scored.slice(0, topN).map(e => e.label);
}

module.exports = { getSimilar };
