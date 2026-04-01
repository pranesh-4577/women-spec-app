# Implementation Plan: Women Cancer Patient Monitoring System

## Overview

Single-page HTML/CSS/JS website (no frameworks, no build tools). Three files: `index.html`, `style.css`, `app.js`. Chart.js from CDN. All state persisted to localStorage. Tests use Jest + jsdom for unit tests and fast-check for property-based tests (100 runs each).

## Tasks

- [x] 1. Project scaffold and base styles
  - Create `index.html` with semantic `<section>` elements: home, about, monitoring, services, statistics, faq, contact
  - Create `style.css` with CSS custom properties for color palette, typography, dark mode (`body.dark-mode`), and large text (`body.large-text`) tokens
  - Create `app.js` with `DOMContentLoaded` entry point and all data constants: `PATIENT_DATA`, `HEALTH_METRICS`, `CHART_DATA`, `TREATMENT_DATA`, `APPOINTMENTS_DATA`, `TRANSLATIONS`
  - Add Chart.js CDN `<script>` tag to `index.html`
  - Set up test environment: install Jest + jsdom + fast-check; add `package.json` with test script
  - _Requirements: 1.4, 1.5, 4.1, 4.2, 4.3, 4.4, 4.5, 10.2_

- [ ] 2. Navbar (Requirement 1)
  - [ ] 2.1 Render sticky navbar in `index.html` with links to all 6 sections: Home, About, Monitoring, Services, Statistics, FAQ, Contact
    - Apply fixed/sticky CSS positioning so navbar stays visible on scroll
    - _Requirements: 1.1, 1.3_
  - [ ] 2.2 Implement `NavController` in `app.js` — smooth scroll on link click using `element.scrollIntoView({ behavior: 'smooth' })`
    - _Requirements: 1.2_
  - [ ]* 2.3 Write unit test: navbar contains all 6 required links
    - Assert each anchor `href` target exists as a section `id`
    - _Requirements: 1.1_

- [ ] 3. Home hero section (Requirement 2)
  - [ ] 3.1 Add hero section with heading "Women Cancer Patient Monitoring System", hero image, and intro paragraph
    - _Requirements: 2.1, 2.2, 2.3_
  - [ ] 3.2 Add "Start Monitoring" and "View Dashboard" buttons that scroll to the monitoring section
    - _Requirements: 2.4, 2.5_
  - [ ] 3.3 Add CSS hover transitions (color change / box-shadow ≤ 300ms) to hero buttons and all interactive elements
    - _Requirements: 2.6, 12.2_
  - [ ]* 3.4 Write unit test: hero section contains heading text, image, and intro paragraph; both buttons exist
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_

- [ ] 4. About section (Requirement 3)
  - [ ] 4.1 Add About section with general cancer overview text and four cancer type cards: Breast Cancer, Cervical Cancer, Lung Cancer, Ovarian Cancer — each with early detection content
    - _Requirements: 3.1, 3.2, 3.3, 3.4_
  - [ ]* 4.2 Write unit test: About section contains exactly 4 cancer type subsections with early detection content
    - _Requirements: 3.2, 3.3_

