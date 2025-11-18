import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import '../ui/styles.css';

const Options = () => {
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

  const [whoisApiKey, setWhoisApiKey] = useState('');
  const [aiApiKey, setAiApiKey] = useState('');
  const [saved, setSaved] = useState(false);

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
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>SecureMe – Options</h1>

      <div style={{ marginBottom: '30px' }}>
        <h2 style={{ borderBottom: '2px solid #007bff', paddingBottom: '10px' }}>
          Feature Control
        </h2>

        <div style={{ marginTop: '15px' }}>
          <label style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
            <input
              type="checkbox"
              checked={settings.linkSafetyEnabled}
              onChange={() => handleSettingChange('linkSafetyEnabled')}
              style={{ marginRight: '10px', width: '18px', height: '18px', cursor: 'pointer' }}
            />
            <span>Enable Link Safety Checks</span>
          </label>

          <label style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
            <input
              type="checkbox"
              checked={settings.passwordGeneratorEnabled}
              onChange={() => handleSettingChange('passwordGeneratorEnabled')}
              style={{ marginRight: '10px', width: '18px', height: '18px', cursor: 'pointer' }}
            />
            <span>Enable Password Generator</span>
          </label>

          <label style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
            <input
              type="checkbox"
              checked={settings.adBlockerEnabled}
              onChange={() => handleSettingChange('adBlockerEnabled')}
              style={{ marginRight: '10px', width: '18px', height: '18px', cursor: 'pointer' }}
            />
            <span>Enable Ad Blocker</span>
          </label>

          <label style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
            <input
              type="checkbox"
              checked={settings.downloadProtectorEnabled}
              onChange={() => handleSettingChange('downloadProtectorEnabled')}
              style={{ marginRight: '10px', width: '18px', height: '18px', cursor: 'pointer' }}
            />
            <span>Enable Download Protector</span>
          </label>

          <label style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
            <input
              type="checkbox"
              checked={settings.linkCleanerEnabled}
              onChange={() => handleSettingChange('linkCleanerEnabled')}
              style={{ marginRight: '10px', width: '18px', height: '18px', cursor: 'pointer' }}
            />
            <span>Enable Link Cleaner</span>
          </label>

          <label style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
            <input
              type="checkbox"
              checked={settings.siteBadgeEnabled}
              onChange={() => handleSettingChange('siteBadgeEnabled')}
              style={{ marginRight: '10px', width: '18px', height: '18px', cursor: 'pointer' }}
            />
            <span>Show Site Security Badge</span>
          </label>
        </div>
      </div>

      <div style={{ marginBottom: '30px' }}>
        <h2 style={{ borderBottom: '2px solid #007bff', paddingBottom: '10px' }}>
          API Configuration
        </h2>

        <div style={{ marginTop: '15px' }}>
          <label style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
            <input
              type="checkbox"
              checked={settings.aiAnalysisEnabled}
              onChange={() => handleSettingChange('aiAnalysisEnabled')}
              style={{ marginRight: '10px', width: '18px', height: '18px', cursor: 'pointer' }}
            />
            <span>Enable AI-Powered Analysis (OpenAI)</span>
          </label>

          <input
            type="password"
            placeholder="Enter your OpenAI API Key"
            value={aiApiKey}
            onChange={(e) => setAiApiKey(e.target.value)}
            disabled={!settings.aiAnalysisEnabled}
            style={{
              width: '100%',
              padding: '10px',
              marginBottom: '15px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              opacity: settings.aiAnalysisEnabled ? 1 : 0.5,
              cursor: settings.aiAnalysisEnabled ? 'text' : 'not-allowed',
            }}
          />

          <label style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
            <input
              type="checkbox"
              checked={settings.whoisLookupEnabled}
              onChange={() => handleSettingChange('whoisLookupEnabled')}
              style={{ marginRight: '10px', width: '18px', height: '18px', cursor: 'pointer' }}
            />
            <span>Enable WHOIS Lookup (Domain Age)</span>
          </label>

          <input
            type="password"
            placeholder="Enter your WHOIS API Key"
            value={whoisApiKey}
            onChange={(e) => setWhoisApiKey(e.target.value)}
            disabled={!settings.whoisLookupEnabled}
            style={{
              width: '100%',
              padding: '10px',
              marginBottom: '15px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              opacity: settings.whoisLookupEnabled ? 1 : 0.5,
              cursor: settings.whoisLookupEnabled ? 'text' : 'not-allowed',
            }}
          />
        </div>
      </div>

      <button
        onClick={handleSave}
        style={{
          width: '100%',
          padding: '12px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '16px',
          fontWeight: 'bold',
          marginBottom: '15px',
        }}
      >
        Save All Settings
      </button>

      {saved && (
        <div
          style={{
            backgroundColor: '#d4edda',
            color: '#155724',
            padding: '12px',
            borderRadius: '4px',
            textAlign: 'center',
            border: '1px solid #c3e6cb',
          }}
        >
          ✓ All settings saved successfully!
        </div>
      )}
    </div>
  );
};

ReactDOM.render(<Options />, document.getElementById('root'));

