interface SafetyResult {
    riskScore: number;
    classification: 'Safe' | 'Suspicious' | 'Risky';
    warnings: string[];
}
export declare const analyzeUrl: (url: string) => SafetyResult;
export {};
