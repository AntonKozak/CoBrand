# Multi-Brand Setup Guide

This project supports building multiple branded apps from a single codebase.

Can publish them as separate apps ?
Yes—this guide describes a standard “single codebase → many branded apps” approach for Expo, and you can publish them as separate apps.

Can you publish as different apps in App Store / Play Store?

Yes, if each brand has its own:

iOS bundle identifier (e.g. com.company.fitpro vs com.company.zenflow)

Android package name (e.g. com.company.fitpro vs com.company.zenflow)

Separate store listings (name, icon, screenshots, etc.)

That is exactly what the guide configures via per-brand config + app.config.js + EAS profiles.
## Quick Start

### Development

Run the app with a specific brand:

```bash
# Brand A (FitPro)
npm run start:brand-a
npm run ios:brand-a
npm run android:brand-a

# Brand B (ZenFlow)
npm run start:brand-b
npm run ios:brand-b
npm run android:brand-b
```

### Building for Production

Using EAS Build:

```bash
# Preview builds
eas build --profile brand-a-preview --platform ios
eas build --profile brand-b-preview --platform android

# Production builds
eas build --profile brand-a-production --platform all
eas build --profile brand-b-production --platform all
```

## Architecture

### Brand Configuration

Brands are defined in `config/brands/`:

```typescript
config/
├── brand-config.types.ts   # TypeScript interfaces
├── brand-config.ts          # Main config & brand registry
└── brands/
    ├── brand-a.ts          # FitPro configuration
    └── brand-b.ts          # ZenFlow configuration
```

Each brand configuration includes:
- **App Identity**: name, slug, bundle IDs
- **Colors**: light/dark theme colors
- **Assets**: icons, splash screens, favicons
- **URLs**: website, privacy policy, support

### Dynamic Configuration

The `app.config.js` reads the `EXPO_PUBLIC_BRAND` environment variable and generates the appropriate Expo configuration:

```javascript
// Automatically selects brand config
EXPO_PUBLIC_BRAND=brand-a npm run ios
```

### Theme System

The theme system (`constants/theme.ts`) dynamically loads colors from the active brand:

```typescript
import { getActiveBrand } from '@/config/brand-config';
const brandConfig = getActiveBrand();
export const Colors = brandConfig.colors;
```

## Adding a New Brand

### 1. Create Brand Configuration

Create `config/brands/brand-c.ts`:

```typescript
import { BrandConfig } from '../brand-config.types';

export const brandC: BrandConfig = {
  id: 'brand-c',
  name: 'MyBrand',
  displayName: 'MyBrand - Tagline',
  slug: 'mybrand-app',
  scheme: 'mybrand',
  version: '1.0.0',
  description: 'Your description',
  
  ios: {
    bundleIdentifier: 'com.yourcompany.mybrand',
    supportsTablet: true,
  },
  android: {
    package: 'com.yourcompany.mybrand',
    versionCode: 1,
  },
  
  colors: {
    light: { /* your colors */ },
    dark: { /* your colors */ },
  },
  
  assets: {
    icon: './assets/brands/brand-c/icon.png',
    // ... other assets
  },
  
  urls: { /* your URLs */ },
};
```

### 2. Register the Brand

Add to `config/brand-config.ts`:

```typescript
import { brandC } from './brands/brand-c';

const brands: Record<string, BrandConfig> = {
  'brand-a': brandA,
  'brand-b': brandB,
  'brand-c': brandC,  // Add here
};
```

### 3. Create Brand Assets

Create directory `assets/brands/brand-c/` with:
- `icon.png` (1024x1024)
- `splash-icon.png` (200x200+)
- `favicon.png` (48x48+)
- `android-icon-foreground.png` (512x512)
- `android-icon-background.png` (512x512)
- `android-icon-monochrome.png` (512x512)

See `assets/brands/README.md` for detailed specifications.

### 4. Add Build Scripts

Update `package.json`:

```json
{
  "scripts": {
    "start:brand-c": "cross-env EXPO_PUBLIC_BRAND=brand-c expo start",
    "ios:brand-c": "cross-env EXPO_PUBLIC_BRAND=brand-c expo start --ios",
    "android:brand-c": "cross-env EXPO_PUBLIC_BRAND=brand-c expo start --android"
  }
}
```

### 5. Add EAS Build Profile

Update `eas.json`:

```json
{
  "build": {
    "brand-c-preview": {
      "extends": "preview",
      "env": { "EXPO_PUBLIC_BRAND": "brand-c" }
    },
    "brand-c-production": {
      "extends": "production",
      "env": { "EXPO_PUBLIC_BRAND": "brand-c" }
    }
  }
}
```

## Brand-Specific Features

### Accessing Brand Config in Code

```typescript
import { getActiveBrand } from '@/config/brand-config';

export function MyComponent() {
  const brand = getActiveBrand();
  
  return (
    <ThemedView>
      <ThemedText>Welcome to {brand.name}!</ThemedText>
      <ThemedText>Visit: {brand.urls.website}</ThemedText>
    </ThemedView>
  );
}
```

### Using Brand Colors

Colors are automatically applied via themed components:

```typescript
import { ThemedView, ThemedText } from '@/components';

// Automatically uses active brand's colors
<ThemedView>
  <ThemedText type="title">Title</ThemedText>
</ThemedView>
```

### Brand-Specific Logic

```typescript
import Constants from 'expo-constants';

const brandId = Constants.expoConfig?.extra?.brandId;

if (brandId === 'brand-a') {
  // Brand A specific feature
}
```

## Updating All Brands

When you modify the codebase, all brands are automatically updated since they share the same code. Only brand-specific configurations (colors, assets, names) differ.

To test all brands:

```bash
# Test Brand A
npm run start:brand-a

# Test Brand B  
npm run start:brand-b

# Build all brands for testing
eas build --profile brand-a-preview --platform all
eas build --profile brand-b-preview --platform all
```

## Deployment

Each brand is deployed as a separate app with its own:
- App Store / Play Store listing
- Bundle identifier / Package name
- Icons and branding
- App name

But they share:
- Codebase
- Features
- Updates (via OTA if using Expo Updates)

## Best Practices

1. **Keep brand configs separate**: Don't hardcode brand-specific values in components
2. **Use themed components**: Always use `ThemedView`, `ThemedText` for consistent styling
3. **Test all brands**: Before release, test each brand configuration
4. **Version consistently**: Keep version numbers in sync or use semantic versioning per brand
5. **Asset quality**: Ensure all brands have high-quality assets
6. **Documentation**: Document brand-specific features or differences

## Troubleshooting

### Brand not found error
- Check `EXPO_PUBLIC_BRAND` environment variable is set correctly
- Verify brand ID exists in `config/brand-config.ts`

### Wrong colors showing
- Clear cache: `expo start -c`
- Rebuild: `npm run prebuild:brand-a`

### Assets not loading
- Check asset paths in brand config match actual file locations
- Ensure assets exist in `assets/brands/your-brand/`

## Environment Variables

- `EXPO_PUBLIC_BRAND`: Selects active brand (e.g., `brand-a`, `brand-b`)
- Set via npm scripts or directly: `EXPO_PUBLIC_BRAND=brand-a npm start`
