// Simple keyword extraction using regex patterns
// For a more advanced solution, integrate with NLP microservice

const extractKeywords = (text) => {
  if (!text) return [];

  const skillPatterns = [
    // Programming Languages
    /\b(javascript|typescript|python|java|c\+\+|c#|go|rust|ruby|php|swift|kotlin|scala|r)\b/gi,
    // Web Technologies
    /\b(react|angular|vue|next\.js|nuxt|node\.js|express|django|flask|spring|rails)\b/gi,
    // Databases
    /\b(mongodb|postgresql|mysql|sqlite|redis|elasticsearch|cassandra|dynamodb)\b/gi,
    // Cloud & DevOps
    /\b(aws|azure|gcp|docker|kubernetes|terraform|ansible|jenkins|ci\/cd)\b/gi,
    // Tools & Frameworks
    /\b(git|github|gitlab|jira|confluence|agile|scrum|rest|graphql|grpc)\b/gi,
    // Data Science
    /\b(tensorflow|pytorch|pandas|numpy|scikit-learn|machine learning|deep learning|ai|nlp)\b/gi,
    // Soft Skills
    /\b(communication|leadership|teamwork|problem.solving|analytical)\b/gi,
  ];

  const keywords = new Set();

  skillPatterns.forEach((pattern) => {
    const matches = text.match(pattern);
    if (matches) {
      matches.forEach((match) => {
        keywords.add(match.toLowerCase());
      });
    }
  });

  return Array.from(keywords);
};

// Advanced: Call NLP microservice if available
const extractKeywordsWithNLP = async (text) => {
  try {
    const nlpUrl = process.env.NLP_URL || 'http://localhost:8000';
    const response = await fetch(`${nlpUrl}/keywords`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });

    if (response.ok) {
      const data = await response.json();
      return data.skills || [];
    }
  } catch (error) {
    console.log('NLP service unavailable, using regex extraction');
  }

  // Fallback to regex extraction
  return extractKeywords(text);
};

module.exports = { extractKeywords, extractKeywordsWithNLP };
