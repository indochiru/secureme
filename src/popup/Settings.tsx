import React, { useState, useEffect } from 'react';

const Settings = () => {
  const [settings, setSettings] = useState({
    linkSafetyEnabled: true,
    passwordGeneratorEnabled: true,
    adBlockerEnabled: true,
    downloadProtectorEnabled: true,
    linkCleanerEnabled: true,
    siteBadgeEnabled: true,
    aiAnalysisEnabled: false,
    whoisLookupEnabled: false,
  });

  const [saved, setSaved] = useState(false);
  const [whoisApiKey, setWhoisApiKey] = useState('');
  const [aiApiKey, setAiApiKey] = useState('');

  useEffect(() => {
    // Load settings from storage
    chrome.storage.local.get(
      [
        'linkSafetyEnabled',
        'passwordGeneratorEnabled',
        'adBlockerEnabled',
        'downloadProtectorEnabled',
        'linkCleanerEnabled',
        'siteBadgeEnabled',
        'aiAnalysisEnabled',
        'whoisLookupEnabled',
        'whoisApiKey',
        'aiApiKey',
      ],
      (result) => {
        const newSettings = { ...settings };
        Object.keys(result).forEach((key) => {
          if (key in newSettings) {
            newSettings[key as keyof typeof settings] = result[key];
          }
        });
        setSettings(newSettings);
        setWhoisApiKey(result.whoisApiKey || '');
        setAiApiKey(result.aiApiKey || '');
      }
    );
  }, []);

  const handleSettingChange = (key: keyof typeof settings) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    setSaved(false);
  };

  const handleSave = () => {
    const dataToSave = {
      ...settings,
      whoisApiKey,
      aiApiKey,
    };

    chrome.storage.local.set(dataToSave, () => {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    });
  };

  return (
    <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
      <h2>Settings</h2>

      <div style={{ marginBottom: '15px' }}>
        <h3 style={{ fontSize: '14px', marginBottom: '10px', color: '#555' }}>Features</h3>
        
        <label style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
          <input
            type="checkbox"
            checked={settings.linkSafetyEnabled}
            onChange={() => handleSettingChange('linkSafetyEnabled')}
          />
          <span style={{ marginLeft: '8px' }}>Link Safety Check</span>
        </label>

        <label style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
          <input
            type="checkbox"
            checked={settings.passwordGeneratorEnabled}
            onChange={() => handleSettingChange('passwordGeneratorEnabled')}
          />
          <span style={{ marginLeft: '8px' }}>Password Generator</span>
        </label>

        <label style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
          <input
            type="checkbox"
            checked={settings.adBlockerEnabled}
            onChange={() => handleSettingChange('adBlockerEnabled')}
          />
          <span style={{ marginLeft: '8px' }}>Ad Blocker</span>
        </label>

        <label style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
          <input
            type="checkbox"
            checked={settings.downloadProtectorEnabled}
            onChange={() => handleSettingChange('downloadProtectorEnabled')}
          />
          <span style={{ marginLeft: '8px' }}>Download Protector</span>
        </label>

        <label style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
          <input
            type="checkbox"
            checked={settings.linkCleanerEnabled}
            onChange={() => handleSettingChange('linkCleanerEnabled')}
          />
          <span style={{ marginLeft: '8px' }}>Link Cleaner</span>
        </label>

        <label style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
          <input
            type="checkbox"
            checked={settings.siteBadgeEnabled}
            onChange={() => handleSettingChange('siteBadgeEnabled')}
          />
          <span style={{ marginLeft: '8px' }}>Site Security Badge</span>
        </label>
      </div>

      <hr />

      <div style={{ marginBottom: '15px' }}>
        <h3 style={{ fontSize: '14px', marginBottom: '10px', color: '#555' }}>API Keys</h3>

        <label style={{ display: 'flex', flexDirection: 'column', marginBottom: '10px' }}>
          <input
            type="checkbox"
            checked={settings.aiAnalysisEnabled}
            onChange={() => handleSettingChange('aiAnalysisEnabled')}
            style={{ marginBottom: '5px' }}
          />
          <span style={{ fontSize: '12px', marginBottom: '5px' }}>Enable AI Analysis</span>
          <input
            type="password"
            placeholder="OpenAI API Key"
            value={aiApiKey}
            onChange={(e) => setAiApiKey(e.target.value)}
            style={{
              padding: '6px',
              border: '1px solid #ddd',
              borderRadius: '3px',
              fontSize: '12px',
            }}
            disabled={!settings.aiAnalysisEnabled}
          />
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', marginBottom: '10px' }}>
          <input
            type="checkbox"
            checked={settings.whoisLookupEnabled}
            onChange={() => handleSettingChange('whoisLookupEnabled')}
            style={{ marginBottom: '5px' }}
          />
          <span style={{ fontSize: '12px', marginBottom: '5px' }}>Enable WHOIS Lookup</span>
          <input
            type="password"
            placeholder="WHOIS API Key"
            value={whoisApiKey}
            onChange={(e) => setWhoisApiKey(e.target.value)}
            style={{
              padding: '6px',
              border: '1px solid #ddd',
              borderRadius: '3px',
              fontSize: '12px',
            }}
            disabled={!settings.whoisLookupEnabled}
          />
        </label>
      </div>

      <button
        onClick={handleSave}
        style={{
          width: '100%',
          padding: '10px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          marginBottom: '10px',
        }}
      >
        Save Settings
      </button>

      {saved && (
        <div
          style={{
            backgroundColor: '#d4edda',
            color: '#155724',
            padding: '8px',
            borderRadius: '4px',
            fontSize: '12px',
            textAlign: 'center',
          }}
        >
          ✓ Settings saved successfully
        </div>
      )}
    </div>
  );
};

export default Settings;

