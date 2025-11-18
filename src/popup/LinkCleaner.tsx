import React, { useState } from 'react';
import { cleanUrl } from '../services/link-cleaner';

const LinkCleaner = () => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [cleanedUrl, setCleanedUrl] = useState('');

  const handleClean = () => {
    const result = cleanUrl(originalUrl);
    setCleanedUrl(result);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(cleanedUrl);
  };

  return (
    <div>
      <h2>Link Cleaner</h2>
      <textarea
        placeholder="Paste a URL to clean"
        value={originalUrl}
        onChange={(e) => setOriginalUrl(e.target.value)}
      ></textarea>
      <button onClick={handleClean}>Clean</button>
      {cleanedUrl && (
        <div>
          <h3>Cleaned URL:</h3>
          <textarea readOnly value={cleanedUrl}></textarea>
          <button onClick={handleCopy}>Copy</button>
        </div>
      )}
    </div>
  );
};

export default LinkCleaner;