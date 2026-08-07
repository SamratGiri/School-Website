---
name: Academic Excellence
colors:
  surface: "#fcf9f8"
  surface-dim: "#dcd9d9"
  surface-bright: "#fcf9f8"
  surface-container-lowest: "#ffffff"
  surface-container-low: "#f6f3f2"
  surface-container: "#f0eded"
  surface-container-high: "#eae7e7"
  surface-container-highest: "#e5e2e1"
  on-surface: "#1c1b1b"
  on-surface-variant: "#44474f"
  inverse-surface: "#313030"
  inverse-on-surface: "#f3f0ef"
  outline: "#747780"
  outline-variant: "#c4c6d0"
  surface-tint: "#445f8c"
  primary: "#000e27"
  on-primary: "#ffffff"
  primary-container: "#00234e"
  on-primary-container: "#728bbc"
  inverse-primary: "#adc7fb"
  secondary: "#b8101f"
  on-secondary: "#ffffff"
  secondary-container: "#dc3034"
  on-secondary-container: "#fffbff"
  tertiary: "#0d0f0f"
  on-tertiary: "#ffffff"
  tertiary-container: "#222424"
  on-tertiary-container: "#8a8b8b"
  error: "#ba1a1a"
  on-error: "#ffffff"
  error-container: "#ffdad6"
  on-error-container: "#93000a"
  primary-fixed: "#d7e3ff"
  primary-fixed-dim: "#adc7fb"
  on-primary-fixed: "#001b3e"
  on-primary-fixed-variant: "#2c4773"
  secondary-fixed: "#ffdad7"
  secondary-fixed-dim: "#ffb3ad"
  on-secondary-fixed: "#410004"
  on-secondary-fixed-variant: "#930013"
  tertiary-fixed: "#e2e2e2"
  tertiary-fixed-dim: "#c6c6c7"
  on-tertiary-fixed: "#1a1c1c"
  on-tertiary-fixed-variant: "#454747"
  background: "#fcf9f8"
  on-background: "#1c1b1b"
  surface-variant: "#e5e2e1"
typography:
  display-hero:
    fontFamily: Hanken Grotesk
    fontSize: 64px
    fontWeight: "800"
    lineHeight: 72px
    letterSpacing: -0.02em
  display-hero-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 40px
    fontWeight: "800"
    lineHeight: 48px
  headline-quote:
    fontFamily: Libre Caslon Text
    fontSize: 32px
    fontWeight: "400"
    lineHeight: 44px
  headline-section:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: "700"
    lineHeight: 32px
    letterSpacing: 0.05em
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: "400"
    lineHeight: 28px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 24px
  label-caps:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: "600"
    lineHeight: 16px
    letterSpacing: 0.1em
  nav-link:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: "500"
    lineHeight: 20px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 120px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

This design system is built upon a foundation of **Corporate Modernism** with an **Institutional** core. It is designed to evoke a sense of prestige, heritage, and global perspective while maintaining a contemporary, high-fidelity digital presence.


The aesthetic balances the weight of a traditional academic institution with the cleanliness of modern SaaS interfaces. It utilizes expansive whitespace to allow high-quality photography and mission-critical messaging to breathe. Key visual hallmarks include structured grid alignments, sharp contrast between editorial-style serif headings and functional sans-serif UI, and a "Eagle" brand identity that anchors the visual hierarchy. The target audience includes prospective families, current students, and global faculty who value reliability and a forward-thinking educational environment.

## Colors

The color palette is rooted in a traditional "Ivy League" aesthetic, updated with high-saturation digital values.

- **Primary (Navy):** Used for navigation backgrounds, footers, and primary headings. It represents stability and authority.
- **Secondary (Red):** Used as an accent for call-to-actions, status indicators, and eagle-branded elements. It injects energy and institutional pride.
- **Surface Tones:** A tiered approach to neutrals. Pure white (#FFFFFF) is used for main content areas, while the tertiary light grey (#F4F4F4) is used to distinguish editorial sections like mission statements or secondary backgrounds.
- **Text Hierarchy:** Deep charcoal (#1A1A1A) for body text to ensure maximum readability, avoiding pure black to reduce eye strain.

## Typography

The typography strategy employs a dual-typeface system to bridge the gap between "Traditional Editorial" and "Modern Utility."

- **Headlines & Display:** Hanken Grotesk is the primary voice for structural navigation and bold hero statements. Its geometric clarity provides a professional, modern finish.
- **Editorial & Narrative:** Libre Caslon Text is reserved for mission statements, quotes, and long-form storytelling. It introduces warmth, intellect, and institutional history.
- **Scale:** Use `display-hero` for primary landing pages with tight letter spacing. Use `headline-quote` specifically for the mission/vision block, often paired with an accent secondary color.

## Layout & Spacing

This design system utilizes a **12-column fixed grid** for desktop and a **4-column fluid grid** for mobile.

- **Sectioning:** Large vertical gaps (`section-gap`) are used to separate major content areas (e.g., Hero to Mission, Gallery to Footer). This creates a rhythmic "breathing room" essential for high-end institutional sites.
- **Grid Logic:** Content should generally be centered within a 1280px container. Hero elements and image galleries may break the container to bleed edge-to-edge for a more immersive feel.
- **Reflow:** On tablet, the 12-column grid collapses to 8 columns. Images in the gallery transition from a 3-column layout to a 2-column or 1-column stack on mobile to maintain detail.

## Elevation & Depth

Hierarchy is established through **Tonal Layering** and **Subtle Outlines** rather than aggressive shadows.

- **Base Layer:** The primary canvas is flat white.
- **Elevated Containers:** Use very subtle, low-opacity shadows (4% opacity, 12px blur) only for interactive card components or floating headers to denote "pick-up" states.
- **Functional Borders:** Use 1px borders in Light Grey (#E5E5E5) to separate list items or grid cells, maintaining a clean, structured appearance without adding visual weight.
- **Video Overlays:** For video players or image captions, use a 40% Navy (#00234E) overlay with a backdrop blur (8px) to ensure text legibility while maintaining context.

## Shapes

The shape language is **Soft (0.25rem)**, leaning toward a precise, architectural feel.

- **Standard Elements:** Buttons, input fields, and small cards use a 4px corner radius. This is enough to feel modern and accessible without appearing "playful" or overly consumer-focused.
- **Pill Exceptions:** Interactive control elements, such as "Admissions" or "Academics" toggle buttons in the hero, use a fully rounded (pill) shape to distinguish them from structural content.
- **Images:** Strictly rectangular or 4px rounded corners. Do not use circular crops except for small faculty avatars.

## Components

- **Primary Buttons:** Solid Navy (#00234E) with white text. High-contrast, 48px height, Hanken Grotesk Medium.
- **Secondary/Hero Buttons:** Ghost style (transparent background) with 2px white or navy borders. Used for secondary actions in the hero section.
- **Mission Block:** Centered layout on a Tertiary (#F4F4F4) background. Uses `headline-quote` for the text and large, low-opacity Serif quotation marks as decorative background elements.
- **Image Gallery:** A masonry or tight-grid layout with no gutters. Use "What's New" or social media tags as small, Navy-pill overlays in the corner of images.
- **Global Navigation:** A two-tier header. The top utility bar (Navy) contains contact info and quick links. The main nav bar (White) contains the primary menu with Navy text and Red hover states.
- **Footer:** High-contrast Navy background. Uses clear vertical columns for Contact, Quick Links, and Logo. All text in white or light-grey sub-text.