- [ ] 5. Monitoring Dashboard (Requirement 4)
  - [ ] 5.1 Implement `DashboardController.renderPatientDetails()` — populate Patient Details panel from `PATIENT_DATA`
    - _Requirements: 4.1_
  - [ ]* 5.2 Write property test for Patient Details panel rendering
    - **Property 1: Patient Details panel renders all required fields**
    - Generate random `PATIENT_DATA`-shaped objects; assert all fields appear in rendered HTML
    - `fc.record({ name: fc.string(), age: fc.integer({ min: 1, max: 120 }), cancerType: fc.string(), stage: fc.string(), doctor: fc.string() })`
    - `// Feature: women-cancer-monitoring, Property 1: Patient Details panel renders all required fields`
    - **Validates: Requirements 4.1**
  - [ ] 5.3 Implement `DashboardController.renderHealthMetrics()` — populate Health Metrics panel from `HEALTH_METRICS`
    - _Requirements: 4.2_
  - [ ]* 5.4 Write property test for Health Metrics panel rendering
    - **Property 2: Health Metrics panel renders all required metrics**
    - Generate random `HEALTH_METRICS`-shaped objects; assert all four metrics appear in rendered HTML with value and unit
    - `fc.record({ heartRate: fc.record({...}), bloodPressure: fc.record({...}), spO2: fc.record({...}), temperature: fc.record({...}) })`
    - `// Feature: women-cancer-monitoring, Property 2: Health Metrics panel renders all required metrics`
    - **Validates: Requirements 4.2**
  - [ ] 5.5 Initialize Chart.js line charts using `CHART_DATA` (heart rate, SpO2, temperature trends); guard with `if (typeof Chart !== 'undefined')`
    - _Requirements: 4.3_
  - [ ]* 5.6 Write unit test: dashboard canvas element exists in DOM
    - _Requirements: 4.3_
  - [ ] 5.7 Implement `DashboardController.renderTreatmentTracker()` — render treatment list from `TREATMENT_DATA`
    - _Requirements: 4.4_
  - [ ]* 5.8 Write property test for Treatment Tracker rendering
    - **Property 3: Treatment Tracker renders all treatment items**
    - Generate arrays of treatment objects; assert rendered item count equals array length and each item shows name, status, date
    - `fc.array(fc.record({ name: fc.string({ minLength: 1 }), status: fc.constantFrom('completed','in-progress','upcoming'), date: fc.string() }), { minLength: 1 })`
    - `// Feature: women-cancer-monitoring, Property 3: Treatment Tracker renders all treatment items`
    - **Validates: Requirements 4.4**
  - [ ] 5.9 Implement `DashboardController.renderAppointmentTracker()` — render appointments table from `APPOINTMENTS_DATA`
    - _Requirements: 4.5_
  - [ ]* 5.10 Write property test for Appointment Tracker rendering
    - **Property 4: Appointment Tracker renders all appointments**
    - Generate arrays of appointment objects; assert rendered row count equals array length and each row shows date, time, doctor
    - `fc.array(fc.record({ date: fc.string(), time: fc.string(), doctor: fc.string({ minLength: 1 }), purpose: fc.string() }), { minLength: 2 })`
    - `// Feature: women-cancer-monitoring, Property 4: Appointment Tracker renders all appointments`
    - **Validates: Requirements 4.5**
  - [ ] 5.11 Add `IntersectionObserver` entrance animation for health metric values on dashboard section entry
    - _Requirements: 4.6_

- [ ] 6. Checkpoint — ensure dashboard renders correctly
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 7. Services section (Requirement 5)
  - [ ] 7.1 Add appointment booking form with fields: patient name, contact number, preferred date, doctor selection
    - _Requirements: 5.1_
  - [ ]* 7.2 Write unit test: appointment form contains all 4 required fields
    - _Requirements: 5.1_
  - [ ] 7.3 Implement `FormValidator.validateAppointmentForm(formEl)` — validate all fields, return `{ valid, errors }`, show inline errors or confirmation message
    - _Requirements: 5.2, 5.3_
  - [ ]* 7.4 Write property test for valid appointment form submission
    - **Property 5: Valid appointment form submission produces confirmation**
    - Generate valid form data (all fields non-empty); assert `validateAppointmentForm` returns `{ valid: true }`
    - `fc.record({ name: fc.string({ minLength: 1 }), phone: fc.string({ minLength: 1 }), date: fc.string({ minLength: 1 }), doctor: fc.string({ minLength: 1 }) })`
    - `// Feature: women-cancer-monitoring, Property 5: Valid appointment form submission produces confirmation`
    - **Validates: Requirements 5.2**
  - [ ]* 7.5 Write property test for invalid appointment form submission
    - **Property 6: Invalid appointment form submission produces per-field errors**
    - Generate form data with at least one empty/invalid field; assert `validateAppointmentForm` returns `{ valid: false }` with errors for each invalid field
    - `// Feature: women-cancer-monitoring, Property 6: Invalid appointment form submission produces per-field errors`
    - **Validates: Requirements 5.3**
  - [ ] 7.6 Add Educational Resources subsection with cancer awareness cards/links
    - _Requirements: 5.4_
  - [ ] 7.7 Add Support Group subsection with description text
    - _Requirements: 5.5_
  - [ ] 7.8 Add Chat/Help widget placeholder button
    - _Requirements: 5.6_

