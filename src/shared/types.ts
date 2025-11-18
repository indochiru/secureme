// This file defines TypeScript types and interfaces used across the extension for better type safety.

export interface LinkSafetyCheckResult {
    url: string;
    isSafe: boolean;
    safetyScore: number;
    reasons: string[];
}

export interface PasswordOptions {
    length: number;
    includeUppercase: boolean;
    includeNumbers: boolean;
    includeSymbols: boolean;
}

export interface DownloadFile {
    url: string;
    fileName: string;
    fileType: string;
    isSuspicious: boolean;
}

export interface SiteSecurityStatus {
    url: string;
    isSecure: boolean;
    securityLevel: 'low' | 'medium' | 'high';
}

export interface UserPreferences {
    adBlockerEnabled: boolean;
    passwordOptions: PasswordOptions;
    linkCleanerEnabled: boolean;
}