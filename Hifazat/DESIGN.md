---
name: Hifazat AI Micro-Insurance
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#45464d'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#00687a'
  on-secondary: '#ffffff'
  secondary-container: '#57dffe'
  on-secondary-container: '#006172'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#07006c'
  on-tertiary-container: '#7073ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#acedff'
  secondary-fixed-dim: '#4cd7f6'
  on-secondary-fixed: '#001f26'
  on-secondary-fixed-variant: '#004e5c'
  tertiary-fixed: '#e1e0ff'
  tertiary-fixed-dim: '#c0c1ff'
  on-tertiary-fixed: '#07006c'
  on-tertiary-fixed-variant: '#2f2ebe'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display-lg:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Manrope
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-margin-mobile: 16px
  container-margin-desktop: 48px
  gutter: 24px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style
The design system for this platform prioritizes trust through structural stability and innovation through dynamic visual cues. The brand personality is "The Agile Guardian"—reliable enough to handle insurance, yet fast enough to negotiate in real-time.

The style is **Corporate Modern with Kinetic Depth**. It utilizes a clean, professional foundation (minimalist grid and whitespace) but punctuates it with "AI-driven" moments: subtle background glows, kinetic gradients on interactive elements, and soft glassmorphism for overlays. The UI should feel lightweight, transparent, and effortlessly intelligent.

## Colors
This design system uses a sophisticated palette built on contrast and light.

*   **Primary (Slate Navy):** Used for core branding, headers, and primary navigation to establish authority and grounding.
*   **Secondary (Electric Cyan):** The "AI Action" color. Used for real-time negotiation status, positive triggers, and primary CTA accents.
*   **Tertiary (Electric Indigo):** Used for data visualization and secondary interactive states to represent the depth of the AI's logic.
*   **Backgrounds:** A crisp "Off-White" (#F8FAFC) serves as the canvas, preventing the clinical feel of pure white while maintaining high legibility.
*   **Dynamic Accents:** Use subtle radial gradients (15% opacity) of Cyan and Indigo in the corners of containers to suggest the "presence" of the AI engine.

## Typography
Manrope is used exclusively to maintain a cohesive, modern technical feel. 

Headlines utilize tighter letter-spacing and heavier weights to project confidence. Body text uses the regular weight with generous line-height for maximum readability during complex document reviews. Labels and "AI Status" tags use semi-bold weights and slightly increased letter-spacing to distinguish them from standard prose. For mobile, headline sizes scale down to prevent awkward word breaks in the narrow insurance-detail views.

## Layout & Spacing
The layout follows a **Fluid-Fixed Hybrid**. Content is housed in a centered container with a maximum width of 1280px for desktop, while the background elements (glows and gradients) bleed to the edges of the viewport.

A strict 8px grid system governs all internal spacing.
*   **Desktop:** 12-column grid, 24px gutters, 48px side margins.
*   **Mobile:** 4-column grid, 16px gutters, 16px side margins.

Use "Stack" spacing (vertical rhythm) to group related insurance clauses. Large gaps (48px+) should be used to separate the "User Input" sections from "AI Negotiation" feedback areas to give the interface room to breathe.

## Elevation & Depth
Depth in this design system is created through **Tonal Stacking and Diffusion**.

1.  **Level 0 (Base):** The #F8FAFC neutral background.
2.  **Level 1 (Cards):** Pure white surfaces with a very soft, 1px border (#E2E8F0) and no shadow. This creates a "flat-modern" look.
3.  **Level 2 (Active Negotiation):** Elements currently being processed by the AI use a soft backdrop blur (12px) and a subtle Cyan outer glow (spread 4px, opacity 10%) instead of a traditional drop shadow.
4.  **Level 3 (Modals/Overlays):** High-contrast Slate Navy backgrounds or pure white with a deep, ultra-diffused shadow (Blur: 32px, Opacity: 5%, Color: Primary).

## Shapes
Following the "Round Eight" philosophy, the shape language is approachable but professional.

*   **Standard Components:** Buttons, Input Fields, and Chips use a 0.5rem (8px) radius.
*   **Large Containers:** Feature cards and main content blocks use `rounded-lg` (16px) to feel distinct from interactive elements.
*   **Visual Interest:** Occasional use of `rounded-xl` (24px) for decorative AI-insight bubbles or celebratory "Policy Issued" states.

## Components
Consistent component behavior ensures the micro-insurance experience feels safe.

*   **Buttons:** Primary buttons use a solid Slate Navy background. When "Active/Negotiating," they transition to a Cyan-to-Indigo linear gradient.
*   **Input Fields:** Clean, white fills with an 8px radius. On focus, the border transitions from light gray to the Secondary Cyan with a 2px outer glow.
*   **Status Chips:** Use "Pill" shapes. Negotiation status (e.g., "Analyzing Risk") should use a subtle pulse animation with a Cyan tint.
*   **Policy Cards:** White background, 16px radius, subtle 1px border. The "Price" or "Premium" should be highlighted using the Primary Slate Navy for clarity.
*   **Negotiation Bar:** A persistent bottom-sheet or side-bar component that uses a Glassmorphic effect (backdrop-blur) to show real-time AI logic updates without obscuring the main policy view.
*   **Progress Indicators:** Use thin, high-contrast lines with a Secondary Cyan "glow" head to represent real-time data movement.