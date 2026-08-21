Sure — here is the content converted into a clean, properly structured Markdown file.

# RAPTI MODERN ACADEMY

## Website UI/UX Design System

---

## 1. Design Direction

### Style

- Modern
- Professional
- Educational
- Trustworthy
- Clean
- Youthful
- Institutional

### Design Goal

The design should take visual inspiration from:

- Existing school logo
- Red and white school uniform
- Blue elements from the school building
- Existing red/blue promotional materials
- Academic and institutional visual language

> **Important:** Do **not** copy the admission poster design directly. The website should feel modern and premium rather than looking like a promotional flyer.

---

# 2. Brand Color System

## 2.1 Primary Colors

### Rapti Red

| Property | Value         |
| -------- | ------------- |
| HEX      | `#C8102E`     |
| RGB      | `200, 16, 46` |

**Purpose:**

- Primary CTA
- Admission button
- Important highlights
- Active navigation
- Important numbers
- Brand accents
- Alerts when appropriate

**Usage:** Approximately 15%

### Academic Navy

| Property | Value        |
| -------- | ------------ |
| HEX      | `#123B63`    |
| RGB      | `18, 59, 99` |

**Purpose:**

- Main headings
- Navigation
- Footer
- Section headings
- Important text
- Academic sections
- Dark backgrounds

**Usage:** Approximately 20%

### School Blue

| Property | Value          |
| -------- | -------------- |
| HEX      | `#2F6F9F`      |
| RGB      | `47, 111, 159` |

**Purpose:**

- Secondary buttons
- Links
- Icons
- Hover states
- Information sections
- Academic cards

**Usage:** Approximately 10%

---

## 2.2 Background Colors

### Pure White

`#FFFFFF`

**Purpose:**

- Main background
- Navbar
- Cards
- Content sections

### Academic Mist

`#F1F6FA`

**Purpose:**

- Hero background
- Alternate sections
- Page background
- Information sections

### Soft Blue

`#E7F0F6`

**Purpose:**

- Highlight areas
- Card backgrounds
- Statistics
- Notices

---

## 2.3 Accent Color

### Warm Gold

`#F2C94C`

**Purpose:**

- Awards
- Achievements
- Stars
- Toppers
- Scholarship highlights
- Small decorative elements

> **Important:** Gold should be used sparingly.

---

## 2.4 Text Colors

### Primary Text

`#1F2933`

Use for:

- Body text
- Paragraphs
- Descriptions

### Secondary Text

`#64748B`

Use for:

- Supporting text
- Metadata
- Captions
- Dates
- Descriptions

### White Text

`#FFFFFF`

Use on:

- Navy backgrounds
- Red buttons
- Dark footer

---

## 2.5 Border Colors

| Type           | Color     |
| -------------- | --------- |
| Default Border | `#D9E2E8` |
| Light Border   | `#E8EEF2` |
| Focus Border   | `#2F6F9F` |

---

# 3. Color Usage Ratio

Recommended visual ratio:

| Color Category           | Usage |
| ------------------------ | ----: |
| White / Light Background |   60% |
| Navy / Blue              |   20% |
| Red                      |   15% |
| Gold                     |    5% |

### Rules

- **Red** is the brand accent.
- **Navy** is the professional foundation.
- **White** is the primary canvas.
- **Blue** is the supporting color.
- **Gold** is the achievement accent.

### Do Not

- Use red as the entire website background.
- Use red for every button.
- Use gold everywhere.
- Use too many bright colors.
- Use pure `#FF0000`.

---

# 4. Typography

## Recommended Fonts

### Primary

**Poppins**

### Alternative

**Inter**

### Secondary / Academic

**Merriweather**

---

## Font Hierarchy

| Element     | Size | Weight | Line Height | Color     |
| ----------- | ---: | -----: | ----------: | --------- |
| H1          | 48px |    700 |        1.15 | `#123B63` |
| H2          | 36px |    700 |         1.2 | `#123B63` |
| H3          | 26px |    600 |         1.3 | `#123B63` |
| H4          | 20px |    600 |         1.4 | `#123B63` |
| Body        | 16px |    400 |         1.6 | `#1F2933` |
| Small Text  | 14px |    400 |         1.5 | `#64748B` |
| Button Text | 15px |    600 |           — | —         |
| Navigation  | 15px |    500 |           — | —         |

