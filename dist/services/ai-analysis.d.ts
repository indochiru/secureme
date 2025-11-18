interface AiAnalysisResult {
    classification: 'Safe' | 'Phishing' | 'Scam' | 'Malware';
    explanation: string;
}
export declare const getAiAnalysis: (url: string) => Promise<AiAnalysisResult>;
export {};
