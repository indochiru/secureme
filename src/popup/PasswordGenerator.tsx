import React, { useState, useEffect } from 'react';
import { generatePassword, calculatePasswordStrength, generatePassphrase } from '../services/password-generator';

const PasswordGenerator = () => {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(12);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeDigits, setIncludeDigits] = useState(true);
  const [includeSpecialChars, setIncludeSpecialChars] = useState(true);
  const [strength, setStrength] = useState('');
  const [passphrase, setPassphrase] = useState('');
  const [wordCount, setWordCount] = useState(4);
  const [separator, setSeparator] = useState('-');

  const handleGeneratePassword = () => {
    const newPassword = generatePassword(
      length,
      includeUppercase,
      includeLowercase,
      includeDigits,
      includeSpecialChars
    );
    setPassword(newPassword);
  };

  const handleGeneratePassphrase = () => {
    const newPassphrase = generatePassphrase(wordCount, separator);
    setPassphrase(newPassphrase);
  };

  const handleSaveToFile = (content) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'password.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    if (password) {
      setStrength(calculatePasswordStrength(password));
    }
  }, [password]);

  return (
    <div>
      <h2>Password Generator</h2>
      <div>
        <label>
          Length: {length}
          <input
            type="range"
            min="6"
            max="128"
            value={length}
            onChange={(e) => setLength(parseInt(e.target.value))}
          />
        </label>
      </div>
      <div>
        <label>
          <input
            type="checkbox"
            checked={includeUppercase}
            onChange={() => setIncludeUppercase(!includeUppercase)}
          />
          Uppercase
        </label>
      </div>
      <div>
        <label>
          <input
            type="checkbox"
            checked={includeLowercase}
            onChange={() => setIncludeLowercase(!includeLowercase)}
          />
          Lowercase
        </label>
      </div>
      <div>
        <label>
          <input
            type="checkbox"
            checked={includeDigits}
            onChange={() => setIncludeDigits(!includeDigits)}
          />
          Digits
        </label>
      </div>
      <div>
        <label>
          <input
            type="checkbox"
            checked={includeSpecialChars}
            onChange={() => setIncludeSpecialChars(!includeSpecialChars)}
          />
          Special Characters
        </label>
      </div>
      <button onClick={handleGeneratePassword}>Generate Password</button>
      {password && (
        <div>
          <h3>Generated Password:</h3>
          <input type="text" readOnly value={password} />
          <p>Strength: {strength}</p>
          <button onClick={() => navigator.clipboard.writeText(password)}>Copy</button>
          <button onClick={() => handleSaveToFile(password)}>Save to file</button>
        </div>
      )}
      <hr />
      <h2>Memorable Passphrase</h2>
      <div>
        <label>
          Word Count: {wordCount}
          <input
            type="range"
            min="2"
            max="8"
            value={wordCount}
            onChange={(e) => setWordCount(parseInt(e.target.value))}
          />
        </label>
      </div>
      <div>
        <label>
          Separator:
          <select value={separator} onChange={(e) => setSeparator(e.target.value)}>
            <option value="-">-</option>
            <option value="_">_</option>
            <option value=".">.</option>
          </select>
        </label>
      </div>
      <button onClick={handleGeneratePassphrase}>Generate Passphrase</button>
      {passphrase && (
        <div>
          <h3>Generated Passphrase:</h3>
          <input type="text" readOnly value={passphrase} />
          <button onClick={() => navigator.clipboard.writeText(passphrase)}>Copy</button>
          <button onClick={() => handleSaveToFile(passphrase)}>Save to file</button>
        </div>
      )}
    </div>
  );
};

export default PasswordGenerator;
