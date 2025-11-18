export const cleanUrl = (url: string): string => {
  try {
    const urlObject = new URL(url);
    const params = urlObject.searchParams;

    const trackingParams = [
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'utm_term',
      'utm_content',
      'fbclid',
      'gclid',
      'mc_eid',
    ];

    trackingParams.forEach(param => {
      if (params.has(param)) {
        params.delete(param);
      }
    });

    urlObject.search = params.toString();
    return urlObject.toString();
  } catch (error) {
    return 'Invalid URL';
  }
};
