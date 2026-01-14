/**
 * Dynamic Expo Config
 * Generates app.json configuration based on the active brand
 * Set EXPO_PUBLIC_BRAND environment variable to select brand
 */

// Use require with path resolution for TypeScript files in development
const path = require('path');

// Import brand config - Expo's Metro bundler handles TypeScript
let getActiveBrand;
try {
    // Try to load from built version first
    const brandConfig = require('./config/brand-config');
    getActiveBrand = brandConfig.getActiveBrand;
} catch (error) {
    // Fallback: provide a default implementation
    console.warn('Could not load brand config, using defaults');
    getActiveBrand = () => ({
        id: 'brand-a',
        name: 'FitPro',
        displayName: 'FitPro - Premium Fitness',
        slug: 'fitpro-app',
        scheme: 'fitpro',
        version: '1.0.0',
        ios: { bundleIdentifier: 'com.yourcompany.fitpro', supportsTablet: true },
        android: { package: 'com.yourcompany.fitpro', versionCode: 1 },
        colors: {
            light: { text: '#1a1a1a', background: '#ffffff', tint: '#ff6b35', icon: '#666666', tabIconDefault: '#666666', tabIconSelected: '#ff6b35' },
            dark: { text: '#f5f5f5', background: '#121212', tint: '#ff8555', icon: '#aaaaaa', tabIconDefault: '#aaaaaa', tabIconSelected: '#ff8555' }
        },
        assets: {
            icon: './assets/images/icon.png',
            splash: './assets/images/splash-icon.png',
            favicon: './assets/images/favicon.png',
            adaptiveIcon: {
                foreground: './assets/images/android-icon-foreground.png',
                background: './assets/images/android-icon-background.png',
                monochrome: './assets/images/android-icon-monochrome.png'
            }
        },
        urls: {}
    });
}

module.exports = () => {
    const brand = getActiveBrand();

    console.log(`🎨 Building for brand: ${brand.name} (${brand.id})`);

    return {
        expo: {
            name: brand.displayName,
            slug: brand.slug,
            version: brand.version,
            orientation: 'portrait',
            icon: brand.assets.icon,
            scheme: brand.scheme,
            userInterfaceStyle: 'automatic',
            newArchEnabled: true,

            ios: {
                supportsTablet: brand.ios.supportsTablet,
                bundleIdentifier: brand.ios.bundleIdentifier,
            },

            android: {
                package: brand.android.package,
                versionCode: brand.android.versionCode,
                adaptiveIcon: {
                    backgroundColor: brand.colors.light.background,
                    foregroundImage: brand.assets.adaptiveIcon.foreground,
                    backgroundImage: brand.assets.adaptiveIcon.background,
                    monochromeImage: brand.assets.adaptiveIcon.monochrome,
                },
                edgeToEdgeEnabled: true,
                predictiveBackGestureEnabled: false,
            },

            web: {
                output: 'static',
                favicon: brand.assets.favicon,
            },

            plugins: [
                'expo-router',
                [
                    'expo-splash-screen',
                    {
                        image: brand.assets.splash,
                        imageWidth: 200,
                        resizeMode: 'contain',
                        backgroundColor: brand.colors.light.background,
                        dark: {
                            backgroundColor: brand.colors.dark.background,
                        },
                    },
                ],
            ],

            experiments: {
                typedRoutes: true,
                reactCompiler: true,
            },

            extra: {
                brandId: brand.id,
                brandName: brand.name,
                brandUrls: brand.urls,
            },
        },
    };
};
