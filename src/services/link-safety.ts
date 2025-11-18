interface SafetyResult {
  riskScore: number;
  classification: 'Safe' | 'Suspicious' | 'Risky';
  warnings: string[];
}

export const analyzeUrl = (url: string): SafetyResult => {
  const warnings: string[] = [];
  let riskScore = 0;

  try {
    const urlObject = new URL(url);
    const hostname = urlObject.hostname;
    const pathname = urlObject.pathname;

    // Punycode detection
    if (hostname.startsWith('xn--')) {
      warnings.push('Punycode domain detected.');
      riskScore += 0.2;
    }

    // IP-based URL
    if (/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(hostname)) {
      warnings.push('IP-based URL detected.');
      riskScore += 0.3;
    }

    // Suspicious TLDs
    const suspiciousTlds = ['.xyz', '.top', '.club', '.ru'];
    if (suspiciousTlds.some(tld => hostname.endsWith(tld))) {
      warnings.push('Suspicious TLD detected.');
      riskScore += 0.2;
    }

    // "@" trick
    if (urlObject.username) {
      warnings.push('URL contains the "@" symbol, which can be used for phishing.');
      riskScore += 0.4;
    }

    // Long hostname
    if (hostname.length > 50) {
      warnings.push('Very long hostname.');
      riskScore += 0.1;
    }

    // Long path
    if (pathname.length > 100) {
      warnings.push('Very long path.');
      riskScore += 0.1;
    }

    // Multiple subdomains
    const subdomainCount = hostname.split('.').length - 2;
    if (subdomainCount > 3) {
      warnings.push('Multiple subdomains detected.');
      riskScore += 0.2;
    }

    // No HTTPS
    if (urlObject.protocol !== 'https:') {
      warnings.push('No HTTPS. The connection is not secure.');
      riskScore += 0.3;
    }

    let classification: 'Safe' | 'Suspicious' | 'Risky' = 'Safe';
    if (riskScore >= 0.5) {
      classification = 'Risky';
    } else if (riskScore > 0.2) {
      classification = 'Suspicious';
    }

    return {
      riskScore: Math.min(1, riskScore),
      classification,
      warnings,
    };
  } catch (error) {
    return {
      riskScore: 1,
      classification: 'Risky',
      warnings: ['Invalid URL'],
    };
  }
};
