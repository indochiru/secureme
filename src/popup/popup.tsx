import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import LinkSafety from './LinkSafety';
import LinkCleaner from './LinkCleaner';
import PasswordGenerator from './PasswordGenerator';
import AdblockDownloader from './AdblockDownloader';
import Settings from './Settings';
import '../ui/styles.css';

const Popup = () => {
  const [activeTab, setActiveTab] = useState('linkSafety');

  const renderTab = () => {
    switch (activeTab) {
      case 'linkSafety':
        return <LinkSafety />;
      case 'linkCleaner':
        return <LinkCleaner />;
      case 'passwordGenerator':
        return <PasswordGenerator />;
      case 'adblockDownloader':
        return <AdblockDownloader />;
      case 'settings':
        return <Settings />;
      default:
        return <LinkSafety />;
    }
  };

  return (
    <div className="popup-container">
      <div className="tabs">
        <button onClick={() => setActiveTab('linkSafety')}>Link Safety</button>
        <button onClick={() => setActiveTab('linkCleaner')}>Link Cleaner</button>
        <button onClick={() => setActiveTab('passwordGenerator')}>Password</button>
        <button onClick={() => setActiveTab('adblockDownloader')}>Adblock/Downloader</button>
        <button onClick={() => setActiveTab('settings')}>Settings</button>
      </div>
      <div className="tab-content">
        {renderTab()}
      </div>
    </div>
  );
};

ReactDOM.render(<Popup />, document.getElementById('root'));