import { analyzeUrl } from './link-safety';

export const getBadgeStatus = (url: string): { text: string; color: string } => {
  if (!url) {
    return { text: '?', color: '#8e8e8e' };
  }

  try {
    const result = analyzeUrl(url);

    switch (result.classification) {
      case 'Safe':
        return { text: 'OK', color: '#4caf50' };
      case 'Suspicious':
        return { text: '!', color: '#ff9800' };
      case 'Risky':
        return { text: 'X', color: '#f44336' };
      default:
        return { text: '?', color: '#8e8e8e' };
    }
  } catch (error) {
    return { text: '?', color: '#8e8e8e' };
  }
};
