import React, { useState, useEffect } from 'react';

const AdblockDownloader = () => {
  const [adblockEnabled, setAdblockEnabled] = useState(true);
  const [media, setMedia] = useState([]);

  useEffect(() => {
    chrome.storage.local.get('adblockEnabled', (result) => {
      if (result.adblockEnabled !== undefined) {
        setAdblockEnabled(result.adblockEnabled);
      }
    });

    const messageListener = (message) => {
      if (message.type === 'mediaList') {
        setMedia(message.media);
      }
    };

    chrome.runtime.onMessage.addListener(messageListener);

    return () => {
      chrome.runtime.onMessage.removeListener(messageListener);
    };
  }, []);

  const handleAdblockToggle = () => {
    const newStatus = !adblockEnabled;
    setAdblockEnabled(newStatus);
    chrome.storage.local.set({ adblockEnabled: newStatus });
    chrome.declarativeNetRequest.updateEnabledRulesets(
      newStatus ? { enableRulesetIds: ['ruleset_1'] } : { disableRulesetIds: ['ruleset_1'] }
    );
  };

  const handleScan = () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0].id) {
        chrome.scripting.executeScript({
          target: { tabId: tabs[0].id },
          files: ['content-scripts/downloader.js'],
        });
      }
    });
  };

  return (
    <div>
      <h2>Adblock & Downloader</h2>
      <label>
        <input
          type="checkbox"
          checked={adblockEnabled}
          onChange={handleAdblockToggle}
        />
        Enable Adblock
      </label>
      <hr />
      <h2>Media Downloader</h2>
      <button onClick={handleScan}>Scan for media</button>
      <ul>
        {media.map((item, index) => (
          <li key={index}>
            <a href={item.src} download>{item.quality} - {item.format}</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdblockDownloader;
