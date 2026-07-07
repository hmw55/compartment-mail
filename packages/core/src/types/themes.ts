/**
 * Supported design system font families for open-source cross-platform compatibility.
 * Desktop uses standard native system fonts: mobile falls back gracefully.
 */

export type AppFontFamily = 'system' | 'sans' | 'serif' | 'mono' | 'dyslexic';

/**
 * Defines the complete custom color signature for specific compartment section.
 * This handles multi-zone color-coding architectures
 */
export interface CompartmentStyleConfig {
    // Hex or Tailwingn class mapping for the primary dashboard tile / sidebar header icon background
    primaryBackground: string;
    // High-constrast text/icon color to lay over the primary background
    primaryForeground: string;
    // Subtle tint color for inner sidebar panels, menu hovers, or active tab indicators
    accentTint: string;
    // Subtle edge borders separating email item blocks inside this section
    borderHighlight: string;
}

/**
 * Extends high-level Context Group to support dynamic typegraphy and color-coding.
 */
export interface ContextGroup {
    id: string;
    name: string;
    description?: string;
    unreadCount: number;
    // Active typeography choice for this specific section
    fontFamily: AppFontFamily;
    // Custom structural colors (e.g., Brown for Context A, Green for Context B, etc.)
    theme: CompartmentStyleConfig;
}