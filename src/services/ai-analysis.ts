interface AiAnalysisResult {
  classification: 'Safe' | 'Phishing' | 'Scam' | 'Malware';
  explanation: string;
}

const AI_API_URL = 'https://api.openai.com/v1/chat/completions';

export const getAiAnalysis = async (url: string): Promise<AiAnalysisResult> => {
  return new Promise((resolve) => {
    chrome.storage.local.get('aiApiKey', async (result) => {
      const apiKey = result.aiApiKey;
      if (!apiKey) {
        resolve({
          classification: 'Safe',
          explanation: 'AI analysis not available. Please set your API key in the options page.',
        });
        return;
      }

      try {
        const response = await fetch(AI_API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: 'gpt-3.5-turbo',
            messages: [
              {
                role: 'system',
                content: 'You are a security analyst. Classify the given URL as Safe, Phishing, Scam, or Malware and provide a brief explanation.',
              },
              {
                role: 'user',
                content: `URL: ${url}`,
              },
            ],
          }),
        });

        const data = await response.json();
        const message = data.choices[0].message.content;
        
        // Basic parsing of the response. This should be improved for production.
        const classification = message.match(/Classification: (Safe|Phishing|Scam|Malware)/i)?.[1] || 'Safe';
        const explanation = message.match(/Explanation: (.*)/i)?.[1] || message;

        resolve({
          classification: classification as AiAnalysisResult['classification'],
          explanation,
        });
      } catch (error) {
        resolve({
          classification: 'Safe',
          explanation: 'Error fetching AI analysis.',
        });
      }
    });
  });
};
