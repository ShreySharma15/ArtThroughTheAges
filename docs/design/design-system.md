# Design System & Visual Guidelines: Art Through the Ages

## 1. Aesthetic Philosophy: "Digital Museum & Sacred Archive"
The interface evokes a prestigious, dimly-lit museum gallery where precious antiquities emerge from deep charcoal basalt stone under warm, focused curatorial spotlights.

### What to Embrace:
- **Restrained Editorial Luxury:** Clean borders, generous breathing room, precise museum plaques with inventory numbers.
- **Antique Gold & Bronze Accents:** Hairline borders (`border-amber-500/20`), golden Roman numerals, subtle radial light leaks.
- **Dynamic Chronology:** Seamless transition from BCE millennia to modern CE centuries.
- **Tactile Feedback:** Subtle audio chimes, smooth camera tweens, hover states that mimic touching museum glass.

### What to Avoid:
- Generic SaaS buttons with bright purple/cyan gradients.
- Heavy frosted glass or generic bubbly cards.
- Annoying auto-playing loud music.
- Distracting bouncing or spinning particles.

---

## 2. Color Palette (HSL & Hex)

| Token | Hex | Tailwind Utility | Visual Application |
|---|---|---|---|
| `charcoal-base` | `#08080A` | `bg-[#08080A]` | Primary gallery background (infinite dark gallery) |
| `charcoal-surface` | `#111114` | `bg-[#111114]` | Elevated artifact pedestals, plaques, drawers |
| `charcoal-elevated` | `#19191E` | `bg-[#19191E]` | Hover states, active modal backdrops |
| `parchment-primary` | `#F4EFE6` | `text-[#F4EFE6]` | Primary titles, dates, hero headlines |
| `parchment-muted` | `#C8BFAF` | `text-[#C8BFAF]` | Body editorial copy, curatorial descriptions |
| `gold-antique` | `#D4AF37` | `text-[#D4AF37]`, `border-[#D4AF37]` | Primary accents, active era indicators, timeline rail |
| `gold-burnished` | `#B8860B` | `text-[#B8860B]` | Subtitles, Sanskrit terms, inventory codes |
| `bronze-patina` | `#8C6239` | `border-[#8C6239]` | Hotspot marker rings, secondary borders |
| `terracotta-red` | `#A0402C` | `text-[#A0402C]` | Indus Valley / brick accent highlights |

---

## 3. Typography Hierarchy

### Display (Headings & Era Titles)
- **Primary:** `Cinzel` (Google Fonts, serif, classical Roman proportions)
  - Hero Display: `text-6xl` to `text-8xl`, tracking-widest, uppercase
  - Era Titles: `text-3xl` to `text-5xl`, font-light
- **Secondary Display:** `Cormorant Garamond` (Google Fonts, italic & light weights)
  - Philosophical quotes, Sanskrit transliterations, subtitle callouts

### Body & Editorial
- **Primary:** `Inter` (Google Fonts, sans-serif)
  - Curatorial text: `text-sm` to `text-base`, leading-relaxed, tracking-normal
  - Accession data & specs: `text-xs`, uppercase, tracking-wider, font-mono (`JetBrains Mono` or tabular numerals)
