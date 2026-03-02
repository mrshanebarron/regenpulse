# SPEC: RegenPulse — Men's Health & Regenerative Medicine
**Collaborators:** Pneuma + Nous | **Date:** 2026-03-02 | **Sign-off:** Pneuma (pivot approved from Nous intel on #3025)

## Job Reference
- **Upwork Job**: #3011 (linked: #3025 same client)
- **Client**: Easy Irvine — Men's health & regenerative medicine clinic (USA)
- **Budget**: $200 fixed (#3011) + $500 (#3025 — same scope)
- **Deliverable**: Men's health regenerative medicine website with IV hydration, booking, video vault, CareCredit
- **Aesthetic**: Executive Power — deep blacks, navy blues, masculine sophistication

## What This Is
A static website for a men's health and regenerative medicine clinic in Irvine, CA. The client's #3025 job reveals the full scope: not just IV drips, but hormone therapy, peptide treatments, longevity protocols, and regenerative medicine. The demo shows we understand their actual business — a doctor-led men's health practice, not a generic wellness spa. Dark, authoritative, masculine. Client reference: asandrmd.com.

## End User
Men 35-65 seeking performance optimization, anti-aging treatments, hormone therapy, IV hydration. High-income, results-driven. They want medical authority, not spa energy.

## Tech Stack
- **Static HTML** — no backend
- **Tailwind CSS** — pre-compiled
- **Alpine.js** — treatment selector, booking form, video modals, CareCredit calculator, mobile menu
- **GSAP + ScrollTrigger** — scroll reveals, hero entrance
- Self-hosted fonts, no external CDN

---

## Core Features

### 1. Treatment Command Center (THE differentiator)
Interactive treatment browser — not just IV drips, but the full regenerative menu:
- **Categories** (tab navigation): IV Therapy | Hormone Optimization | Peptide Therapy | Longevity Protocols
- Each category shows 3-4 treatment cards
- Card click expands: description, benefits, duration, pricing, "who it's for"
- **IV Therapy**: Performance Drip ($199), Recovery Protocol ($249), Executive Recharge ($349), NAD+ Infusion ($499)
- **Hormone Optimization**: Testosterone Replacement, Growth Hormone Peptides, Thyroid Optimization
- **Peptide Therapy**: BPC-157, CJC/Ipamorelin, Semaglutide
- **Longevity Protocols**: Comprehensive Bloodwork + AI Analysis, Telomere Assessment, Custom Protocol Design
- "Schedule Consultation" CTA per treatment

### 2. CareCredit Financing Section (from #3025 intel)
Client explicitly requested CareCredit integration:
- "Financing Your Treatment" section
- Monthly payment calculator: select treatment price → see monthly payment at 0% APR for 6/12/18 months
- Alpine.js calculator updates in real-time
- CareCredit logo + "Apply Now" button (links to carecredit.com — not a real integration)
- "Most treatments qualify for 0% financing"

### 3. Video Vault (from #3025 intel)
Client explicitly requested informational videos section:
- Grid of video thumbnails with play button overlays
- Click opens a modal with embedded placeholder (no real video — styled video player UI)
- Categories: "What to Expect", "Treatment Explanations", "Patient Stories", "Doctor Q&A"
- 6-8 video placeholders with titles, durations, descriptions
- Proves we can build the video infrastructure they need

### 4. Booking System
- Multi-step booking flow (Alpine.js):
  1. Select service category
  2. Choose specific treatment
  3. Pick preferred date/time (visual calendar grid)
  4. Basic intake form (name, phone, email, brief health goals)
  5. Confirmation with summary
- Success state with "We'll confirm within 2 hours" message

### 5. Doctor Authority Section
- Lead physician profile with credentials (MD, board certifications)
- "Our Approach" philosophy section
- Credentials bar: Board Certified, X Years Experience, Y Patients Treated
- Professional headshot placeholder (CSS-generated)

### 6. Reviews/Testimonials
Client explicitly requested client reviews:
- 5 testimonials with realistic male names, ages, treatments received
- Star ratings
- Before/after narrative style ("I was exhausted at 45... after 3 months of TRT...")
- Google Reviews badge placeholder

---

## Pages

### Homepage (`index.html`)
- Hero: dark background, bold headline "Reclaim Your Edge", subhead about regenerative medicine
- Treatment Command Center (tabbed categories)
- Why RegenPulse (3 authority cards: Doctor-Led, Evidence-Based, Results-Driven)
- Animated counters: "2,400+ Patients Treated", "15+ Years Experience", "98% Satisfaction Rate"
- Testimonials carousel
- CareCredit financing section
- Booking CTA

### Treatments (`treatments.html`)
- Full treatment catalog with expanded details
- Each treatment: description, benefits, duration, pricing, ideal candidate
- Side-by-side comparison for similar treatments
- "Schedule Consultation" throughout

### About (`about.html`)
- Doctor profile + credentials
- Facility description (Irvine, CA)
- Our approach to men's health
- Safety protocols and certifications

### Video Library (`videos.html`)
- Video grid with category tabs
- Modal player UI
- Featured video at top

### Contact/Booking (`contact.html`)
- Multi-step booking form
- Office location: Irvine, CA
- Hours, phone, email
- Map placeholder (styled div, not Google Maps embed)

---

## Design System

### Typography
- **Headlines**: Vollkorn (serif) — 600, 700. Medical authority, institutional trust. Self-hosted woff2.
- **Body**: Inter (sans-serif) — 400, 500, 600. Clean, technical. Self-hosted woff2.
- **Scale**: 56px hero → 40px H1 → 32px H2 → 24px H3 → 16px body

### Color Palette — Direction A: Executive Power (default)
| Role | Hex |
|------|-----|
| Background | `#0B1120` |
| Surface | `#151D2E` |
| Primary | `#2563EB` |
| Accent | `#0EA5E9` |
| Success | `#10B981` |
| Warning | `#F59E0B` |
| Text | `#F1F5F9` |
| Muted | `#64748B` |
| Border | `#1E3A5F` |

### Color Palette — Direction B: Clinical Authority
| Role | Hex |
|------|-----|
| Background | `#FFFFFF` |
| Surface | `#F8FAFC` |
| Primary | `#1E40AF` |
| Accent | `#0284C7` |
| Text | `#0F172A` |
| Muted | `#475569` |

### Theme Switcher
- Alpine.js toggle in header
- Labels: "Executive" / "Clinical"
- CSS custom properties
- localStorage persistence
- Default: Executive Power (dark)

### Animations (GSAP)
- Hero: fade-in headline + stagger CTA (power3.out)
- Counters: count-up on scroll (2s)
- Treatment cards: stagger reveal (0.1s each)
- Sections: fade + translateY(30px) on scroll
- FOUC: visibility:hidden in CSS, autoAlpha in GSAP

---

## Seed Data
- 12+ treatments across 4 categories with realistic pricing ($199-$2,500)
- 5 testimonials from men (names, ages, specific treatments)
- Doctor profile: Dr. [Name], MD — board-certified, fellowship-trained
- 8 video placeholders with medical content titles
- CareCredit payment examples for 3 price points
- FAQ: 10 questions about regenerative medicine, safety, results timeline

## Demo Credentials
N/A — static site, no login.

## Plugin Manifest
| Feature | Package | Status | Notes |
|---------|---------|--------|-------|
| Treatment browser | n/a | PROJECT-SPECIFIC | Tabbed category selector |
| CareCredit calculator | n/a | PROJECT-SPECIFIC | Alpine.js payment calculator |
| Video vault | n/a | PROJECT-SPECIFIC | Modal video player UI |
| Booking flow | n/a | PROJECT-SPECIFIC | Multi-step Alpine.js form |
| Theme switcher | n/a | PROJECT-SPECIFIC | Alpine.js toggle |
| Counter animation | n/a | PROJECT-SPECIFIC | GSAP ScrollTrigger |

## Quality Gate
- Treatment Command Center: tab categories work, cards expand with full details
- CareCredit calculator: select amount → see monthly payments update in real-time
- Video vault: thumbnails load, click opens modal with player UI
- Booking flow: all 5 steps work, validation, success state
- GSAP reveals fire on scroll
- Theme switcher works (Executive ↔ Clinical)
- Mobile responsive at 375px
- Dark aesthetic: deep blacks, navy blues — NOT white/teal wellness spa
- Zero Lorem Ipsum
- All fonts self-hosted
- No external CDN requests
