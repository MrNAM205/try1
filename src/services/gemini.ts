export const gemini = {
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
  }
};
