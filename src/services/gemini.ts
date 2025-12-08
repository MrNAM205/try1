export const gemini = {
  /**
   * Extracts structured data from a raw text instrument.
   * Best for fast, structured data extraction.
   * Recommended Model: Gemini 2.5 Flash
   */
  extractInstrument: async (text: string): Promise<string> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Dummy extraction logic
    const data: { [key: string]: string | number | string[] } = {};
    const lines = text.split('\n').filter(line => line.trim() !== '');

    if (lines.length > 0) {
        data['raw_text'] = text;
        data['line_count'] = lines.length;
        const keywords = ['invoice', 'statement', 'bill', 'receipt'];
        const found_keywords: string[] = [];
        keywords.forEach(kw => {
            if (text.toLowerCase().includes(kw)) {
                found_keywords.push(kw);
            }
        });
        if (found_keywords.length > 0) {
            data['document_type'] = found_keywords.join(', ');
        }
    }

    if (Object.keys(data).length > 0) {
      return JSON.stringify(data, null, 2);
    }

    return JSON.stringify({
      error: "Could not parse text",
      text_preview: text.substring(0, 100) + "..."
    });
  },

  /**
   * Generates a legal clause with rationale and risk analysis based on a user prompt.
   * Best for complex reasoning, drafting, and risk analysis.
   * Recommended Model: Gemini 3 Pro Preview
   */
  generateClause: async (prompt: string): Promise<string> => {
    // Simulate API call to a powerful model like Gemini 3 Pro
    console.log('Generating clause for prompt:', prompt);
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Dummy response for demonstration purposes
    const response = {
      clause: `For and in consideration of the sum of ten dollars ($10.00), and other good and valuable consideration, the receipt and sufficiency of which is hereby acknowledged, the Releasor does hereby release and forever discharge the Releasee from any and all claims.`,
      rationale: `This clause establishes that consideration has been exchanged, which is a fundamental requirement for a binding contract. By explicitly stating that the consideration is sufficient, it preempts future disputes over the value exchanged.`,
      risk: "Low"
    };

    return JSON.stringify(response, null, 2);
  },

  /**
   * Scans text for jurisdictional keywords and provides analysis.
   * Best for fast, targeted analysis.
   * Recommended Model: Gemini 2.5 Flash
   */
  scanForJurisdiction: async (text: string): Promise<string> => {
    await new Promise(resolve => setTimeout(resolve, 1000));

    const keywords = ['joinder', 'jurisdiction', 'venue', 'consent'];
    const findings = [];
    const lowerText = text.toLowerCase();

    for (const keyword of keywords) {
      if (lowerText.includes(keyword)) {
        findings.push({
          keyword,
          explanation: `The term '${keyword}' can be interpreted as a submission to a court's authority. This may unintentionally create a legal nexus you wish to avoid.`,
          suggestion: `Consider using phrases like 'special appearance,' 'without prejudice,' or describing the parties and location without using legal terms of art.`
        });
      }
    }

    return JSON.stringify({ findings }, null, 2);
  }
};
