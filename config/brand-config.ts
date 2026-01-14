import { BrandConfig } from './brand-config.types';
import { brandA } from './brands/brand-a';
import { brandB } from './brands/brand-b';
import { brandC } from './brands/brand-c';

/**
 * Brand Registry
 * Add new brands here
 */
const brands: Record<string, BrandConfig> = {
    'brand-a': brandA,
    'brand-b': brandB,
    'brand-c': brandC,
};

/**
 * Get the active brand configuration
 * Reads from EXPO_PUBLIC_BRAND environment variable
 */
export function getActiveBrand(): BrandConfig {
    const brandId = process.env.EXPO_PUBLIC_BRAND || 'brand-a';

    if (!brands[brandId]) {
        console.warn(`Brand "${brandId}" not found, falling back to brand-a`);
        return brands['brand-a'];
    }

    return brands[brandId];
}

/**
 * Get all available brands
 */
export function getAllBrands(): BrandConfig[] {
    return Object.values(brands);
}

/**
 * Get brand by ID
 */
export function getBrand(brandId: string): BrandConfig | undefined {
    return brands[brandId];
}

export * from './brand-config.types';
export { brandA, brandB, brandC };