---

# 5. Navigation Bar

## Desktop Navbar

**Height:** `72px – 80px`

**Background:** `#FFFFFF`

### Logo

School logo + institution name

### Navigation

- Home
- About
- Academics
- Admissions
- Activities
- Facilities
- News & Notices
- Contact

### Primary CTA

`Admission Open`

---

## Navigation Colors

| State          | Color     |
| -------------- | --------- |
| Normal         | `#123B63` |
| Hover          | `#C8102E` |
| Active         | `#C8102E` |
| CTA Background | `#C8102E` |
| CTA Text       | `#FFFFFF` |
| CTA Hover      | `#A80E27` |

### Navbar Shadow

```css
0 2px 12px rgba(18, 59, 99, 0.08)
```

> **Important:** Keep the navbar clean. Do not place too many links directly in the header.

---

# 6. Hero Section

**Background:** `#F1F6FA`

## Layout

Two-column desktop layout.

### Left

- Heading
- Description
- CTA buttons

### Right

- High-quality student/campus image

### Headline Example

> **Shape Your Future With Excellence**

Highlighted word: `#C8102E`

Supporting text: `#64748B`

### Primary Button

- Background: `#C8102E`
- Text: `#FFFFFF`

### Secondary Button

- Background: `#FFFFFF`
- Border: `#123B63`
- Text: `#123B63`

### Hero Image

Use authentic school/student/campus photography.

Avoid generic stock photos whenever possible.

---

# 7. Hero Visual Style

### Use

- Large clean image
- Rounded image corners
- Soft background
- Minimal decorative elements
- Optional small gold decorative line
- Optional small red accent shape

### Do Not

- Put huge text over the student's face.
- Use excessive gradients.
- Use multiple floating shapes.
- Use poster-like typography.
- Use excessive animations.

---

# 8. Button System

## Primary Button

| Property           | Value         |
| ------------------ | ------------- |
| Background         | `#C8102E`     |
| Text               | `#FFFFFF`     |
| Border             | None          |
| Radius             | `8px`         |
| Height             | `44px – 48px` |
| Horizontal Padding | `20px – 24px` |
| Font               | `15px / 600`  |
| Hover              | `#A80E27`     |
| Transition         | `200ms`       |

## Secondary Button

- Background: `#FFFFFF`
- Text: `#123B63`
- Border: `1px solid #123B63`
- Radius: `8px`

**Hover:**

- Background: `#123B63`
- Text: `#FFFFFF`

## Blue Button

- Background: `#2F6F9F`
- Text: `#FFFFFF`

## Text Button

- Background: Transparent
- Text: `#C8102E`

**Hover:** Underline or darker red.

---

# 9. Border Radius System

| Element | Radius |
| ------- | -----: |
| Small   |    6px |
| Default |    8px |
| Cards   |   12px |
| Large   |   16px |
| Images  |   16px |
| Hero    |   20px |

> Avoid excessive rounded/pill designs. An educational institution website should feel professional rather than overly playful.

---

# 10. Shadow System

## Small Shadow

```css
0 2px 8px rgba(18, 59, 99, 0.06)
```

## Card Shadow

```css
0 6px 20px rgba(18, 59, 99, 0.08)
```

## Large Shadow

```css
0 12px 32px rgba(18, 59, 99, 0.10)
```

> **Important:** Shadows should be subtle. Avoid dark black shadows.

---

# 11. Card Design

### Card

- Background: `#FFFFFF`
- Border: `1px solid #E8EEF2`
- Radius: `12px`
- Padding: `24px`
- Shadow: `0 6px 20px rgba(18,59,99,0.08)`

### Card Structure

1. Icon
2. Title
3. Short description
4. Optional link

### Colors

- Title: `#123B63`
- Description: `#64748B`
- Icon: `#C8102E` or `#2F6F9F`

### Hover

- Slight elevation
- Border becomes slightly stronger
- Icon changes/accent appears

**Animation:** `200ms – 250ms`

---

# 12. Academic Program Cards

## Example

### Science

**Icon**

Science

Program description

`Learn More →`

### Management

**Icon**

Management

Program description

`Learn More →`

### Card Colors

