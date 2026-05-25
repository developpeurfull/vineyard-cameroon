# Sacred Sanctuary Design System

### 1. Overview & Creative North Star
**Creative North Star: The Modern Liturgy**
Sacred Sanctuary is a design system that marries the timeless, weighted tradition of theological depth with the airy, radical hospitality of modern community. It rejects the "corporate church" aesthetic in favor of a high-end editorial experience. By utilizing intentional asymmetry, overlapping imagery, and a sophisticated interplay of deep plums and warm ambers, the system creates a digital space that feels both grounded and transcendent.

### 2. Colors
The palette is built upon a foundation of "Fidelity" to the brand's primary purple, accented by golden ambers that evoke candlelight and sacred warmth.

*   **Primary & Secondary:** The deep Primary (`#431076`) provides authority and depth, while the Secondary Gold (`#755B00`) is reserved for moments of "divine" emphasis—italicized headers, key icons, and highlight borders.
*   **The "No-Line" Rule:** Sectioning is achieved through shifts in surface containers (e.g., transitioning from `surface` to `surface-container-low`) rather than 1px dividers. This maintains an expansive, fluid feel.
*   **Surface Hierarchy & Nesting:** Use `surface-container-lowest` for cards sitting on top of `surface-container-low` sections to create subtle, organic lift without relying on heavy shadows.
*   **The "Glass & Gradient" Rule:** Navigation and floating UI elements must utilize `glass-nav` (80% opacity with 12px blur) to maintain a connection to the content beneath.
*   **Signature Textures:** A noise/grain overlay at 3% opacity is applied to hero sections to provide a tactile, paper-like quality.

### 3. Typography
The system uses a high-contrast pairing: **Noto Serif** for headers to convey history and character, and **Inter** for body text to ensure modern readability.

*   **Typography Scale:**
    *   **Display (80px / 5rem):** Extrabold Noto Serif for Hero statements.
    *   **Headline 1 (60px / 3.75rem):** Bold Noto Serif for section titles.
    *   **Headline 2 (36px / 2.25rem):** Bold Noto Serif for card headings.
    *   **Body Large (20px / 1.25rem):** Light Inter for introductory copy.
    *   **Body (16px / 1rem):** Regular Inter for general content.
    *   **Label (14px / 0.875rem):** Semibold Inter for buttons and tags.

The typographic rhythm is intentionally spacious (line-height: 1.6+) to allow "theology to breathe."

### 4. Elevation & Depth
Depth is created through "Tonal Layering" and the strategic use of blurred shadows.

*   **The Layering Principle:** Rather than traditional Z-index elevations, use color nesting. A `primary-container` block should sit directly on a `surface` background to create a "punched-out" effect.
*   **Ambient Shadows:** Based on the extracted properties, use four distinct levels:
    *   `shadow-sm`: Subtle definition for small inputs.
    *   `shadow-lg`: Standard for featured cards.
    *   `shadow-xl`: For primary interactive components (e.g., the Latest Message block).
    *   `shadow-2xl`: Reserved for hero imagery and overlapping elements to create dramatic "stacking" depth.
*   **Glassmorphism:** Navigation uses `backdrop-filter: blur(12px)` with a tinted background (`rgba(255, 247, 255, 0.8)`) to create a sense of ethereal presence.

### 5. Components
*   **Buttons:** Primary buttons are `rounded-lg` (8px) with bold weights. High-emphasis buttons use the `primary` fill, while secondary actions use `outline-variant` with a leading icon.
*   **Bento Grid Cards:** Media-rich components should use the "Bento" layout—varying aspect ratios (4:5, 16:9, 1:1) within a unified 6-unit gap grid.
*   **Audio/Media Player:** High-end minimalist UI. Uses a thin track (`h-1`) with a prominent, round play button (`w-12 h-12`) and monospaced time stamps for a technical but clean aesthetic.
*   **Input Fields:** Ghost-style inputs with `primary-container` backgrounds and no borders, focusing on the "No-Line" philosophy.

### 6. Do's and Don'ts
**Do:**
*   Use italicized serif accents for emotional keywords (e.g., *Sanctuary*).
*   Overlap images across section boundaries to break the grid.
*   Use `secondary-container` (Amber) as a "progress" or "active" indicator.

**Don't:**
*   Use sharp corners (`rounded-0`); the system requires the softness of `rounded-lg` or `rounded-2xl`.
*   Use standard black text; always use `on-surface` (`#1E1A21`) for better tonal harmony.
*   Over-rely on shadows; let background color shifts do the heavy lifting of sectioning.   