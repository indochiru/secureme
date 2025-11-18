const findMedia = () => {
  const media = [];

  // Find video elements
  document.querySelectorAll('video').forEach((video) => {
    if (video.src) {
      media.push({
        src: video.src,
        quality: video.videoHeight ? `${video.videoHeight}p` : 'Unknown',
        format: video.src.split('.').pop() || 'mp4',
      });
    }
    video.querySelectorAll('source').forEach((source) => {
      if (source.src) {
        media.push({
          src: source.src,
          quality: source.dataset.quality || 'Unknown',
          format: source.type ? source.type.split('/')[1] : 'mp4',
        });
      }
    });
  });

  // Find audio elements
  document.querySelectorAll('audio').forEach((audio) => {
    if (audio.src) {
      media.push({
        src: audio.src,
        quality: 'Audio',
        format: audio.src.split('.').pop() || 'mp3',
      });
    }
    audio.querySelectorAll('source').forEach((source) => {
      if (source.src) {
        media.push({
          src: source.src,
          quality: 'Audio',
          format: source.type ? source.type.split('/')[1] : 'mp3',
        });
      }
    });
  });

  // Find links to media files
  document.querySelectorAll('a').forEach((a) => {
    const href = a.href;
    if (href.match(/\.(mp4|webm|mp3|ogg)$/)) {
      media.push({
        src: href,
        quality: 'Link',
        format: href.split('.').pop(),
      });
    }
  });

  chrome.runtime.sendMessage({ type: 'mediaList', media });
};

findMedia();
