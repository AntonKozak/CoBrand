# Brand Assets

This directory contains brand-specific assets for the multi-brand app.

## Structure

Each brand should have its own subdirectory with the following assets:

```
assets/brands/
├── brand-a/
│   ├── icon.png (1024x1024)
│   ├── splash-icon.png (200x200 or larger)
│   ├── favicon.png (48x48 or larger)
│   ├── android-icon-foreground.png (512x512)
│   ├── android-icon-background.png (512x512)
│   └── android-icon-monochrome.png (512x512)
└── brand-b/
    └── (same structure)
```

## Asset Requirements

### icon.png (App Icon)
- **Size**: 1024x1024px
- **Format**: PNG with transparency
- **Purpose**: Main app icon for iOS and Android

### splash-icon.png (Splash Screen)
- **Size**: 200x200px or larger (square)
- **Format**: PNG with transparency
- **Purpose**: Logo shown during app launch

### favicon.png (Web)
- **Size**: 48x48px or larger
- **Format**: PNG
- **Purpose**: Browser tab icon for web version

### Android Adaptive Icons

#### android-icon-foreground.png
- **Size**: 512x512px
- **Format**: PNG with transparency
- **Safe zone**: 432x432px centered (foreground content)
- **Purpose**: Foreground layer of adaptive icon

#### android-icon-background.png
- **Size**: 512x512px
- **Format**: PNG (can be transparent or solid)
- **Purpose**: Background layer of adaptive icon

#### android-icon-monochrome.png
- **Size**: 512x512px
- **Format**: PNG with transparency, single color
- **Purpose**: Used for themed icons on Android 13+

## Creating New Brand Assets

1. Create a new directory: `assets/brands/your-brand-name/`
2. Add all required assets following the specifications above
3. Update the brand configuration in `config/brands/your-brand.ts`
4. Point the `assets` configuration to your new directory

## Design Tips

- Keep splash icons simple and centered
- Ensure good contrast for both light/dark backgrounds
- Test adaptive icons with different shapes (circle, squircle, rounded square)
- Use vector graphics and export at high resolution for best quality
- Consider cultural and accessibility aspects for international brands

## Placeholder Assets

The current directories contain placeholder references. Replace these with actual branded assets before building for production.

To generate icons quickly, you can use:
- [Figma](https://figma.com) - Design tool
- [App Icon Generator](https://www.appicon.co/) - Online tool
- [Expo Icon Generator](https://github.com/expo/expo-cli/tree/main/packages/expo-cli) - CLI tool