| Element        | Color     |
| -------------- | --------- |
| Background     | `#FFFFFF` |
| Icon Container | `#E7F0F6` |
| Icon           | `#2F6F9F` |
| Title          | `#123B63` |
| Link           | `#C8102E` |

---

# 13. About School Section

**Background:** `#FFFFFF`

## Layout

Image + Text

### Content

- School introduction
- Vision
- Mission
- Educational philosophy

### Styling

- Heading: `#123B63`
- Accent line: `#C8102E`
- CTA: `Learn More`

### Image

Use an actual campus photograph.

---

# 14. Principal Message

**Background:** `#F1F6FA`

## Layout

- Principal photograph
- Message

### Typography

**Name:** `#123B63`

**Position:** `#64748B`

**Decorative quotation:** `#C8102E`

Keep the section simple and trustworthy.

---

# 15. Statistics Section

**Background:** `#123B63`

**Text:** `#FFFFFF`

**Numbers:** `#FFFFFF`

**Accent:** `#F2C94C`

## Example Statistics

| Number | Label               |
| ------ | ------------------- |
| 25+    | Years of Excellence |
| 1000+  | Students            |
| 50+    | Teachers            |
| 95%    | Academic Success    |

### Numbers

- Font size: `36px – 44px`
- Weight: `700`

---

# 16. Achievement Section

**Background:** `#FFFFFF`

### Achievement Card

- Gold icon
- Achievement title
- Description
- Year

**Gold:** `#F2C94C`

Red can be used for important achievements.

Navy should be used for main text.

> **Do not:** Make entire achievement cards gold.

---

# 17. Facilities Section

Use actual school images.

### Examples

- Modern Classrooms
- Science Laboratory
- Computer Laboratory
- Library
- Sports
- Transportation
- Extra-Curricular Activities

### Image

**Aspect ratio:** `16:9`

**Card radius:** `12px`

### Hover

- Image slight zoom
- Overlay appears
- Text remains readable

---

# 18. News & Notice Section

**Background:** `#F1F6FA`

### News Card

- Image
- Category
- Title
- Date
- Short description
- Read More

### Colors

| Element  | Color     |
| -------- | --------- |
| Category | `#C8102E` |
| Date     | `#64748B` |
| Title    | `#123B63` |

---

# 19. Admission Section

> **This is the most important CTA section.**

**Background:** `#C8102E`

### Styling

- Heading: `#FFFFFF`
- Description: White with reduced opacity
- Button background: `#FFFFFF`
- Button text: `#C8102E`

### Example

> **Admissions Are Open**

> Start your journey with Rapti Modern Academy.

`[ Apply Now ]`

> **Important:** This is one of the few places where a large red background should be used.

---

# 20. Contact Section

**Background:** `#FFFFFF`

## Left

- School address
- Phone
- Email
- Office hours

## Right

Contact form

### Form Input

| Property      | Value     |
| ------------- | --------- |
| Background    | `#FFFFFF` |
| Border        | `#D9E2E8` |
| Radius        | `8px`     |
| Height        | `46px`    |
| Focus Border  | `#2F6F9F` |
| Submit Button | `#C8102E` |

---

# 21. Footer

**Background:** `#123B63`

**Text:** `#FFFFFF`

**Secondary Text:** `#CBD5E1`

## Columns

- School Information
- Quick Links
- Academics
- Contact

### Social Icons

- Default: White
- Hover: `#F2C94C`

### Bottom Border

```css
rgba(255, 255, 255, 0.15)
```

Copyright should use small text.

---

# 22. Mobile Design

**Breakpoint:** `768px`

### Navbar

Desktop navigation becomes a hamburger menu.

### Hero

Two columns become one column.

**Desktop:**

`Text | Image`

**Mobile:**

`Text → CTA → Image`

### Typography

| Element | Mobile Size |
| ------- | ----------: |
| H1      |        32px |
| H2      |        28px |
| Body    |        15px |

### Mobile Layout

- Buttons: Full width where appropriate
- Cards: 1 column
- Statistics: 2 columns
- Footer: Single column

---

# 23. Responsive Breakpoints

| Device        | Breakpoint        |
| ------------- | ----------------- |
| Mobile        | `320px – 767px`   |
| Tablet        | `768px – 1023px`  |
| Desktop       | `1024px – 1439px` |
| Large Desktop | `1440px+`         |

