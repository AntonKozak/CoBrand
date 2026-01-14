# CoBrandExpo - Multi-Brand Mobile App

A production-ready Expo app that supports multiple branded versions from a single codebase. Build and deploy different apps with unique themes, names, and assets while maintaining one shared codebase.

## 🎯 Features

- ✅ **Multi-brand support** - Multiple branded apps from one codebase
- ✅ **Dynamic theming** - Brand-specific colors and styling
- ✅ **Unified builds** - Update all brands simultaneously
- ✅ **Expo Router 6** - File-based routing with typed routes
- ✅ **React 19** - Latest React with new architecture
- ✅ **TypeScript** - Full type safety in strict mode
- ✅ **Cross-platform** - iOS, Android, and Web support

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Run with Specific Brand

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

### Development Commands

```bash
npm start              # Start with default brand
npm run lint           # Run ESLint
npm run reset-project  # Reset to blank template
```

## 🏗️ Multi-Brand Architecture

This project uses an advanced multi-brand system that allows you to:

1. **Share code** across all branded apps
2. **Customize** themes, colors, names, and assets per brand
3. **Build separately** for each brand with unique bundle IDs
4. **Update once** and deploy to all brands

### How It Works

```
┌─────────────────────────────────────┐
│   Shared Codebase (app/, components/)│
└──────────────┬──────────────────────┘
               │
       ┌───────┴───────┐
       │               │
┌──────▼──────┐ ┌─────▼───────┐
│  Brand A    │ │  Brand B    │
│  (FitPro)   │ │  (ZenFlow)  │
│             │ │             │
│ • Colors    │ │ • Colors    │
│ • Assets    │ │ • Assets    │
│ • Name      │ │ • Name      │
│ • Bundle ID │ │ • Bundle ID │
└─────────────┘ └─────────────┘
```

**Key Components:**
- `config/brands/` - Brand configurations (colors, names, IDs)
- `app.config.js` - Dynamic Expo config generation
- `constants/theme.ts` - Brand-aware theme system
- `assets/brands/` - Brand-specific icons and images

**Learn more:** See [MULTI_BRAND_GUIDE.md](MULTI_BRAND_GUIDE.md) for complete documentation.

## 📦 Building for Production

### Using EAS Build

```bash
# Preview builds
eas build --profile brand-a-preview --platform ios
eas build --profile brand-b-preview --platform android

# Production builds
eas build --profile brand-a-production --platform all
eas build --profile brand-b-production --platform all
```

### Build Profiles

Each brand has dedicated build profiles in `eas.json`:
- `brand-a-preview` / `brand-a-production`
- `brand-b-preview` / `brand-b-production`

## 🎨 Adding a New Brand

```bash
# 1. Create configuration
touch config/brands/brand-c.ts

# 2. Add assets
mkdir -p assets/brands/brand-c

# 3. Register brand
# Edit config/brand-config.ts

# 4. Add scripts
# Edit package.json
```

**Full guide:** [MULTI_BRAND_GUIDE.md](MULTI_BRAND_GUIDE.md#adding-a-new-brand)

## 📁 Project Structure

```
CoBrandExpo/
├── app/                      # Expo Router screens
│   ├── (tabs)/              # Tab navigation
│   ├── _layout.tsx          # Root layout
│   └── modal.tsx            # Modal screen
├── components/              # Reusable components
│   ├── themed-view.tsx      # Brand-aware View
│   ├── themed-text.tsx      # Brand-aware Text
│   └── ui/                  # UI components
├── config/                  # Brand configurations
│   ├── brand-config.ts      # Brand registry
│   ├── brand-config.types.ts
│   └── brands/
│       ├── brand-a.ts       # FitPro config
│       └── brand-b.ts       # ZenFlow config
├── constants/               # Theme and constants
│   └── theme.ts            # Dynamic theme system
├── assets/
│   └── brands/             # Brand-specific assets
│       ├── brand-a/
│       └── brand-b/
├── app.config.js           # Dynamic Expo config
└── eas.json                # EAS Build profiles
```

## 🛠️ Tech Stack

- **Framework**: Expo 54 (SDK 54)
- **UI**: React Native 0.81.5 + React 19
- **Routing**: Expo Router 6 (file-based)
- **Language**: TypeScript 5.9 (strict mode)
- **Animation**: React Native Reanimated 4.1
- **Navigation**: React Navigation 7
- **Build**: EAS Build
- **Arch**: New Architecture enabled

## 📚 Documentation

- [Multi-Brand Guide](MULTI_BRAND_GUIDE.md) - Complete multi-brand setup
- [Copilot Instructions](.github/copilot-instructions.md) - AI coding guidelines
- [Assets Guide](assets/brands/README.md) - Asset specifications
- [Expo Documentation](https://docs.expo.dev/)

## 🎯 Use Cases

Perfect for:
- White-label apps for multiple clients
- B2B SaaS with customer-branded mobile apps
- Franchise apps with location-specific branding
- Multiple product brands under one company
- A/B testing with different brands

## 🤝 Contributing

When contributing, ensure:
1. Code works for all brands
2. Use themed components (`ThemedView`, `ThemedText`)
3. Don't hardcode brand-specific values
4. Test with multiple brands before committing
5. Update documentation if adding new features
