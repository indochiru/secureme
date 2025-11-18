interface MediaItem {
    src: string;
    quality: string;
    format: string;
}
declare class Downloader {
    private mediaTypes;
    /**
     * Detect all media elements on the current page
     */
    detectMedia(): MediaItem[];
    /**
     * Verify if URL points to a supported media type
     */
    isSupportedMediaType(url: string): Promise<boolean>;
    /**
     * Download a media file
     */
    downloadMedia(url: string, filename?: string): void;
    /**
     * Initiate download of all detected media
     */
    initiateDownload(urls: string[]): Promise<void>;
}
export default Downloader;
