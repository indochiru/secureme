interface LinkSafetyResult {
    url: string;
    isSafe: boolean;
    safetyScore: number;
    reasons: string[];
}
/**
 * Analyze link safety using local heuristics
 */
declare function analyzeLink(url: string): LinkSafetyResult;
/**
 * Add visual indicators to suspicious links
 */
declare function addLinkIndicators(): void;
export { analyzeLink, addLinkIndicators };
