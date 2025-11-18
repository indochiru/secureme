// Link safety analysis for content script
// Uses local heuristics to analyze links without external APIs

import { analyzeUrl } from '../services/link-safety';

interface LinkSafetyResult {
  url: string;
  isSafe: boolean;
  safetyScore: number;
  reasons: string[];
}

/**
 * Analyze link safety using local heuristics
 */
function analyzeLink(url: string): LinkSafetyResult {
  try {
    const result = analyzeUrl(url);
    const safetyScore = 1 - result.riskScore; // Convert risk score to safety score

    return {
      url,
      isSafe: result.classification === 'Safe',
      safetyScore,
      reasons: result.warnings,
    };
  } catch (error) {
    console.error('Error analyzing link:', error);
    return {
      url,
      isSafe: false,
      safetyScore: 0,
      reasons: ['Error analyzing URL'],
    };
  }
}

/**
 * Add visual indicators to suspicious links
 */
function addLinkIndicators(): void {
  document.querySelectorAll('a').forEach((link) => {
    if (!link.href.startsWith('javascript:') && !link.href.startsWith('mailto:')) {
      try {
        const result = analyzeLink(link.href);

        // Add title tooltip
        let title = `Safety Score: ${(result.safetyScore * 100).toFixed(0)}%`;
        if (result.reasons.length > 0) {
          title += `\n\nWarnings:\n${result.reasons.join('\n')}`;
        }
        link.title = title;

        // Add visual indicators for risky links
        if (!result.isSafe) {
          link.style.borderBottom = '2px dotted #f44336';
          link.style.cursor = 'help';
        }
      } catch (error) {
        console.warn('Could not analyze link:', link.href, error);
      }
    }
  });
}

/**
 * Send analyzed links to background script for logging
 */
function reportAnalyzedLinks(): void {
  const links = document.querySelectorAll('a');
  const analyzedLinks = Array.from(links)
    .filter((link) => !link.href.startsWith('javascript:') && !link.href.startsWith('mailto:'))
    .map((link) => {
      const result = analyzeLink(link.href);
      return result;
    })
    .filter((result) => !result.isSafe);

  if (analyzedLinks.length > 0) {
    chrome.runtime.sendMessage({
      type: 'suspiciousLinksFound',
      links: analyzedLinks,
    }).catch(() => {
      // Silently handle if background script not available
    });
  }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
  addLinkIndicators();
  reportAnalyzedLinks();
});

// Handle dynamically added links
const observer = new MutationObserver(() => {
  addLinkIndicators();
});

observer.observe(document.body, { childList: true, subtree: true });

// Export for testing
export { analyzeLink, addLinkIndicators };