### Container

**Desktop:** `1200px` max-width

**Tablet:** `90%` width

**Mobile:** `92%` width

---

# 24. Spacing System

Use consistent spacing:

```text
4px
8px
12px
16px
20px
24px
32px
40px
48px
64px
80px
96px
```

## Section Spacing

| Device  | Spacing        |
| ------- | -------------- |
| Desktop | `80px – 100px` |
| Tablet  | `64px – 80px`  |
| Mobile  | `48px – 64px`  |

**Card padding:** `24px`

**Mobile card padding:** `20px`

---

# 25. Icon System

### Recommended

- Lucide Icons
- Phosphor Icons

### Icon Style

- Simple
- Outlined
- Modern

### Avoid

- 3D icons
- Cartoon icons
- Highly decorative icons

### Icon Colors

| Purpose     | Color     |
| ----------- | --------- |
| Primary     | `#2F6F9F` |
| Important   | `#C8102E` |
| Achievement | `#F2C94C` |

---

# 26. Image Style

> **Important:** Use real photographs from the school whenever possible.

## Image Priority

1. Campus
2. Students
3. Teachers
4. Classrooms
5. Laboratory
6. Sports
7. Events
8. Achievements

### Image Treatment

- Natural colors
- Good lighting
- High resolution
- Minimal editing

### Avoid

- Generic corporate stock images
- Excessive filters
- Heavy overlays
- Artificial-looking AI images

---

# 27. Design Language

The website should communicate:

| Quality          | Visual Language    |
| ---------------- | ------------------ |
| Trust            | Navy               |
| Energy           | Red                |
| Academic Quality | Clean typography   |
| Modernity        | Spacing and layout |
| Achievement      | Gold               |
| Community        | Real photography   |

---

# 28. Hover States

## Navigation

| State  | Color     |
| ------ | --------- |
| Normal | `#123B63` |
| Hover  | `#C8102E` |

## Button

| State  | Color     |
| ------ | --------- |
| Normal | `#C8102E` |
| Hover  | `#A80E27` |

## Card

**Normal:** White

**Hover:** Slight elevation

## Image

**Normal:** `100%`

**Hover:** `scale(1.03)`

## Link

| State  | Color     |
| ------ | --------- |
| Normal | `#C8102E` |
| Hover  | `#A80E27` |

**Transition:** `200ms ease`

---

# 29. Accessibility

- Text must have strong contrast.
- Avoid light gray text on white.
- Minimum body text: `15px – 16px`
- Buttons must be clearly distinguishable.
- Focus states must be visible.
- Links should not depend only on color.
- Images must use meaningful `alt` text.

---

# 30. UI States

Every interactive component should have:

- Default
- Hover
- Active
- Focus
- Disabled
- Loading
- Error
- Success

## Example Button States

**Default:** Red

**Hover:** Dark Red

**Active:** Slightly darker

**Focus:** Visible outline

**Disabled:** Gray + reduced opacity

**Loading:** Spinner + disabled interaction

---

# 31. Form Validation Colors

| State          | Color     |
| -------------- | --------- |
| Success        | `#15803D` |
| Error          | `#DC2626` |
| Warning        | `#D97706` |
| Information    | `#2F6F9F` |
| Error Border   | `#DC2626` |
| Success Border | `#15803D` |

---

# 32. Design Tokens

```css
--color-primary: #c8102e;
--color-primary-hover: #a80e27;

--color-navy: #123b63;
--color-blue: #2f6f9f;

--color-background: #ffffff;
--color-background-soft: #f1f6fa;
--color-blue-soft: #e7f0f6;

--color-gold: #f2c94c;

--color-text: #1f2933;
--color-text-muted: #64748b;

--color-border: #d9e2e8;

--color-success: #15803d;
--color-error: #dc2626;
--color-warning: #d97706;
```

---

# 33. Website Page Structure

## Home

1. Navbar
2. Hero
3. About Academy
4. Academic Programs
5. Why Choose Us
6. Achievements / Statistics
7. Facilities
8. Student Activities
9. Principal Message
10. Latest News / Notices
11. Admission CTA
12. Contact
13. Footer

---

## About

1. Hero
2. About School
3. Vision
4. Mission
5. Principal Message
6. History
7. Achievements
8. Faculty

---

## Academics