- [ ] 8. Statistics section (Requirement 6)
  - [ ] 8.1 Add Statistics section with at least three fact cards: breast cancer most common, early detection survival, millions affected globally
    - Mark fact cards with `.animate-on-scroll` class
    - _Requirements: 6.1, 6.2, 6.3, 6.4_
  - [ ]* 8.2 Write unit test: statistics section contains ≥ 3 fact cards with required text content
    - _Requirements: 6.1, 6.2, 6.3, 6.4_

- [ ] 9. FAQ section (Requirement 7)
  - [ ] 9.1 Add FAQ section with three categories: Symptoms, Prevention, Screening — each with at least two Q&A pairs
    - _Requirements: 7.1, 7.3_
  - [ ] 9.2 Implement `FAQController` accordion: toggle `open` class on clicked answer, collapse previously open answer
    - _Requirements: 7.2_
  - [ ]* 9.3 Write unit test: FAQ section contains 3 categories each with ≥ 2 questions
    - _Requirements: 7.1, 7.3_
  - [ ]* 9.4 Write property test for FAQ accordion behavior
    - **Property 13: FAQ accordion collapses previous answer on new open**
    - Generate random sequences of FAQ question click indices; assert at most one answer has `open` class at any time
    - `fc.array(fc.integer({ min: 0, max: faqCount - 1 }), { minLength: 1 })`
    - `// Feature: women-cancer-monitoring, Property 13: FAQ accordion collapses previous answer on new open`
    - **Validates: Requirements 7.2**

