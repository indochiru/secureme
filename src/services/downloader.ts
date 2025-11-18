// Media downloader service for detecting and downloading media from web pages

interface MediaItem {
  src: string;
  quality: string;
  format: string;
}

class Downloader {
  private mediaTypes = ['video/mp4', 'video/webm', 'audio/mpeg', 'audio/wav', 'audio/ogg'];

  /**
   * Detect all media elements on the current page
   */
  detectMedia(): MediaItem[] {
    const mediaItems: MediaItem[] = [];

    // Detect video elements
    document.querySelectorAll('video').forEach((video) => {
      if (video.src) {
        mediaItems.push({
          src: video.src,
          quality: video.videoHeight ? `${video.videoHeight}p` : 'Unknown',
          format: video.src.split('.').pop() || 'mp4',
        });
      }
      video.querySelectorAll('source').forEach((source) => {
        if (source.src) {
          mediaItems.push({
            src: source.src,
            quality: source.dataset.quality || 'Unknown',
            format: source.type ? source.type.split('/')[1] : 'mp4',
          });
        }
      });
    });

    // Detect audio elements
    document.querySelectorAll('audio').forEach((audio) => {
      if (audio.src) {
        mediaItems.push({
          src: audio.src,
          quality: 'Audio',
          format: audio.src.split('.').pop() || 'mp3',
        });
      }
      audio.querySelectorAll('source').forEach((source) => {
        if (source.src) {
          mediaItems.push({
            src: source.src,
            quality: 'Audio',
            format: source.type ? source.type.split('/')[1] : 'mp3',
          });
        }
      });
    });

    return mediaItems;
  }

  /**
   * Verify if URL points to a supported media type
   */
  async isSupportedMediaType(url: string): Promise<boolean> {
    try {
      const response = await fetch(url, { method: 'HEAD' });
      const contentType = response.headers.get('Content-Type') || '';
      return this.mediaTypes.some(type => contentType.includes(type));
    } catch (error) {
      // If HEAD fails, try content-based detection
      return url.match(/\.(mp4|webm|mp3|wav|ogg|avi|mov)$/i) !== null;
    }
  }

  /**
   * Download a media file
   */
  downloadMedia(url: string, filename?: string): void {
    try {
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = filename || url.split('/').pop() || 'download';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    } catch (error) {
      console.error('Error downloading media:', error);
      // Fallback: Open in new window
      window.open(url, '_blank');
    }
  }

  /**
   * Initiate download of all detected media
   */
  async initiateDownload(urls: string[]): Promise<void> {
    for (const url of urls) {
      const isSupported = await this.isSupportedMediaType(url);
      if (isSupported) {
        this.downloadMedia(url);
      } else {
        console.warn('Unsupported media type for download:', url);
      }
    }
  }
}

export default Downloader;
