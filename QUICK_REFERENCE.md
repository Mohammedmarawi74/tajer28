# 🎨 Al-Tajer Digital - Quick Reference Card

## Color Palette (Quick Access)

### Primary Colors
```
🎨 Background:      #FFFFFF (White)
🎨 Background Alt:  #F8FAFC (Light Gray)
🎨 Accent:          #2563EB (Electric Blue)
🎨 Headlines:       #0F172A (Charcoal Black)
🎨 Body Text:       #4B5563 (Dark Gray)
```

### Accent Colors
```
✅ Mint Green:      #10B981 (Success/Tags)
🔮 Soft Purple:     #A855F7 (Premium/Features)
🟠 Warm Orange:     #F97316 (Alerts/Important)
🔵 Sky Blue:        #0EA5E9 (Info)
```

---

## Typography (Arabic Fonts)

### Font Stack
```
Primary:   Cairo (Headlines)
Secondary: Tajawal (Body Text)
Accent:    Almarai (Tags/Labels)
```

### Sizes & Weights
```
Main Title:    Cairo Bold 700,    48-56px,  #0F172A
Subtitle:      Cairo SemiBold 600, 24-28px,  #2563EB
Body:          Tajawal Regular 400, 16-18px, #4B5563
Tags:          Almarai Medium 500, 12-14px,  #FFFFFF
Footer:        Tajawal Light 300,  11-12px,  #94A3B8
```

### Line Heights
```
Headlines: 1.2 - 1.3
Body:      1.6 - 1.8
Tags:      1.4
```

---

## UI Elements

### Cards
```
Border Radius: 25-35px
Background:    #FFFFFF
Shadow:        0 4px 24px rgba(15, 23, 42, 0.06)
Border:        1px solid rgba(37, 99, 235, 0.08)
Padding:       32-48px
```

### Buttons (Pill-Shaped)
```
Border Radius: 9999px
Padding:       14px 32px
Font:          Cairo Bold 16px
Background:    #2563EB
Color:         #FFFFFF
Shadow:        0 4px 16px rgba(37, 99, 235, 0.24)
```

### Tags & Badges
```
Border Radius: 9999px
Padding:       6px 16px
Font:          Almarai Medium 12px
Background:    Variable (Mint/Purple/Orange)
Color:         #FFFFFF
```

### Icons
```
Style:  Minimalist line (1.5px stroke)
Color:  #4B5563 or section accent
Size:   24-32px
```

---

## Layout & Spacing

### Grid
```
Columns:  12-column
Margins:  48-64px (desktop), 24-32px (mobile)
Gutters:  24px
```

### White Space
```
Section Padding: 64-96px vertical
Card Gaps:       32px
Element Spacing: 16-24px
```

### Alignment (RTL)
```
Text:       Right-aligned
Cards:      Centered with margins
Images:     Full-bleed or rounded corners
Navigation: Right-to-left
```

---

## Gradients

### Background Accents (5-10% opacity)
```
Hero:   linear-gradient(135deg, #F8FAFC 0%, #FFFFFF 100%)
Accent: linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)
Mint:   linear-gradient(135deg, #10B981 0%, #059669 100%)
```

---

## Shadows

```
Soft (Cards):   0 4px 24px rgba(15, 23, 42, 0.06)
Medium (Hover): 0 8px 32px rgba(15, 23, 42, 0.12)
Strong (Buttons): 0 4px 16px rgba(37, 99, 235, 0.24)
Glow (Active):  0 0 24px rgba(37, 99, 235, 0.32)
```

---

## Slide Structure Template

```
┌────────────────────────────────────┐
│ [Logo]                    [Tag]    │
│                                    │
│   ┌──────────────────────────┐    │
│   │  [Gradient Background]   │    │
│   │                          │    │
│   │  Title (Cairo Bold)      │    │
│   │  Subtitle (Cairo Semi)   │    │
│   │  Description (Tajawal)   │    │
│   │                          │    │
│   │  [Button - Pill]         │    │
│   │                          │    │
│   │  [Social Proof/Features] │    │
│   └──────────────────────────┘    │
│                                    │
│         ●────○────○────○          │
│                                    │
│ [Footer: منصة المستثمر] [Website] │
└────────────────────────────────────┘
```

---

## Canva Canvas Sizes

```
Instagram Square:    1080 x 1080px
Instagram Portrait:  1080 x 1350px
Presentation:        1920 x 1080px
Story/Reel:          1080 x 1920px
LinkedIn:            1200 x 627px
```

---

## Export Settings

```
Format:     PNG (transparent if needed)
Quality:    High (300 DPI print, 72 DPI web)
Pages:      All slides separate or combined PDF
Color:      RGB for digital, CMYK for print
```

---

## Checklist for Each Slide

- [ ] White/light gray background applied
- [ ] Subtle gradient overlay (corner, 5% opacity)
- [ ] Logo placed (top-right or top-left)
- [ ] Tag/badge in opposite corner
- [ ] Card container created (rounded 25-35px)
- [ ] Headline added (Cairo Bold, Charcoal)
- [ ] Subtitle added (Cairo SemiBold, Electric Blue)
- [ ] Body text added (Tajawal Regular, Dark Gray)
- [ ] Pill-shaped button/CTA inserted
- [ ] Minimalist icons added (line style)
- [ ] Soft shadow applied to cards
- [ ] Pagination dots at bottom
- [ ] RTL alignment verified
- [ ] Footer bar with branding

---

## Quick CSS Snippets

### Card Shadow
```css
box-shadow: 0 4px 24px rgba(15, 23, 42, 0.06);
```

### Pill Button
```css
border-radius: 9999px;
padding: 14px 32px;
background: #2563EB;
```

### Gradient Background
```css
background: linear-gradient(135deg, #F8FAFC 0%, #FFFFFF 100%);
```

### Text Gradient (for special effects)
```css
background: linear-gradient(135deg, #2563EB 0%, #7C3AED 100%);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
```

---

## Brand Elements

### Logo Usage
- Primary: Full color on white/light backgrounds
- Monochrome: White version for dark backgrounds
- Icon only: For small spaces (favicon, avatars)

### Tag Styles
```
Success:  Mint Green gradient   (#10B981 → #059669)
Premium:  Purple gradient       (#A855F7 → #9333EA)
Alert:    Orange gradient       (#F97316 → #EA580C)
Info:     Blue gradient         (#2563EB → #1D4ED8)
```

---

## Contact & Resources

- **Design Guide:** `AL_TAJER_CAROUSEL_DESIGN_GUIDE.md`
- **HTML Mockup:** `carousel-mockup.html` (open in browser)
- **Brand:** Al-Tajer Digital | التاجر الرقمي

---

**Version:** 1.0 | **Last Updated:** 2025