- [ ] 10. Contact section (Requirement 8)
  - [ ] 10.1 Add Contact form with Name, Email, Message fields and Helpline subsection with support phone number and email address
    - _Requirements: 8.1, 8.4_
  - [ ]* 10.2 Write unit test: contact form contains Name, Email, Message fields; helpline section contains phone and email
    - _Requirements: 8.1, 8.4_
  - [ ] 10.3 Implement `FormValidator.validateContactForm(formEl)` — validate name (non-empty), email (regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`), message (non-empty); show inline errors or success message
    - _Requirements: 8.2, 8.3_
  - [ ]* 10.4 Write property test for valid contact form submission
    - **Property 7: Valid contact form submission produces success message**
    - Generate valid contact data; assert `validateContactForm` returns `{ valid: true }`
    - `fc.record({ name: fc.string({ minLength: 1 }), email: fc.emailAddress(), message: fc.string({ minLength: 1 }) })`
    - `// Feature: women-cancer-monitoring, Property 7: Valid contact form submission produces success message`
    - **Validates: Requirements 8.2**
  - [ ]* 10.5 Write property test for invalid contact form submission
    - **Property 8: Invalid contact form submission produces per-field errors**
    - Generate contact data with empty name/message or malformed email; assert `validateContactForm` returns `{ valid: false }` with per-field errors
    - `// Feature: women-cancer-monitoring, Property 8: Invalid contact form submission produces per-field errors`
    - **Validates: Requirements 8.3**

- [ ] 11. Checkpoint — ensure forms and FAQ work correctly
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 12. Dark mode (Requirement 9)
  - [ ] 12.1 Add dark mode toggle button in navbar accessible from all pages
    - _Requirements: 9.1_
  - [ ]* 12.2 Write unit test: dark mode toggle button exists in DOM
    - _Requirements: 9.1_
  - [ ] 12.3 Implement `ThemeController`: `toggle()` adds/removes `dark-mode` class on `<body>`; `persist(value)` writes to localStorage; `init()` reads localStorage and applies on load; wrap localStorage calls in try/catch
    - _Requirements: 9.2, 9.3, 9.4_
  - [ ]* 12.4 Write property test for dark mode round trip
    - **Property 9: Dark mode toggle is a round trip**
    - For any initial theme state, toggle on → assert `dark-mode` class present and localStorage reflects state; toggle off → assert class removed and localStorage updated
    - `// Feature: women-cancer-monitoring, Property 9: Dark mode toggle is a round trip`
    - **Validates: Requirements 9.2, 9.3, 9.4**

- [ ] 13. Language switcher (Requirement 10)
  - [ ] 13.1 Add language selector (English / Tamil / Hindi) in navbar; annotate all static UI text elements with `data-i18n` attributes
    - _Requirements: 10.1_
  - [ ]* 13.2 Write unit test: language selector contains English, Tamil, Hindi options
    - _Requirements: 10.1_
  - [ ] 13.3 Implement `LanguageController`: populate `TRANSLATIONS` with `en`/`ta`/`hi` keys for all `data-i18n` values; `setLanguage(code)` updates all `[data-i18n]` elements; fall back to English for missing keys; `persist(code)` writes to localStorage; `init()` restores on load
    - _Requirements: 10.2, 10.3_
  - [ ]* 13.4 Write property test for language switch updating all translated elements
    - **Property 10: Language switch updates all translated elements**
    - For each language code, call `setLanguage(code)` and assert every `[data-i18n]` element has `textContent` equal to `TRANSLATIONS[code][key]`
    - `fc.constantFrom('en', 'ta', 'hi')`
    - `// Feature: women-cancer-monitoring, Property 10: Language switch updates all translated elements`
    - **Validates: Requirements 10.2**
  - [ ]* 13.5 Write property test for language preference persistence
    - **Property 11: Language preference persists across reload**
    - For any language code, assert `localStorage.getItem('lang')` equals the code after `persist(code)`, and `init()` applies that language
    - `fc.constantFrom('en', 'ta', 'hi')`
    - `// Feature: women-cancer-monitoring, Property 11: Language preference persists across reload`
    - **Validates: Requirements 10.3**

- [ ] 14. Accessibility large text toggle (Requirement 11)
  - [ ] 14.1 Add accessibility toggle button accessible from all pages
    - _Requirements: 11.1_
  - [ ]* 14.2 Write unit test: accessibility toggle button exists in DOM
    - _Requirements: 11.1_
  - [ ] 14.3 Implement `AccessibilityController`: `toggle()` adds/removes `large-text` class on `<body>`; `persist(value)` writes to localStorage; `init()` restores on load; wrap localStorage calls in try/catch
    - _Requirements: 11.2, 11.3, 11.4_
  - [ ]* 14.4 Write property test for large text toggle round trip
    - **Property 12: Large text toggle is a round trip**
    - For any initial accessibility state, activate → assert `large-text` class present and localStorage reflects state; deactivate → assert class removed and font size restored
    - `// Feature: women-cancer-monitoring, Property 12: Large text toggle is a round trip`
    - **Validates: Requirements 11.2, 11.3, 11.4**

- [ ] 15. Animations (Requirement 12)
  - [ ] 15.1 Set `scroll-behavior: smooth` on `html, body` in CSS
    - _Requirements: 12.1_
  - [ ] 15.2 Implement `AnimationController` using a single `IntersectionObserver` (threshold: 0.15) — observe all `.animate-on-scroll` elements; add `visible` class on intersection; add CSS transitions (≤ 300ms) for all interactive elements
    - _Requirements: 12.2, 12.3_
  - [ ]* 15.3 Write property test for IntersectionObserver visible class
    - **Property 14: IntersectionObserver adds visible class on entry**
    - Mock `IntersectionObserver`; for any element with `animate-on-scroll` class, fire callback with `isIntersecting: true`; assert `visible` class is added
    - `// Feature: women-cancer-monitoring, Property 14: IntersectionObserver adds visible class on entry`
    - **Validates: Requirements 12.3, 6.5**

- [ ] 16. Final checkpoint — ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Sub-tasks marked with `*` are optional and can be skipped for a faster MVP
- Each task references specific requirements for traceability
- All 14 correctness properties from the design document are covered by property-based tests (P1–P14)
- Each property test must run a minimum of 100 iterations: `fc.assert(fc.property(...), { numRuns: 100 })`
- Each property test must include the comment tag: `// Feature: women-cancer-monitoring, Property N: <property_text>`
- localStorage calls must be wrapped in try/catch per the error handling spec
- Chart.js initialization must be guarded with `if (typeof Chart !== 'undefined')`
