export function calculateMatchScore(resumeText: string, jdText: string) {
  // Basic client-side NLP / Stop-word removal logic
  const stopWords = new Set(['the', 'and', 'a', 'to', 'of', 'in', 'i', 'is', 'that', 'it', 'on', 'you', 'this', 'for', 'but', 'with', 'are', 'have', 'be', 'at', 'or', 'as', 'was', 'so', 'if', 'out', 'not', 'we', 'from', 'an', 'your', 'will', 'can']);
  
  const extractKeywords = (text: string) => {
    const words = text.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/);
    return new Set(words.filter(w => w.length > 3 && !stopWords.has(w)));
  };

  const jdKeywords = extractKeywords(jdText);
  const resumeKeywords = extractKeywords(resumeText);

  const matched: string[] = [];
  const missing: string[] = [];

  jdKeywords.forEach(kw => {
    if (resumeKeywords.has(kw)) {
      matched.push(kw);
    } else {
      missing.push(kw);
    }
  });

  const total = jdKeywords.size;
  const score = total === 0 ? 0 : Math.round((matched.length / total) * 100);

  return {
    score,
    matched,
    missing
  };
}
