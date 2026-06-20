# Homepage Design Specification

**Project:** Lumière Aesthetic Clinic — Premium Medical Aesthetic Clinic Demo  
**Page:** `/` (Homepage)  
**Direction:** Modern Medical Premium (Concept B) + Editorial headline layer  
**Version:** 1.0  
**Status:** Build-ready specification for developers  
**Primary language:** Bahasa Indonesia  

---

## Document purpose

This specification defines **exact layout, component, visual, typography, photography, CTA, and responsive behavior** for every homepage section. It consolidates:

- PRD
- Brand Strategy
- Design Language
- Homepage Structure
- Component Guidelines
- Photography Guidelines
- Content Strategy
- Conversion Strategy
- Approved UX Architecture
- Wireframe (Concept B hybrid)
- Art Direction

**Developers:** Implement mobile-first. Use tokens below. Do not invent new patterns without updating this document.

---

## Table of contents

1. [Global design tokens](#1-global-design-tokens)
2. [Global chrome](#2-global-chrome)
3. [Section 01 — Hero](#3-section-01--hero)
4. [Section 02 — Trust Bar](#4-section-02--trust-bar)
5. [Section 03 — Why Choose Us](#5-section-03--why-choose-us)
6. [Section 04 — Doctors](#6-section-04--doctors)
7. [Section 05 — Treatments](#7-section-05--treatments)
8. [Section 06 — Results](#8-section-06--results)
9. [Section 07 — Testimonials](#9-section-07--testimonials)
10. [Section 08 — FAQ](#10-section-08--faq)
11. [Section 09 — Conversion Band](#11-section-09--conversion-band)
12. [Footer](#12-footer)
13. [Global responsive rules](#13-global-responsive-rules)
14. [Motion specification](#14-motion-specification)
15. [Accessibility requirements](#15-accessibility-requirements)
16. [Analytics & tracking hooks](#16-analytics--tracking-hooks)

---

## 1. Global design tokens

### 1.1 Color tokens

| Token | Hex | Usage |
|---|---|---|
| `color-bg-page` | `#F7F4EF` | Page background (Warm Ivory) |
| `color-bg-elevated` | `#FFFFFF` | Cards, header (scroll), form fields |
| `color-bg-band` | `#DCCAB8` at 12% opacity | Trust bar optional wash |
| `color-text-primary` | `#2B211C` | Headlines, primary buttons, primary labels |
| `color-text-secondary` | `#8D8D8D` | Body secondary, metadata, captions |
| `color-accent` | `#BFA184` | Icons, eyebrow rules, focus accents — **never body text** |
| `color-border` | `#EAE6E1` | Card borders, dividers, input borders |
| `color-btn-primary-bg` | `#2B211C` | Primary CTA fill |
| `color-btn-primary-text` | `#FFFFFF` | Primary CTA label |
| `color-btn-secondary-border` | `#2B211C` | Secondary CTA outline |

### 1.2 Typography tokens

| Token | Font | Desktop | Mobile | Line height | Weight |
|---|---|---|---|---|---|
| `font-display` | Cormorant Garamond | — | — | — | 500–600 |
| `font-body` | Inter | — | — | — | 400, 500, 600 |
| `text-h1` | display | 64px | 36px | 1.1 / 1.15 | 600 |
| `text-h2` | display | 48px | 28px | 1.15 / 1.2 | 600 |
| `text-h3` | body | 28px | 22px | 1.3 | 600 |
| `text-subhead` | body | 22px | 18px | 1.45 | 400 |
| `text-body-lg` | body | 18px | 16px | 1.6 | 400 |
| `text-body` | body | 16px | 16px | 1.6 | 400 |
| `text-small` | body | 14px | 14px | 1.5 | 400–500 |
| `text-eyebrow` | body | 12px | 12px | 1.4 | 600, letter-spacing 0.08em |

**Rules:** Serif display on H1 and H2 only. All body, buttons, labels, nav = Inter.

### 1.3 Spacing tokens (8px base)

`8 · 16 · 24 · 32 · 48 · 64 · 96 · 128`

| Token | Value |
|---|---|
| `section-padding-mobile` | 64px top/bottom |
| `section-padding-tablet` | 80px top/bottom |
| `section-padding-desktop` | 96px top/bottom |
| `section-padding-desktop-lg` | 128px top/bottom (Conversion Band only) |
| `container-max` | 1280px |
| `container-padding-mobile` | 24px horizontal |
| `container-padding-desktop` | 48px horizontal |
| `content-max-read` | 680px |

### 1.4 Radius tokens

| Token | Value | Usage |
|---|---|---|
| `radius-sm` | 16px | Buttons, inputs, small cards |
| `radius-md` | 24px | Standard cards |
| `radius-lg` | 32px | Featured doctor card (optional) |

### 1.5 Grid tokens

| Breakpoint | Columns | Gutter | Range |
|---|---|---|---|
| Mobile | 4 | 16px | 320–767px |
| Tablet | 8 | 24px | 768–1023px |
| Desktop | 12 | 32px | 1024px+ |

### 1.6 Component size tokens

| Element | Min height | Touch target |
|---|---|---|
| Button sm | 40px | 44×44px |
| Button md | 48px | 48×48px |
| Button lg | 56px | 56×56px |
| Input field | 56px | 56px |
| Nav link hit area | — | 44×44px min |

### 1.7 Shadow tokens

Default: **none** on cards. Use `1px solid color-border` only.

| Token | Value | Usage |
|---|---|---|
| `shadow-btn-hover` | `0 4px 12px rgba(43,33,28,0.08)` | Primary button hover only |

---

## 2. Global chrome

Global elements persist across all homepage sections.

---

### 2.1 Site Header (`Header`)

#### Layout

| Property | Mobile | Desktop |
|---|---|---|
| Structure | Flex row, space-between, align center | Same |
| Height | 64px default → 56px on scroll | 72px default → 64px on scroll |
| Position | Sticky top, z-index 50 | Same |
| Width | 100%, inside full viewport | Container max 1280px centered |

**Zones (left → right):**
1. Logo (links to `/`)
2. Desktop nav cluster (hidden mobile)
3. Primary CTA button (always visible)
4. Hamburger trigger (mobile only)

#### Components

- `Header`
- `Navbar` (desktop)
- `MobileMenu` (full-screen slide-over)
- `Button` variant=`primary` size=`sm` (mobile header) / `md` (desktop header)
- `Logo`

#### Visual treatment

- **Default (top of page):** Background transparent OR `color-bg-page` with bottom border `1px color-border` at 0% opacity transitioning on scroll
- **Scrolled (>32px):** Background `color-bg-elevated`, bottom border `1px color-border`, subtle transition 250ms ease-out
- No drop shadow on header

#### Typography

- Nav links: Inter 14px/16px, weight 500, `color-text-primary`
- Active/hover: underline offset 4px OR bottom border 2px `color-accent`
- Header CTA label: **「Jadwalkan Konsultasi」**

#### Photography

None.

#### CTA placement

- **Primary:** Header right — `Button` primary, scrolls to `#konsultasi`
- **No secondary CTA in header**

#### Responsive behavior

| Breakpoint | Behavior |
|---|---|
| Mobile | Hide nav links. Show logo + compact primary button (size sm, min-width 120px, label may shorten to 「Konsultasi」 if <360px) + menu icon |
| Tablet | Same as mobile OR show condensed nav (team decision: **same as mobile until 1024px**) |
| Desktop | Full horizontal nav: Perawatan · Dokter · Hasil · Tentang · Kontak + primary CTA md |

**Mobile menu (`MobileMenu`):**
- Full viewport overlay, background `color-bg-elevated`
- Nav links stacked, 48px row height
- Primary CTA full-width at bottom of menu
- Close icon top-right, 44×44px target

---

### 2.2 WhatsApp FAB (`WhatsAppButton`)

#### Layout

- Fixed position: bottom-right
- Offset: 16px from right; 16px from bottom (mobile) / 24px (desktop)
- z-index: 40 (below sticky bar when bar visible)

#### Components

- `WhatsAppButton` (floating action)
- Icon: Lucide `MessageCircle` or brand WA icon

#### Visual treatment

- Circle 56×56px mobile, 60×60px desktop
- Background: `#25D366` (WhatsApp brand green — exception to palette for channel recognition)
- Icon white, 24px
- Border: none; shadow `0 4px 16px rgba(0,0,0,0.12)`

#### Typography

None (icon-only). `aria-label`: 「Chat via WhatsApp」

#### Photography

None.

#### CTA placement

- Opens WhatsApp deep link with pre-filled ID message:
  `Halo, saya ingin menjadwalkan konsultasi di Lumière Aesthetic Clinic.`
- Track event: `whatsapp_click` source=`fab`

#### Responsive behavior

- When mobile sticky bar visible: FAB bottom offset = **80px** (above sticky bar)
- Desktop: always bottom-right 24px

---

### 2.3 Mobile Sticky CTA Bar (`StickyCTABar`)

#### Layout

- Fixed bottom, full width, z-index 45
- Height: 64px + safe-area-inset-bottom
- **Hidden on initial load; appears after user scrolls past hero (Intersection Observer on `#hero`)**

**Internal:** Flex row — primary button flex-1 + WA icon button 56px

#### Components

- `StickyCTABar`
- `Button` primary full-width
- `WhatsAppButton` compact (icon only)

#### Visual treatment

- Background `color-bg-elevated`
- Top border `1px color-border`
- Padding 8px 16px

#### Typography

- Primary label: 「Jadwalkan Konsultasi」 Inter 14px semibold

#### CTA placement

- Primary → scroll to `#konsultasi`
- WA icon → same deep link as FAB

#### Responsive behavior

| Breakpoint | Behavior |
|---|---|
| Mobile | Visible per scroll rule |
| Tablet | Visible per scroll rule |
| Desktop | **Hidden entirely** |

---

## 3. Section 01 — Hero

**Component name:** `HeroSection`  
**DOM id:** `hero`  
**Section index:** 1  

---

### Layout

| Property | Mobile | Tablet | Desktop |
|---|---|---|---|
| Section padding top | 32px (below header) | 48px | 64px |
| Section padding bottom | 48px | 64px | 96px |
| Grid | Single column stack | Single column | 12-col grid, 50/50 split |
| Copy column | Full width | max 680px centered optional | cols 1–6 |
| Image column | Full width, order after copy | Full width | cols 7–12 |

**Desktop grid:**
```
[ Copy block 50% ] [ Portrait image 50% ]
```

**Mobile stack order:**
1. Eyebrow
2. H1
3. Subhead
4. Primary CTA (full width)
5. Secondary CTA (full width)
6. Trust pills (horizontal scroll)
7. Hero image (60vh min-height, max 520px)

**Asymmetry rule:** This is the **only section** allowed to break strict symmetry on desktop (image may bleed to container right edge).

---

### Components

| Component | Variant / notes |
|---|---|
| `HeroSection` | Page section wrapper |
| `Container` | max 1280px |
| `SectionEyebrow` | Optional shared primitive |
| `Typography` | H1, subhead |
| `Button` | primary lg, secondary outline lg |
| `Badge` / trust pills | ×3, pill shape |
| `Image` | Next/Image, priority load, LCP candidate |

---

### Visual treatment

- Background: `color-bg-page` (no band)
- Copy block: no card wrapper; text directly on page ground
- Trust pills: background `color-bg-elevated`, border `1px color-border`, radius 999px (full pill), padding 8px 16px, inline-flex gap 8px
- Primary CTA: filled espresso, radius 16px, full width mobile
- Secondary CTA: outline espresso, 1px border, transparent bg
- Image: radius 24px on mobile (all corners); desktop radius 24px left corners only if bleeding right
- **No text overlay on image**

---

### Typography

| Element | Copy (ID locked) | Style |
|---|---|---|
| Eyebrow | Klinik Estetik Medis Premium | `text-eyebrow`, uppercase, `color-text-secondary` |
| H1 | Kecantikan Natural, Didukung Keahlian Medis | `text-h1`, `font-display`, `color-text-primary` |
| Subhead | Perawatan estetik personal dari tim medis berpengalaman — untuk kulit lebih sehat dan percaya diri, tanpa tampilan berlebihan. | `text-subhead`, `font-body`, max-width 540px |
| Trust pill labels | Dokter Bersertifikat · Hasil Natural · Konsultasi Personal | `text-small`, semibold |

**SEO:** Single H1 on page — this section only.

---

### Photography

| Property | Spec |
|---|---|
| Subject | Indonesian woman, age 28–40, natural skin, minimal makeup, soft confident expression |
| Wardrobe | Cream/white/beige neutral |
| Lighting | Soft natural window light, warm |
| Crop | 4:5 mobile, 3:4 desktop |
| Min source width | 2000px |
| Format | AVIF preferred, WebP fallback |
| LCP budget | <150KB optimized |
| Alt text | Wanita dengan kulit sehat di klinik estetik medis premium Lumière |
| Retouching | Minor exposure only; pores visible |

**Do not:** AI plastic skin, glamour flash, heavy makeup, stock salon mirror shots.

---

### CTA placement

| CTA | Type | Label | Action | Priority |
|---|---|---|---|---|
| Primary | Button primary lg | Jadwalkan Konsultasi | Smooth scroll to `#konsultasi` | 1 |
| Secondary | Button secondary lg | Chat WhatsApp | WA deep link | 2 |

**Gap between CTAs:** 12px mobile stacked; 16px desktop inline row (primary left, secondary right).

**Conversion gate A:** High-intent users convert here.

**Rule:** Max 1 filled primary button visible in hero viewport.

---

### Responsive behavior

| Breakpoint | Specific behavior |
|---|---|
| 320–767px | Stack layout; CTAs full width; pills horizontal scroll with `-webkit-overflow-scrolling: touch`; hide pill scrollbar visually |
| 768–1023px | Wider copy; image max-height 480px; CTAs may sit inline if width >640px |
| 1024px+ | 50/50 split; copy vertically centered; image min-height 560px; CTAs inline row |
| Reduced motion | No stagger animation; all elements instant visible |

---

## 4. Section 02 — Trust Bar

**Component name:** `TrustBar`  
**Section index:** 2  

---

### Layout

| Property | Mobile | Desktop |
|---|---|---|
| Section padding | 24px vertical | 32px vertical |
| Structure | Horizontal scroll row OR 2×2 grid if <400px | 4 equal columns |
| Item gap | 16px | 32px |
| Container | Full width inside container | Same |

---

### Components

- `TrustBar`
- `TrustBarItem` ×4
- `Icon` (Lucide outline, 24px)

---

### Visual treatment

- Background: `color-bg-band` OR top/bottom border only `1px color-border` on `color-bg-page`
- Items: no card boxes; icon + label inline or stacked center
- Icon color: `color-accent` or `color-text-primary` (pick one globally — **recommend `color-text-primary`**)
- **No statistics, no numbers, no star ratings**

---

### Typography

| Item | Label (ID locked) |
|---|---|
| 1 | Dokter Bersertifikat |
| 2 | Teknologi Medis Terkini |
| 3 | Rencana Perawatan Personal |
| 4 | Fokus Hasil Natural |

Style: `text-small`, semibold, centered, `color-text-primary`

---

### Photography

None.

---

### CTA placement

None in this section.

---

### Responsive behavior

| Breakpoint | Behavior |
|---|---|
| Mobile | Horizontal scroll snap optional; min item width 140px |
| Desktop | 4-col equal flex/grid |

---

## 5. Section 03 — Why Choose Us

**Component name:** `WhyChooseUsSection`  
**Section index:** 3  

---

### Layout

| Property | Mobile | Desktop |
|---|---|---|
| Section padding | 64px vertical | 96px vertical |
| Header block | Full width, left-aligned | max 680px left-aligned |
| Pillars grid | 1 column stack, gap 32px | 4 equal columns, gap 48px |
| Optional image | Hidden mobile OR below header | Split: header full width top, optional 16:9 image band below header (50% width left) — **MVP: no image, icon grid only** |

**Pillar cell structure:**
```
[ Icon 32px ]
[ Title H3 ]
[ Description 1 line ]
```

---

### Components

- `WhyChooseUsSection`
- `SectionHeader` (eyebrow + H2 + lead optional)
- `FeatureBlock` ×4
- `Icon`
- `Link` ghost → `/about`

---

### Visual treatment

- Background: `color-bg-page`
- Icons: outline, 32px, stroke 1.5px, `color-accent`
- No filled icon backgrounds
- Section bottom: text link 「Pelajari Pendekatan Kami →」

---

### Typography

| Element | Copy (ID locked) | Style |
|---|---|---|
| Eyebrow | Mengapa Lumière | `text-eyebrow` |
| H2 | Mengapa Pasien Mempercayai Kami | `text-h2` |
| Lead (optional) | Pendekatan medis yang mengutamakan keamanan, hasil natural, dan pengalaman premium. | `text-body-lg`, `color-text-secondary` |
| Pillar 1 title | Keahlian Medis | `text-h3` |
| Pillar 1 desc | Setiap perawatan dipimpin oleh tenaga medis berpengalaman. | `text-body` |
| Pillar 2 title | Hasil Natural | `text-h3` |
| Pillar 2 desc | Perbaikan yang mempercantik, bukan mengubah identitas wajah. | `text-body` |
| Pillar 3 title | Pengalaman Premium | `text-h3` |
| Pillar 3 desc | Kenyamanan terjaga dari konsultasi hingga follow-up. | `text-body` |
| Pillar 4 title | Perawatan Personal | `text-h3` |
| Pillar 4 desc | Rencana perawatan disesuaikan kondisi kulit dan tujuan Anda. | `text-body` |

---

### Photography

**MVP:** None (icon-only section).  
**Phase 2 optional:** Consultation moment 16:9, doctor + patient, warm, eye-level — placed above grid full-width max 720px height 360px.

---

### CTA placement

| CTA | Type | Label | Action |
|---|---|---|---|
| Tertiary | Text link | Pelajari Pendekatan Kami | `/about` |

No filled button in this section.

---

### Responsive behavior

| Breakpoint | Behavior |
|---|---|
| Mobile | 1-col stack; 32px gap |
| Tablet | 2×2 grid |
| Desktop | 4-col row |

---

## 6. Section 04 — Doctors

**Component name:** `DoctorsSection`  
**Section index:** 4  

---

### Layout

| Property | Mobile | Desktop |
|---|---|---|
| Section padding | 64px vertical | 96px vertical |
| Featured doctor | Full width stacked | 12-col: image cols 1–5, bio cols 6–12 |
| Supporting cards | 1 col stack | 3-col grid equal width |
| Featured image aspect | 3:4 | 3:4 |
| Supporting card image | 3:4 top 60% of card | Same |

**Structure:**
```
SectionHeader
FeaturedDoctorCard (1)
Grid: DoctorCard ×3
SectionFooter link → /doctors
```

---

### Components

- `DoctorsSection`
- `SectionHeader`
- `DoctorCard` variant=`featured`
- `DoctorCard` ×3
- `Button` ghost or `Link` → `/doctors`

---

### Visual treatment

- Card: `color-bg-elevated`, `1px color-border`, radius 24px, no shadow
- Featured card: larger padding 32px desktop / 24px mobile
- Photo: object-cover, top corners radius 24px (supporting) or full left column (featured)
- Credentials line: always visible, never behind hover
- Hover card: translateY -2px, border darkens to espresso 20% — no scale on card

---

### Typography

| Element | Copy pattern | Style |
|---|---|---|
| Eyebrow | Tim Medis Kami | `text-eyebrow` |
| H2 | Kenali Dokter Estetik Medis Kami | `text-h2` |
| Intro | Setiap perawatan dimulai dengan profesional medis yang memahami goals dan kondisi kulit Anda. | `text-body-lg` |
| Doctor name | e.g. dr. Amanda Putri, Sp.KK | `text-h3` or 20px semibold |
| Credentials | Spesialis Kulit & Kelamin · STR aktif | `text-small`, `color-text-secondary` |
| Specialization | Fokus: perawatan anti-aging & rejuvenation kulit | `text-body` |
| Philosophy (featured only) | 1 line max | `text-body`, italic optional |
| Link | Lihat Profil Lengkap → | `text-small` semibold |

**Data source:** `src/data/doctors.ts` — featured = first doctor.

---

### Photography

| Property | Spec |
|---|---|
| Subject | Indonesian aesthetic doctor, professional, approachable |
| Attire | White coat or professional neutral |
| Background | Clinic interior soft blur or neutral |
| Crop | 3:4 portrait |
| Expression | Soft professional, not influencer |
| Alt pattern | `[Nama dokter], [spesialisasi] di Lumière Aesthetic Clinic` |

---

### CTA placement

| CTA | Type | Label | Action |
|---|---|---|---|
| Per card | Text link | Lihat Profil Lengkap | `/doctors/[slug]` |
| Section | Text link or ghost button | Lihat Semua Dokter | `/doctors` |

No filled primary in section body (trust section).

---

### Responsive behavior

| Breakpoint | Behavior |
|---|---|
| Mobile | Featured stacked photo→bio; 3 cards stacked |
| Tablet | Featured side-by-side if ≥768px; 2+1 card grid |
| Desktop | Featured 5/7 split; 3 cards row |

---

## 7. Section 05 — Treatments

**Component name:** `TreatmentsSection`  
**Section index:** 5  

---

### Layout

| Property | Mobile | Desktop |
|---|---|---|
| Section padding | 64px vertical | 96px vertical |
| Grid | 1 column | 3 columns × 2 rows (6 cards) |
| Card gap | 24px | 32px |
| Card height | Equal height rows enforced | Same |

**Card internal order (concern-first):**
1. Optional image 4:5 top (MVP: optional — can be text-only cards)
2. Concern headline (dominant)
3. Treatment name (secondary)
4. Benefit line
5. Text link

---

### Components

- `TreatmentsSection`
- `SectionHeader`
- `TreatmentCard` ×6
- `Grid`

---

### Visual treatment

- Card: elevated white, border, radius 24px, padding 24px (32px desktop)
- If image present: top edge radius 24px, image height 160px crop
- Concern headline color: `color-text-primary`
- Treatment name: `color-text-secondary`, 14px
- Link: semibold + arrow icon →

---

### Typography

| Element | Copy (ID locked) | Style |
|---|---|---|
| Eyebrow | Perawatan Kami | `text-eyebrow` |
| H2 | Solusi untuk Setiap Kebutuhan Kulit | `text-h2` |
| Intro | Jelaskan concern Anda — tim medis kami akan merekomendasikan perawatan yang tepat. | `text-body-lg` |

**Card copy pattern:**

| # | Concern (dominant) | Treatment | Link |
|---|---|---|---|
| 1 | Redakan jerawat aktif & bekasnya | Perawatan Jerawat | `/treatments/acne-treatment` |
| 2 | Cerahkan kulit & samarkan flek | Perawatan Pigmentasi | `/treatments/pigmentation-treatment` |
| 3 | Cegah penuaan dini dengan natural | Anti-Aging | `/treatments/anti-aging-treatment` |
| 4 | Perbaiki tekstur & kekencangan kulit | Laser & Rejuvenation | `/treatments/laser-treatment` |
| 5 | Hydration & glow dari within | Skin Booster | `/treatments/skin-booster` |
| 6 | Enhancement natural & proporsional | Injectables | `/treatments/botox` |

Benefit line: 1 sentence max, `text-body`, 2 lines clamp.

---

### Photography

**MVP:** Text-first cards without images preferred for performance.  
**If image used:** Close healthy skin or calm treatment room — never needles, never graphic. Crop 4:5, alt describes concern not device.

---

### CTA placement

| CTA | Type | Label | Action |
|---|---|---|---|
| Per card | Text link | Pelajari Perawatan | treatment URL |
| Section inline (optional) | Text | Tidak yakin perawatan mana? Jadwalkan konsultasi → | scroll `#konsultasi` |

No filled button required mid-section.

---

### Responsive behavior

| Breakpoint | Behavior |
|---|---|
| Mobile | 1 col |
| Tablet | 2 col |
| Desktop | 3 col |

---

## 8. Section 06 — Results

**Component name:** `ResultsSection`  
**Section index:** 6  

---

### Layout

| Property | Mobile | Desktop |
|---|---|---|
| Section padding | 64px vertical | 96px vertical |
| Filter row | Horizontal scroll chips | Inline chips left-aligned |
| Case grid | 1 col stack | 2×2 grid |
| Case internal | Before \| After side-by-side 50/50 | Same |
| Metadata row | Below images full width | Same |

---

### Components

- `ResultsSection`
- `SectionHeader`
- `FilterChip` ×4 (Jerawat, Pigmentasi, Anti-aging, Skin Booster)
- `BeforeAfterCard` ×4 (MVP static, no slider required)
- `Badge` labels for metadata
- `Link` → `/results`

**MVP filter behavior:** Client-side filter toggles visible cases OR static chips linking to `/results/[category]` — implement static first.

---

### Visual treatment

- Case container: border 1px, radius 16px, overflow hidden
- Before/after divider: 1px vertical `color-border` center
- Labels BEFORE / SESUDAH in `text-eyebrow` on each half top-left overlay **OR** below images (recommended for a11y: **below**, not overlay)
- Disclaimer microcopy below grid: `text-small`, `color-text-secondary`: *Hasil setiap individu bervariasi tergantung kondisi kulit.*

---

### Typography

| Element | Copy (ID locked) | Style |
|---|---|---|
| Eyebrow | Hasil Perawatan | `text-eyebrow` |
| H2 | Hasil Nyata, Secara Natural | `text-h2` |
| Intro | Lihat perbaikan kulit pasien melalui rencana perawatan personal dan evidence-based. | `text-body-lg` |
| Metadata | Concern · Treatment · Timeframe | `text-small`, semibold labels |

**Metadata example row:**  
`Jerawat aktif · Chemical Peeling + Skin Booster · 8 minggu`

---

### Photography

| Property | Spec |
|---|---|
| Pairs | Same angle, lighting, framing, expression |
| Realistic improvement | No dramatic transformation |
| Crop | 1:1 each half |
| Alt before | Kondisi kulit sebelum perawatan [concern] |
| Alt after | Hasil setelah perawatan [concern], [timeframe] |
| Source | Real or licensed demo only — **no AI before/after** |

---

### CTA placement

| CTA | Type | Label | Action |
|---|---|---|---|
| Section | Text link or secondary button | Lihat Semua Hasil | `/results` |
| Post-section inline | Text link | Konsultasi untuk rencana personal → | `#konsultasi` |

---

### Responsive behavior

| Breakpoint | Behavior |
|---|---|
| Mobile | 1 case per row; before/after side-by-side within case |
| Desktop | 2×2 grid |

---

## 9. Section 07 — Testimonials

**Component name:** `TestimonialsSection`  
**Section index:** 7  

---

### Layout

| Property | Mobile | Desktop |
|---|---|---|
| Section padding | 64px vertical | 96px vertical |
| Structure | Swipe carousel 1 visible | 3 equal columns |
| Card min height | Equal | Equal |

**Card structure:**
```
Quote text (max 3-4 lines)
Concern badge
Attribution: Initial + concern tag
```

---

### Components

- `TestimonialsSection`
- `SectionHeader`
- `TestimonialCard` ×3
- Carousel controls (mobile): prev/next 44px, manual only — **no autoplay default**

---

### Visual treatment

- Card: white, border, radius 24px, padding 24px
- Quote: `text-body-lg`, `color-text-primary`
- Concern badge: pill, border, `text-small`
- No star ratings
- Demo label (footer of section, optional): `text-small` muted — *Contoh pengalaman pasien untuk ilustrasi.*

---

### Typography

| Element | Copy (ID locked) | Style |
|---|---|---|
| Eyebrow | Cerita Pasien | `text-eyebrow` |
| H2 | Pengalaman Pasien Kami | `text-h2` |
| Intro | Bagaimana pasien kami menemukan kembali percaya diri melalui perawatan personal. | `text-body-lg` |
| Quote | 50–80 words max, conversational ID | `text-body-lg` |
| Attribution | R.A. · Perawatan Jerawat | `text-small` |

---

### Photography

Default: **no patient photos** (initials only).  
If photo used: must have consent; 48px circle avatar.

---

### CTA placement

None in section body.

---

### Responsive behavior

| Breakpoint | Behavior |
|---|---|
| Mobile | 1 card visible, swipe + dots |
| Desktop | 3-col static row |

---

## 10. Section 08 — FAQ

**Component name:** `FAQSection`  
**Section index:** 8  

---

### Layout

| Property | Mobile | Desktop |
|---|---|---|
| Section padding | 64px vertical | 96px vertical |
| Content width | 100% container | max 680px centered |
| Accordion | Single column | Single column centered |
| Desktop expansion | Single open item | Optional 2-column layout: **MVP single column only** |

**Accordion row:** 56px min header height, expand body padding 16px 0 24px.

---

### Components

- `FAQSection`
- `SectionHeader`
- `FAQItem` / Accordion ×6
- `Button` primary md inline after list

---

### Visual treatment

- Background: `color-bg-page`
- Row divider: bottom border `color-border` only — no boxed accordion
- Expand icon: chevron rotate 180deg, 250ms ease
- Expanded answer: `color-text-secondary` body text

---

### Typography

| Element | Copy (ID locked) |
|---|---|
| Eyebrow | Pertanyaan Umum |
| H2 | Jawaban untuk Pertanyaan Anda |
| Intro | Transparansi membantu Anda memutuskan dengan tenang. |

**Questions (ID locked):**

1. Apakah hasil perawatan akan terlihat natural?  
2. Apakah perawatan aman? Siapa yang melakukan?  
3. Bagaimana proses konsultasi pertama?  
4. Berapa lama recovery / downtime-nya?  
5. Bagaimana informasi biaya perawatan?  
6. Apakah saya harus konsultasi dulu sebelum perawatan?  

Answers: 2–4 sentences, plain Indonesian, no guaranteed results language.

Q5 answer must include: *Biaya dijelaskan secara transparan saat konsultasi, disesuaikan kondisi kulit dan rencana perawatan.*

---

### Photography

None.

---

### CTA placement

| CTA | Type | Label | Placement | Action |
|---|---|---|---|---|
| Primary | Button primary md | Jadwalkan Konsultasi | Below accordion, centered | scroll `#konsultasi` |

**Conversion gate B:** Post-objection clearance.

---

### Responsive behavior

| Breakpoint | Behavior |
|---|---|
| All | Single column; full-width accordion headers |
| Accordion | Single-expand on mobile; multi-expand optional desktop |

---

## 11. Section 09 — Conversion Band

**Component name:** `ConversionBandSection`  
**DOM id:** `konsultasi`  
**Section index:** 9  

---

### Layout

| Property | Mobile | Desktop |
|---|---|---|
| Section padding | 80px vertical | 128px vertical |
| Grid | Single column stack | 12-col: form 7 cols, sidebar 5 cols |
| Stack order mobile | H2 → reassurance → form → submit → WA alt → process steps → contact → map | — |

**Desktop zones:**
```
Left (7 cols):  H2 + reassurance + ContactForm
Right (5 cols): Numbered process 1-2-3 + contact details + map lazy
```

---

### Components

- `ConversionBandSection`
- `CTASection`
- `ContactForm`
- `Input` ×3
- `Button` submit primary lg
- `Button` secondary WA
- `MapEmbed` lazy
- Process step list (ordered list, custom styling)

---

### Visual treatment

- Background: optional subtle shift — `color-bg-elevated` full band OR ivory with top border 1px
- Form fields: white bg, border `color-border`, radius 16px, height 56px
- Focus: border `color-text-primary`, outline 2px offset accent
- Submit button: full width mobile, max 320px desktop
- Process steps: numbers in circles 32px, border accent, sans semibold

---

### Typography

| Element | Copy (ID locked) | Style |
|---|---|---|
| Eyebrow | Mulai Konsultasi | `text-eyebrow` |
| H2 | Mulai Perjalanan Perawatan Anda dengan Percaya Diri | `text-h2` |
| Reassurance | Konsultasi personal dengan tim medis kami — rekomendasi disesuaikan goals dan kondisi kulit Anda. | `text-body-lg` |
| Microcopy under form | Tanpa tekanan · Konsultasi informatif · Privasi dijaga | `text-small` |
| Response promise | Tim kami akan menghubungi Anda dalam 1×24 jam kerja. | `text-small`, semibold |
| Process step 1 | Isi formulir singkat | `text-body` |
| Process step 2 | Tim medis menghubungi Anda | `text-body` |
| Process step 3 | Konsultasi & rekomendasi personal | `text-body` |

**Form labels (visible, not placeholder-only):**
- Nama Lengkap
- Nomor WhatsApp
- Minat Perawatan (select or text)

**Submit label:** Kirim Permintaan Konsultasi  
**WA secondary label:** Chat via WhatsApp  

---

### Photography

None in form zone.  
Map: Google Maps embed, lazy load on intersection, static placeholder until interaction mobile optional.

---

### CTA placement

| CTA | Type | Priority | Action |
|---|---|---|---|
| Submit | Primary lg | 1 | Server action / form POST |
| WhatsApp | Secondary | 2 | WA deep link |
| Duplicate scroll targets | — | — | Header/sticky also anchor here |

**Conversion gate C:** Final high-intent capture.

---

### Responsive behavior

| Breakpoint | Behavior |
|---|---|
| Mobile | Form full width; map tap-to-load below contact |
| Desktop | 7/5 split; form left-aligned |

**Success state:** Replace form with warm success message + WA button + what to expect — no redirect required MVP.

---

## 12. Footer

**Component name:** `Footer`  

---

### Layout

4 columns desktop · 1–2 columns mobile stacked

| Col | Content |
|---|---|
| 1 | Logo + 2-line brand description |
| 2 | Perawatan links (top 4 treatments) |
| 3 | Perusahaan: Tentang, Dokter, Hasil, Blog (if exists) |
| 4 | Kontak: address, WA, email, hours |

Bottom bar: Privacy · Terms · © Lumière Aesthetic Clinic

---

### Components

- `Footer`
- `Logo`
- Link lists
- Social icons: Instagram, TikTok (optional YouTube)

---

### Visual treatment

- Background: `color-text-primary` (#2B211C) **OR** ivory with top border — **recommend dark footer for closure contrast**
- If dark footer: text `#FFFFFF` primary, `#DCCAB8` muted links
- Padding: 64px top, 32px bottom

---

### Typography

Inter 14px links, 16px brand blurb max 2 lines.

---

### Photography

None.

---

### CTA placement

- WhatsApp text link in contact column
- No filled button in footer MVP

---

### Responsive behavior

Mobile: accordion footer columns optional OR stack all 4 sections.

---

## 13. Global responsive rules

### Breakpoint summary

| Name | Range | Container padding | Section padding |
|---|---|---|---|
| Mobile | 320–767px | 24px | 64px |
| Tablet | 768–1023px | 32px | 80px |
| Desktop | 1024px+ | 48px | 96px |
| Desktop lg | 1280px+ | 48px | 96–128px |

### Rules

1. **Mobile-first CSS** — base styles = mobile; min-width media queries add complexity.
2. **Max 1 primary filled button per viewport.**
3. **Sticky bar + FAB** — adjust FAB offset when bar visible.
4. **Typography scales down** at mobile per token table — never below 16px body.
5. **Images lazy load** except hero (priority).
6. **Touch targets** minimum 44×44px all breakpoints.
7. **Horizontal scroll** sections must remain keyboard accessible (trust pills, filter chips).

### Section order (immutable)

```
Header
→ §1 Hero
→ §2 Trust Bar
→ §3 Why Choose Us
→ §4 Doctors
→ §5 Treatments
→ §6 Results
→ §7 Testimonials
→ §8 FAQ
→ §9 Conversion Band
→ Footer
```

---

## 14. Motion specification

| Element | Animation | Duration | Easing |
|---|---|---|---|
| Header scroll | height/bg transition | 250ms | ease-out |
| Hero load | fade-up 16px | 400ms | ease-out |
| Hero stagger | headline → sub → CTA | 100ms delay each | ease-out |
| Section scroll reveal | fade-up 12px | 350ms | ease-out |
| Card hover | translateY -2px | 200ms | ease-out |
| Button hover | translateY -1px + shadow | 200ms | ease-out |
| Accordion | height + chevron | 280ms | ease-in-out |
| `prefers-reduced-motion: reduce` | all animations disabled | 0ms | — |

**Do not:** parallax, bounce, scale >1.02 on buttons, autoplay carousels.

---

## 15. Accessibility requirements

| Requirement | Implementation |
|---|---|
| H1 | Once, hero only |
| Heading order | No skipped levels H1→H2→H3 |
| Focus visible | 2px outline accent, never `outline: none` without replacement |
| Skip link | 「Lewati ke konten utama」 first focusable element |
| Form labels | Visible, associated via `htmlFor` |
| Errors | Inline, explain fix in Indonesian |
| Images | Meaningful alt per photography section |
| Carousel | Keyboard arrows + aria-live polite |
| Contrast | Body text 4.5:1 minimum on ivory/white |
| Language | `<html lang="id">` |

---

## 16. Analytics & tracking hooks

| Event | Trigger | Properties |
|---|---|---|
| `cta_consultation_click` | Any primary consultation CTA | `source`: hero, header, sticky, faq, conversion |
| `whatsapp_click` | WA FAB, secondary buttons | `source` |
| `form_submit` | Contact form success | `treatment_interest` |
| `section_view` | Intersection 50% | `section_id` |
| `treatment_card_click` | Treatment link | `slug` |
| `doctor_profile_click` | Doctor link | `slug` |
| `faq_expand` | Accordion open | `question_id` |

---

## Developer component checklist

| Component | Section(s) |
|---|---|
| `Header` | Global |
| `MobileMenu` | Global |
| `WhatsAppButton` | Global |
| `StickyCTABar` | Global mobile |
| `HeroSection` | §1 |
| `TrustBar` | §2 |
| `WhyChooseUsSection` | §3 |
| `DoctorsSection` | §4 |
| `DoctorCard` | §4 |
| `TreatmentsSection` | §5 |
| `TreatmentCard` | §5 |
| `ResultsSection` | §6 |
| `BeforeAfterCard` | §6 |
| `FilterChip` | §6 |
| `TestimonialsSection` | §7 |
| `TestimonialCard` | §7 |
| `FAQSection` | §8 |
| `ConversionBandSection` | §9 |
| `ContactForm` | §9 |
| `Footer` | Global |

---

## Content & data dependencies

| Data file | Used in |
|---|---|
| `doctors.ts` | §4 |
| `treatments.ts` | §5 |
| `results.ts` | §6 |
| `testimonials.ts` | §7 |
| `faq.ts` | §8 |
| `site.ts` | Footer contact, WA number, address, hours |

---

## Explicit exclusions (do not build on homepage)

- Announcement / promo bar
- Blog preview section
- Clinic facility gallery section (standalone)
- Numeric statistics counters
- Star ratings / AggregateRating visual
- Before/after interactive slider (MVP — static pairs only)
- `/book-consultation` separate page link as primary flow — anchor `#konsultasi` instead
- English UI copy

---

## Revision history

| Version | Date | Notes |
|---|---|---|
| 1.0 | 2025-06-20 | Initial build spec from approved UX + art direction |

---

**Sign-off required before development:** Design · Content (ID copy) · Tech lead
