import React, { useState, useEffect } from 'react';
import { analyzeUrl } from '../services/link-safety';
import { getDomainAge } from '../services/whois';
import { getAiAnalysis } from '../services/ai-analysis';

const LinkSafety = () => {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState(null);
  const [sslInfo, setSslInfo] = useState('');
  const [domainAge, setDomainAge] = useState('');
  const [aiResult, setAiResult] = useState(null);
  const [aiApiKey, setAiApiKey] = useState('');

  useEffect(() => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0] && tabs[0].url) {
        setUrl(tabs[0].url);
        handleCheck(tabs[0].url);
      }
    });
    chrome.storage.local.get('aiApiKey', (res) => {
      if (res.aiApiKey) {
        setAiApiKey(res.aiApiKey);
      }
    });
  }, []);

  const handleCheck = async (urlToCheck) => {
    const analysisResult = analyzeUrl(urlToCheck);
    setResult(analysisResult);

    try {
      const urlObject = new URL(urlToCheck);
      setSslInfo(urlObject.protocol === 'https:' ? 'Using HTTPS' : 'Not using HTTPS');
      const age = await getDomainAge(urlObject.hostname);
      setDomainAge(age);
    } catch (error) {
      setSslInfo('Invalid URL');
      setDomainAge('Could not determine domain age');
    }
  };

  const handleAiCheck = async () => {
    const analysis = await getAiAnalysis(url);
    setAiResult(analysis);
  };

  return (
    <div>
      <h2>Link Safety Check</h2>
      <input
        type="text"
        placeholder="Enter a URL to check"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
      <button onClick={() => handleCheck(url)}>Check</button>
      {result && (
        <div>
          <h3>Analysis Result:</h3>
          <p>Risk Score: {result.riskScore.toFixed(2)}</p>
          <p>Classification: {result.classification}</p>
          <h4>Warnings:</h4>
          <ul>
            {result.warnings.map((warning, index) => (
              <li key={index}>{warning}</li>
            ))}
          </ul>
        </div>
      )}
      <hr />
      <h3>SSL & Security Info</h3>
      <p>{sslInfo}</p>
      <h3>Domain Age</h3>
      <p>{domainAge}</p>
      <hr />
      <h3>AI-Powered Analysis</h3>
      {aiApiKey ? (
        <button onClick={handleAiCheck}>Run AI Analysis</button>
      ) : (
        <p>Please set your AI API key in the options page.</p>
      )}
      {aiResult && (
        <div>
          <h4>AI Classification: {aiResult.classification}</h4>
          <p>Explanation: {aiResult.explanation}</p>
        </div>
      )}
    </div>
  );
};

export default LinkSafety;
