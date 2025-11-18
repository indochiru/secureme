import { getBadgeStatus } from '../services/site-badge';

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    const badgeStatus = getBadgeStatus(tab.url);
    chrome.action.setBadgeText({ text: badgeStatus.text, tabId });
    chrome.action.setBadgeBackgroundColor({ color: badgeStatus.color, tabId });
  }
});

chrome.tabs.onActivated.addListener((activeInfo) => {
  chrome.tabs.get(activeInfo.tabId, (tab) => {
    if (tab.url) {
      const badgeStatus = getBadgeStatus(tab.url);
      chrome.action.setBadgeText({ text: badgeStatus.text, tabId: activeInfo.tabId });
      chrome.action.setBadgeBackgroundColor({ color: badgeStatus.color, tabId: activeInfo.tabId });
    }
  });
});

const suspiciousFileTypes = ['.exe', '.bat', '.cmd', '.js', '.scr', '.zip', '.rar', '.iso'];

function isSuspiciousFileType(filename: string) {
    return suspiciousFileTypes.some(type => filename.endsWith(type));
}

function checkDownload(downloadItem: chrome.downloads.DownloadItem) {
    if (downloadItem.filename && isSuspiciousFileType(downloadItem.filename)) {
        chrome.notifications.create({
            type: 'basic',
            iconUrl: 'icons/icon128.png',
            title: 'Suspicious Download Detected',
            message: `The file "${downloadItem.filename}" may be dangerous.`,
            priority: 2
        });
    }
}

chrome.downloads.onCreated.addListener(checkDownload);
