import { BrandConfig } from '../brand-config.types';

/**
 * Brand C Configuration
 * Example: Tech startup brand
 */
export const brandC: BrandConfig = {
    id: 'brand-c',
    name: 'TechFlow',
    displayName: 'TechFlow - Innovation Hub',
    slug: 'techflow-app',
    scheme: 'techflow',
    version: '1.0.0',
    description: 'Your innovation companion',

    ios: {
        bundleIdentifier: 'com.yourcompany.techflow',
        supportsTablet: true,
    },
    android: {
        package: 'com.yourcompany.techflow',
        versionCode: 1,
    },

    colors: {
        light: {
            text: '#1a202c',
            background: '#ffffff',
            tint: '#10b981',
            icon: '#6b7280',
            tabIconDefault: '#6b7280',
            tabIconSelected: '#10b981',
        },
        dark: {
            text: '#f9fafb',
            background: '#111827',
            tint: '#34d399',
            icon: '#9ca3af',
            tabIconDefault: '#9ca3af',
            tabIconSelected: '#34d399',
        },
    },

    assets: {
        icon: './assets/brands/brand-c/icon.png',
        splash: './assets/brands/brand-c/splash-icon.png',
        favicon: './assets/brands/brand-c/favicon.png',
        adaptiveIcon: {
            foreground: './assets/brands/brand-c/android-icon-foreground.png',
            background: './assets/brands/brand-c/android-icon-background.png',
            monochrome: './assets/brands/brand-c/android-icon-monochrome.png',
        },
    },

    urls: {
        website: 'https://techflow.example.com',
        privacy: 'https://techflow.example.com/privacy',
        terms: 'https://techflow.example.com/terms',
        support: 'https://techflow.example.com/support',
    },
};
