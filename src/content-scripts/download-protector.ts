// Download protection service to warn about suspicious file types
const suspiciousFileTypes = ['.exe', '.bat', '.cmd', '.js', '.scr', '.zip', '.rar', '.iso', '.msi', '.app', '.apk', '.deb'];
const warningThreshold = 0.7;

interface DownloadWarning {
  filename: string;
  reason: string;
  riskLevel: 'low' | 'medium' | 'high';
}

const analyzeDownloadUrl = (url: string): DownloadWarning | null => {
  try {
    const urlObject = new URL(url);
    const pathname = urlObject.pathname;
    const filename = pathname.split('/').pop() || '';

    // Check for suspicious file extensions
    for (const ext of suspiciousFileTypes) {
      if (filename.toLowerCase().endsWith(ext)) {
        return {
          filename,
          reason: `Potentially dangerous file type: ${ext}`,
          riskLevel: 'high',
        };
      }
    }

    // Check for executable-like patterns
    if (filename.includes('.exe.') || filename.includes('.bat.') || filename.includes('.zip.')) {
      return {
        filename,
        reason: 'Suspicious file naming pattern detected',
        riskLevel: 'medium',
      };
    }

    // Check for files without extension
    if (filename && !filename.includes('.')) {
      return {
        filename,
        reason: 'File without extension - verify before downloading',
        riskLevel: 'low',
      };
    }

    return null;
  } catch (error) {
    console.error('Error analyzing download URL:', error);
    return null;
  }
};

const setupDownloadProtection = () => {
  // Listen for right-click context on links
  document.addEventListener('contextmenu', (event) => {
    const target = event.target as HTMLElement;
    if (target.tagName === 'A') {
      const href = (target as HTMLAnchorElement).href;
      const warning = analyzeDownloadUrl(href);
      if (warning && warning.riskLevel === 'high') {
        event.preventDefault();
        const confirmed = confirm(
          `⚠️ Download Protection Alert\n\nFile: ${warning.filename}\nReason: ${warning.reason}\n\nDo you want to proceed anyway?`
        );
        if (confirmed) {
          (target as HTMLAnchorElement).click();
        }
      }
    }
  });

  // Monitor download attempts
  if (typeof chrome !== 'undefined' && chrome.downloads) {
    chrome.downloads.onCreated.addListener((downloadItem) => {
      const warning = analyzeDownloadUrl(downloadItem.url || '');
      if (warning && warning.riskLevel === 'high') {
        chrome.runtime.sendMessage({
          type: 'downloadWarning',
          warning,
        }).catch(() => {
          // Silently handle if background script not available
        });
      }
    });
  }
};

setupDownloadProtection();
