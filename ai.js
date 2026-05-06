// ============================================================
//  ai.js  —  Gen AI Layer (Keyword-based Risk Scorer)
//  This module simulates an AI text classifier.
//  It scans job descriptions for known scam patterns
//  and returns a risk score + reasons.
// ============================================================

const RULES = [
  {
    keywords: ["earn fast", "earn quickly", "make money fast"],
    score: 3,
    flag: "Unrealistic fast-earning claim"
  },
  {
    keywords: ["guaranteed income", "guaranteed salary", "guaranteed ₹", "guaranteed $"],
    score: 3,
    flag: "Guaranteed income promise (red flag)"
  },
  {
    keywords: ["no experience required", "no experience needed", "fresher can apply"],
    score: 2,
    flag: "No experience required for high pay"
  },
  {
    keywords: ["work from home", "work at home", "from your home"],
    score: 1,
    flag: "Generic work-from-home claim"
  },
  {
    keywords: ["pay registration fee", "registration fee", "pay fee", "upfront fee", "security deposit"],
    score: 4,
    flag: "Asking for upfront payment / fee"
  },
  {
    keywords: ["unlimited earning", "unlimited income", "unlimited money"],
    score: 3,
    flag: "Unlimited earning promise"
  },
  {
    keywords: ["part time", "part-time", "just 2 hours", "2 hours a day"],
    score: 1,
    flag: "Vague part-time high-pay offer"
  },
  {
    keywords: ["whatsapp", "telegram", "contact immediately", "call now"],
    score: 2,
    flag: "Unprofessional contact method"
  },
  {
    keywords: ["data entry", "typing job", "copy paste job", "form filling"],
    score: 2,
    flag: "Common scam job type (data entry / typing)"
  },
  {
    keywords: ["₹50,000", "₹1,00,000", "₹80,000", "50000 per week", "80000 per month"],
    score: 2,
    flag: "Suspiciously high salary claim"
  }
];

function analyzeText(text) {
  const lower = text.toLowerCase();

  let totalScore = 0;
  const flagsFound = [];

  for (const rule of RULES) {
    for (const keyword of rule.keywords) {
      if (lower.includes(keyword)) {
        totalScore += rule.score;
        if (!flagsFound.includes(rule.flag)) {
          flagsFound.push(rule.flag);
        }
        break; // only count each rule once
      }
    }
  }

  // Determine risk level
  let risk = "Low";
  if (totalScore >= 6) risk = "High";
  else if (totalScore >= 3) risk = "Medium";

  return {
    summary: text.length > 120 ? text.substring(0, 120) + "..." : text,
    risk: risk,
    score: totalScore,
    reason: flagsFound.length > 0
      ? flagsFound.join(" | ")
      : "No major red flags detected"
  };
}

module.exports = { analyzeText };
