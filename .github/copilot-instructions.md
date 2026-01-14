# CoBrandExpo - Copilot Instructions

## Project Overview
This is an Expo 54 + React Native app with **multi-brand support** using file-based routing via Expo Router 6, TypeScript (strict mode), React 19, and React Native's new architecture. Multiple branded apps are built from the same codebase with different themes, names, and assets.

## Multi-Brand Architecture

### Brand System
- **Brand configurations**: Defined in [config/brands/](../config/brands/) directory
- **Active brand selection**: Set via `EXPO_PUBLIC_BRAND` environment variable (e.g., `brand-a`, `brand-b`)
- **Dynamic config**: [app.config.js](../app.config.js) generates Expo config based on active brand
- **Brand registry**: [config/brand-config.ts](../config/brand-config.ts) manages all brands via `getActiveBrand()`

### Brand Structure
Each brand (`config/brands/brand-*.ts`) defines:
- App identity (name, slug, bundle IDs)
- Colors (light/dark themes)
- Assets (icons, splash screens)
- URLs (website, privacy, support)

### Running Specific Brands
```bash
# Development
npm run start:brand-a    # FitPro brand
npm run start:brand-b    # ZenFlow brand

# Platform specific
npm run ios:brand-a
npm run android:brand-b

# Production builds
eas build --profile brand-a-production
```

## Architecture & Key Concepts

### Routing (Expo Router v6)
- **File-based routing**: Files in `app/` directory define routes automatically
- **Tab navigation**: `app/(tabs)/` defines tab-based screens (index, explore)
- **Modals**: Use `Stack.Screen` with `presentation: 'modal'` (see [app/_layout.tsx](../app/_layout.tsx))
- **Navigation anchor**: Set `unstable_settings = { anchor: '(tabs)' }` in root layout to anchor navigation to tabs
- **Path aliases**: Use `@/*` for imports (maps to project root via tsconfig)

### Theming System
- **Centralized colors**: Define in [constants/theme.ts](../constants/theme.ts) with `Colors.light` and `Colors.dark`
- **Themed components**: Wrap native components with `Themed*` wrappers that accept `lightColor`/`darkColor` props:
  - `ThemedView` - View with background color
  - `ThemedText` - Text with type variants (`default`, `title`, `subtitle`, `link`, `defaultSemiBold`)
- **Custom theme access**: Use `useThemeColor({ light, dark }, colorName)` hook to get color for current scheme
- **Color scheme detection**: `useColorScheme()` hook returns `'light' | 'dark' | null`

### Component Patterns

#### Themed Component Example
```tsx
// Always use ThemedView/ThemedText for automatic theme support
<ThemedView style={styles.container}>
  <ThemedText type="title">My Title</ThemedText>
</ThemedView>
```

#### Platform-Specific Overrides
- Use `Platform.select()` for platform-specific values (see [constants/theme.ts](../constants/theme.ts) for Fonts example)
- For icons: `IconSymbol` abstracts SF Symbols (iOS) → Material Icons (Android/Web) mapping in [components/ui/icon-symbol.tsx](../components/ui/icon-symbol.tsx)

#### iOS Haptics
- Wrap tab buttons with `HapticTab` component to add haptic feedback on iOS
- Check `process.env.EXPO_OS === 'ios'` before calling Haptics API

### Animation with Reanimated
- This project uses **react-native-reanimated 4.1** and **react-native-worklets**
- **Web-style animation objects** (see [components/hello-wave.tsx](../components/hello-wave.tsx)): Pass animation config directly to `style` prop:
  ```tsx
  style={{ animationName: { '50%': { transform: [{ rotate: '25deg' }] } }, animationDuration: '300ms' }}
  ```
- This is NOT standard React Native - it's Reanimated's web-compatible syntax

## Development Workflow

### Running the App
- **Start dev server**: `npm start` or `npx expo start`
- **Platform launchers**: `npm run ios` / `npm run android` / `npm run web`
- **Reset starter code**: `npm run reset-project` (moves app/ to app-example/)

### Code Quality
- **Linting**: ESLint with `eslint-config-expo` - run `npm run lint`
- **TypeScript**: Strict mode enabled with path aliases (`@/*`)

### Debugging
- Open dev menu: **iOS**: `cmd+d`, **Android**: `cmd+m`, **Web**: F12
- Use React DevTools for component inspection

## Critical Conventions

1. **Always use path aliases**: Import with `@/` prefix (e.g., `@/components/themed-text`)
2. **Brand-aware development**: Use `getActiveBrand()` to access current brand config, never hardcode brand-specific values
3. **Themed components only**: Always use `ThemedView`/`ThemedText` to ensure brand colors apply correctly
4. **Expo Router navigation**: Use `<Link href="/modal">` for navigation, not `useNavigation()` directly
5. **New Architecture**: Project has `newArchEnabled: true` - be aware of potential compatibility issues with older libraries
6. **React 19**: This project uses React 19 (latest) - some older React patterns may not work
7. **Typed routes enabled**: Routes are type-checked via `experiments.typedRoutes`

## Adding New Brands

1. Create `config/brands/brand-name.ts` with full `BrandConfig`
2. Register in `config/brand-config.ts` brands registry
3. Add assets to `assets/brands/brand-name/` (see [assets/brands/README.md](../assets/brands/README.md))
4. Add npm scripts: `start:brand-name`, `ios:brand-name`, `android:brand-name`
5. Add EAS build profiles in [eas.json](../eas.json)

See [MULTI_BRAND_GUIDE.md](../MULTI_BRAND_GUIDE.md) for detailed instructions.

## Common Patterns to Follow

- **Collapsible sections**: Use `Collapsible` component with IconSymbol chevron that rotates
- **Parallax headers**: Use `ParallaxScrollView` for animated header effects (see `app/(tabs)/index.tsx`)
- **Icon mapping**: When adding icons, add SF Symbol → Material Icon mapping to [components/ui/icon-symbol.tsx](../components/ui/icon-symbol.tsx)
- **External links**: Use `ExternalLink` component wrapper

## File Organization
- `app/` - Routing (screens/layouts)
- `components/` - Reusable components (Themed*, UI components)
- `constants/` - Theme colors, fonts, shared constants
- `hooks/` - Custom React hooks (theming, color scheme)
- `assets/images/` - Static image assets
- `scripts/` - Development scripts (reset-project)
