declare const suspiciousFileTypes: string[];
declare const warningThreshold = 0.7;
interface DownloadWarning {
    filename: string;
    reason: string;
    riskLevel: 'low' | 'medium' | 'high';
}
declare const analyzeDownloadUrl: (url: string) => DownloadWarning | null;
declare const setupDownloadProtection: () => void;
