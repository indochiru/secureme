const adSelectors = [
  '[id*="ad"]',
  '[class*="ad"]',
  '[id*="banner"]',
  '[class*="banner"]',
  '[id*="sponsor"]',
  '[class*="sponsor"]',
  'iframe[src*="ad"]',
].join(', ');

const hideAds = () => {
  document.querySelectorAll(adSelectors).forEach((ad) => {
    (ad as HTMLElement).style.display = 'none';
  });
};

const observer = new MutationObserver(hideAds);

const startAdBlocker = () => {
  hideAds();
  observer.observe(document.body, { childList: true, subtree: true });
};

const stopAdBlocker = () => {
  observer.disconnect();
};

chrome.storage.local.get('adblockEnabled', (result) => {
  if (result.adblockEnabled !== false) {
    startAdBlocker();
  }
});

chrome.storage.onChanged.addListener((changes) => {
  if (changes.adblockEnabled) {
    if (changes.adblockEnabled.newValue) {
      startAdBlocker();
    } else {
      stopAdBlocker();
    }
  }
});
