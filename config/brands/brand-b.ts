import { BrandConfig } from '../brand-config.types';

/**
 * Brand B Configuration
 * Example: Wellness & meditation brand
 */
export const brandB: BrandConfig = {
    id: 'brand-b',
    name: 'ZenFlow',
    displayName: 'ZenFlow - Mindful Living',
    slug: 'zenflow-app',
    scheme: 'zenflow',
    version: '1.0.0',
    description: 'Find your inner peace',

    ios: {
        bundleIdentifier: 'com.yourcompany.zenflow',
        supportsTablet: true,
    },
    android: {
        package: 'com.yourcompany.zenflow',
        versionCode: 1,
    },

    colors: {
        light: {
            text: '#2d3748',
            background: '#f7fafc',
            tint: '#667eea',
            icon: '#718096',
            tabIconDefault: '#718096',
            tabIconSelected: '#667eea',
        },
        dark: {
            text: '#e2e8f0',
            background: '#1a3b7e',
            tint: '#7f9cf5',
            icon: '#a0aec0',
            tabIconDefault: '#a0aec0',
            tabIconSelected: '#7f9cf5',
        },
    },

    assets: {
        icon: './assets/brands/brand-b/icon.png',
        splash: './assets/brands/brand-b/splash-icon.png',
        favicon: './assets/brands/brand-b/favicon.png',
        adaptiveIcon: {
            foreground: './assets/brands/brand-b/android-icon-foreground.png',
            background: './assets/brands/brand-b/android-icon-background.png',
            monochrome: './assets/brands/brand-b/android-icon-monochrome.png',
        },
    },

    urls: {
        website: 'https://zenflow.example.com',
        privacy: 'https://zenflow.example.com/privacy',
        terms: 'https://zenflow.example.com/terms',
        support: 'https://zenflow.example.com/support',
    },
};