1. Academic Overview
2. Science
3. Management
4. Curriculum
5. Teaching Methodology
6. Facilities
7. Results

---

## Admissions

1. Admission Hero
2. Why Join Us
3. Eligibility
4. Admission Process
5. Required Documents
6. Fee Information
7. Apply Now

---

## Activities

1. Sports
2. Clubs
3. Cultural Programs
4. Educational Tours
5. Competitions
6. Student Events

---

## Facilities

1. Classrooms
2. Laboratory
3. Library
4. Computer Lab
5. Sports
6. Campus

---

## News

1. Latest News
2. Events
3. Notices
4. Announcements
5. Achievements

---

## Contact

1. Address
2. Phone
3. Email
4. Map
5. Contact Form
6. Office Hours

---

# 34. Homepage Visual Hierarchy

The user should see:

1. **School Brand**
2. **What the School Offers**
3. **Why Choose the School**
4. **Academic Programs**
5. **Achievements**
6. **Campus / Facilities**
7. **Activities**
8. **News**
9. **Admission CTA**
10. **Contact**

---

# 35. UX Principles

### Rule 1

Users should understand the school within 5 seconds.

### Rule 2

Admission should always be easy to find.

### Rule 3

Important information should never be buried.

### Rule 4

Use real school photography.

### Rule 5

Keep navigation simple.

### Rule 6

Do not overload pages with animations.

### Rule 7

Mobile experience is equally important.

### Rule 8

Every page should have a clear CTA.

### Rule 9

Use consistent spacing everywhere.

### Rule 10

Maintain the same visual identity throughout the entire website.

---

# 36. Animation System

Animation should be subtle.

| Animation        |        Duration |
| ---------------- | --------------: |
| Page Transition  | `200ms – 300ms` |
| Button           | `150ms – 200ms` |
| Card Hover       | `200ms – 250ms` |
| Image Hover      |         `300ms` |
| Scroll Animation | `300ms – 600ms` |

### Use

- Fade
- Slide
- Scale

### Avoid

- Excessive bouncing
- Rotating elements
- Constant motion
- Large parallax effects
- Animation on every section

---

# 37. Design Do's

- ✓ Use Navy for professional sections.
- ✓ Use Red for important actions.
- ✓ Use whitespace generously.
- ✓ Use real campus photography.
- ✓ Keep typography consistent.
- ✓ Use subtle shadows.
- ✓ Use consistent card radius.
- ✓ Make admission highly visible.
- ✓ Design mobile-first.
- ✓ Maintain accessibility.
- ✓ Keep pages fast.
- ✓ Use meaningful icons.

---

# 38. Design Don'ts

- ✗ Use pure `#FF0000` everywhere.
- ✗ Make every section red.
- ✗ Use too many gradients.
- ✗ Use too many fonts.
- ✗ Use excessive animations.
- ✗ Use random colors.
- ✗ Use huge text everywhere.
- ✗ Copy the admission poster layout.
- ✗ Use low-quality images.
- ✗ Overcrowd the homepage.
- ✗ Use excessive shadows.
- ✗ Use inconsistent button styles.

---

# 39. Final Brand Identity

## Rapti Modern Academy

| Role                | Color                     |
| ------------------- | ------------------------- |
| **Primary**         | Rapti Red — `#C8102E`     |
| **Secondary**       | Academic Navy — `#123B63` |
| **Support**         | School Blue — `#2F6F9F`   |
| **Background**      | White — `#FFFFFF`         |
| **Soft Background** | Academic Mist — `#F1F6FA` |
| **Accent**          | Warm Gold — `#F2C94C`     |
| **Text**            | Deep Charcoal — `#1F2933` |
| **Muted**           | Slate — `#64748B`         |

---

# Final Design Philosophy

> **"Modern Education With a Strong Institutional Identity"**

The website should feel:

- Professional like a college
- Welcoming like a school
- Modern like a technology product
- Trustworthy like an established institution

The school's **RED** should immediately communicate its identity.

The **NAVY** should establish trust and academic authority.

The **LIGHT BLUE** and **WHITE** should provide cleanliness and breathing space.

The **GOLD** should represent achievement.

The result should be a **modern, premium, responsive, accessible educational website** that feels connected to the physical Rapti Modern Academy campus and existing brand identity.
