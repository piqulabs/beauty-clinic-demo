# Component Guidelines

# Premium Medical Aesthetic Clinic

## 1. Component System Overview

### 1.1 Purpose

The component system exists to ensure consistency, scalability, maintainability, and visual quality across the entire website.

Every component must align with:

* PRD
* Brand Strategy
* Design Language
* Homepage Structure

---

### 1.2 Component Library Scope

The library should support:

* Marketing pages
* Treatment pages
* Doctor pages
* Blog pages
* Contact pages
* Landing pages

---

### 1.3 Naming Conventions

Use descriptive naming.

Examples:

* HeroSection
* TreatmentCard
* DoctorCard
* TestimonialCard
* CTASection

Avoid generic names such as:

* Card1
* SectionA
* Box

---

### 1.4 Relationship to Design Language

Every component must follow:

* Warm luxury aesthetic
* Large spacing
* Soft geometry
* Premium typography
* Calm motion

---

# 2. Design Principles

## 2.1 Human First

People are always the visual priority.

Images should outperform icons.

Faces should outperform illustrations.

---

## 2.2 Trust Before Conversion

Every component should either:

* Build trust
* Educate
* Convert

No decorative components without purpose.

---

## 2.3 Editorial Layout

Components should feel curated.

Avoid dashboard-like layouts.

Avoid template-style blocks.

---

## 2.4 Premium Simplicity

Components should appear effortless.

Avoid visual complexity.

---

## 2.5 Mobile First

All components should be designed for mobile before desktop.

---

# 3. Component Architecture

## 3.1 Foundation Layer

Core primitives:

* Button
* Typography
* Container
* Badge
* Icon
* Divider

---

## 3.2 Section Layer

Reusable content structures:

* Hero
* Grid
* CTA Block
* Trust Section

---

## 3.3 Feature Layer

Business-specific components:

* Treatment Card
* Doctor Card
* Before After Card
* Testimonial Card

---

## 3.4 Conversion Layer

Lead generation components:

* Consultation CTA
* WhatsApp CTA
* Contact Form

---

# 4. Foundation Components

## 4.1 Button

### Variants

Primary

Used for:

* Book Consultation
* Main conversions

Appearance:

* Filled
* High contrast
* Rounded

---

Secondary

Used for:

* Learn More
* View Treatments

Appearance:

* Outline

---

Ghost

Used for:

* Navigation
* Minor actions

---

### Sizes

Small

40px height

Medium

48px height

Large

56px height

---

### Border Radius

16px

---

### Hover State

* Slight elevation
* Slight shadow increase

Maximum scale:

1.02

---

## 4.2 Typography

### Display Heading

Used for hero sections.

Large editorial serif.

---

### Section Heading

Editorial serif.

---

### Body Text

Sans-serif only.

---

### Labels

Uppercase optional.

Small size.

---

## 4.3 Badge

Usage:

* Certified Doctor
* FDA Approved
* Best Seller

Style:

* Minimal
* Rounded
* Subtle

---

# 5. Layout Components

## 5.1 Container

Maximum Width:

1280px

Padding:

24px mobile

48px desktop

---

## 5.2 Section

Vertical spacing:

96–140px desktop

64–96px mobile

---

## 5.3 Grid

Desktop:

12 columns

Tablet:

8 columns

Mobile:

1 column

---

## 5.4 Card

Card personality:

* Soft
* Premium
* Comfortable

Radius:

24px

Border:

1px

Minimal shadow.

---

# 6. Navigation Components

## 6.1 Header

Required Elements:

* Logo
* Navigation
* Consultation CTA

Characteristics:

* Minimal
* Elegant
* Sticky

---

## 6.2 Mobile Menu

Type:

Full-screen slide-over

Must feel premium.

Avoid generic hamburger implementations.

---

## 6.3 Footer

Sections:

* Brand
* Treatments
* Contact
* Social Media

---

# 7. Content Components

## 7.1 Hero Section

Purpose:

Immediate trust and positioning.

---

Required Elements:

* Editorial headline
* Supporting copy
* CTA
* Human photography

---

Layout:

Asymmetrical.

Not centered template hero.

---

## 7.2 Treatment Card

Purpose:

Introduce treatments.

