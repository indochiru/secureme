const WHOIS_API_URL = 'https://www.whoisxmlapi.com/whoisserver/WhoisService?apiKey=';

export const getDomainAge = async (domain: string): Promise<string> => {
  return new Promise((resolve) => {
    chrome.storage.local.get('whoisApiKey', async (result) => {
      const apiKey = result.whoisApiKey;
      if (!apiKey) {
        resolve('Domain age: Unknown / Not available locally');
        return;
      }

      try {
        const response = await fetch(`${WHOIS_API_URL}${apiKey}&domainName=${domain}&outputFormat=JSON`);
        const data = await response.json();
        
        if (data.WhoisRecord && data.WhoisRecord.createdDate) {
          const createdDate = new Date(data.WhoisRecord.createdDate);
          const now = new Date();
          const ageInMs = now.getTime() - createdDate.getTime();
          const ageInDays = Math.floor(ageInMs / (1000 * 60 * 60 * 24));
          resolve(`Domain age: ${ageInDays} days`);
        } else {
          resolve('Domain age: Could not determine');
        }
      } catch (error) {
        resolve('Domain age: Error fetching data');
      }
    });
  });
};
