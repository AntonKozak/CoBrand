import { BrandConfig } from '../brand-config.types';

/**
 * Brand A Configuration
 * Example: Premium fitness brand
 */
export const brandA: BrandConfig = {
    id: 'brand-a',
    name: 'FitPro',
    displayName: 'FitPro - Premium Fitness',
    slug: 'fitpro-app',
    scheme: 'fitpro',
    version: '1.0.0',
    description: 'Your premium fitness companion',

    ios: {
        bundleIdentifier: 'com.yourcompany.fitpro',
        supportsTablet: true,
    },
    android: {
        package: 'com.yourcompany.fitpro',
        versionCode: 1,
    },

    colors: {
        light: {
            text: '#e21111',
            background: '#27bd2f',
            tint: '#ff6b35',
            icon: '#666666',
            tabIconDefault: '#666666',
            tabIconSelected: '#ff6b35',
        },
        dark: {
            text: '#f5f5f5',
            background: '#9ea53c',
            tint: '#ff8555',
            icon: '#aaaaaa',
            tabIconDefault: '#aaaaaa',
            tabIconSelected: '#ff8555',
        },
    },

    assets: {
        icon: './assets/brands/brand-a/icon.png',
        splash: './assets/brands/brand-a/splash-icon.png',
        favicon: './assets/brands/brand-a/favicon.png',
        adaptiveIcon: {
            foreground: './assets/brands/brand-a/android-icon-foreground.png',
            background: './assets/brands/brand-a/android-icon-background.png',
            monochrome: './assets/brands/brand-a/android-icon-monochrome.png',
        },
    },

    urls: {
        website: 'https://fitpro.example.com',
        privacy: 'https://fitpro.example.com/privacy',
        terms: 'https://fitpro.example.com/terms',
        support: 'https://fitpro.example.com/support',
    },
};