---

Required Elements:

* Treatment image
* Treatment name
* Short description

Optional:

* Duration
* Recovery time

---

Card Height:

Consistent.

Avoid uneven grids.

---

## 7.3 Doctor Card

Purpose:

Build trust.

---

Required Elements:

* Doctor photo
* Name
* Credentials
* Experience

---

Visual Priority:

Photo first.

Credentials second.

---

## 7.4 Testimonial Card

Purpose:

Social proof.

---

Required Elements:

* Patient name
* Quote
* Rating

Optional:

* Treatment type

---

Keep testimonials concise.

Maximum:

60–80 words.

---

## 7.5 Before & After Component

Purpose:

Visual proof.

---

Required Elements:

* Before image
* After image
* Treatment label

---

Preferred Interaction:

Slider comparison.

---

## 7.6 FAQ Component

Type:

Accordion

---

Behavior:

Single expansion on mobile.

---

## 7.7 Statistics Component

Examples:

* Patients Served
* Years Experience
* Treatments Performed

---

Avoid fake statistics.

---

# 8. Form Components

## 8.1 Consultation Form

Fields:

* Name
* Phone Number
* Treatment Interest

Optional:

* Preferred Schedule

---

Keep form short.

---

## 8.2 Input Fields

Height:

56px minimum

Radius:

16px

---

Focus state:

Visible.

Elegant.

Accessible.

---

## 8.3 Validation

Use inline feedback.

Avoid intrusive alerts.

---

# 9. Conversion Components

## 9.1 CTA Section

Purpose:

Drive consultations.

---

Required Elements:

* Headline
* Supporting text
* CTA button

---

Every major page must have one.

---

## 9.2 WhatsApp Button

Always visible.

---

Mobile:

Floating.

---

Desktop:

Floating or sticky.

---

## 9.3 Sticky CTA Bar

Mobile only.

---

Content:

Book Consultation

---

Must remain unobtrusive.

---

# 10. Trust Components

## 10.1 Trust Bar

Examples:

* Certified Doctors
* Thousands of Patients
* Advanced Technology

---

Located below hero.

---

## 10.2 Credential Component

Displays:

* Certifications
* Awards
* Qualifications

---

Should feel authoritative.

---

## 10.3 Review Component

Displays:

* Ratings
* Testimonials
* Social proof

---

# 11. Media Components

## 11.1 Image Component

Use:

* Next.js Image

---

Requirements:

* Responsive
* Lazy-loaded

---

## 11.2 Gallery Component

Used for:

* Clinic interiors
* Results
* Treatments

---

## 11.3 Video Component

Optional.

---

Used for:

* Doctor introductions
* Clinic tours

---

# 12. Feedback Components

## 12.1 Success Message

Used after:

* Form submission
* WhatsApp interaction

---

Tone:

Warm and professional.

---

## 12.2 Error Message

Tone:

Helpful.

Not alarming.

---

## 12.3 Loading State

Use skeleton loaders.

Avoid spinning loaders when possible.

---

# 13. Component States

Every interactive component must support:

* Default
* Hover
* Active
* Focus
* Disabled

---

Focus states must remain visible.

---

# 14. Responsive Behavior

## Mobile

Prioritize:

* Readability
* CTA visibility
* Touch comfort

---

## Tablet

Preserve hierarchy.

---

## Desktop

Introduce asymmetry and editorial layouts.

---

# 15. Accessibility Requirements

Every component must support:

* Keyboard navigation
* Screen readers
* Proper contrast
* Focus indicators

---

Touch targets:

Minimum 44x44px

---

# 16. Documentation Standards

Each component should document:

* Purpose
* Props
* Variants
* States
* Accessibility notes

---

# 17. Component Inventory

### Core Components

* Button
* Container
* Typography
* Badge

### Navigation Components

* Header
* Footer
* Mobile Menu

### Content Components

* Hero
* Treatment Card
* Doctor Card
* Testimonial Card
* FAQ
* Statistics

### Conversion Components

* CTA Section
* Contact Form
* WhatsApp Button
* Sticky CTA

### Trust Components

* Trust Bar
* Credentials
* Reviews

### Media Components

* Gallery
* Before & After
* Video

---

Version 1.0
