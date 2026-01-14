/**
 * Brand Configuration Types
 * Define the structure for multi-brand support
 */

export interface BrandColors {
    light: {
        text: string;
        background: string;
        tint: string;
        icon: string;
        tabIconDefault: string;
        tabIconSelected: string;
    };
    dark: {
        text: string;
        background: string;
        tint: string;
        icon: string;
        tabIconDefault: string;
        tabIconSelected: string;
    };
}

export interface BrandAssets {
    icon: string;
    splash: string;
    favicon: string;
    adaptiveIcon: {
        foreground: string;
        background: string;
        monochrome: string;
    };
}

export interface BrandConfig {
    id: string;
    name: string;
    displayName: string;
    slug: string;
    scheme: string;
    version: string;
    description: string;

    // App Store / Play Store identifiers
    ios: {
        bundleIdentifier: string;
        supportsTablet: boolean;
    };
    android: {
        package: string;
        versionCode: number;
    };

    // Branding
    colors: BrandColors;
    assets: BrandAssets;

    // URLs
    urls: {
        website?: string;
        privacy?: string;
        terms?: string;
        support?: string;
    };
}

export type BrandId = string;
