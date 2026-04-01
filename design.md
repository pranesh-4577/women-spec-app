# Design Document

## Women Cancer Patient Monitoring System

---

## Overview

The Women Cancer Patient Monitoring System is a single-page HTML/CSS/JavaScript website with no frameworks or build tools. It serves patients, caregivers, and healthcare advocates by combining a health monitoring dashboard (with Chart.js visualizations and sample data), educational content about four cancer types, appointment booking, support resources, and accessibility features.

The entire application lives in a single `index.html` file with companion `style.css` and `app.js` files. All state (dark mode, language, large text) is persisted to `localStorage`. Translations are stored as a JavaScript object keyed by language code. Chart.js is loaded from CDN.

---

## Architecture

```mermaid
graph TD
    A[index.html] --> B[style.css]
    A --> C[app.js]
    A --> D[Chart.js CDN]

    C --> E[NavController]
    C --> F[DashboardController]
    C --> G[FormValidator]
    C --> H[ThemeController]
    C --> I[LanguageController]
    C --> J[AccessibilityController]
    C --> K[AnimationController]
    C --> L[FAQController]
    C --> M[StatisticsController]

    F --> D
```

The page is divided into named `<section>` elements. JavaScript modules (plain objects/functions, no ES modules) are initialized on `DOMContentLoaded`. Each controller is responsible for a single concern.

---

## Components and Interfaces

### NavController
- Renders sticky navbar with links: Home, About, Monitoring, Services, Statistics, FAQ, Contact.
- On link click: calls `scrollToSection(id)` using `element.scrollIntoView({ behavior: 'smooth' })`.
- On scroll: uses `window.addEventListener('scroll', ...)` to keep navbar fixed at top.

### DashboardController
- Populates Patient Details panel from `PATIENT_DATA` constant.
- Populates Health Metrics panel from `HEALTH_METRICS` constant.
- Initializes Chart.js line charts for each health metric trend.
- Renders Treatment Tracker from `TREATMENT_DATA` constant.
- Renders Appointment Tracker from `APPOINTMENTS_DATA` constant.
- On section enter (IntersectionObserver): triggers metric value count-up animation.

### FormValidator
- `validateAppointmentForm(formEl)` — validates name, phone, date, doctor fields; returns `{ valid, errors }`.
- `validateContactForm(formEl)` — validates name, email (regex), message fields; returns `{ valid, errors }`.
- On valid submit: displays inline confirmation message.
- On invalid submit: displays inline per-field error messages.

### ThemeController
- `toggle()` — adds/removes `dark-mode` class on `<body>`.
- `init()` — reads `localStorage.getItem('theme')` and applies on load.
- `persist(value)` — writes to `localStorage`.

### LanguageController
- `setLanguage(code)` — iterates all `[data-i18n]` elements and sets `textContent` from `TRANSLATIONS[code][key]`.
- `init()` — reads `localStorage.getItem('lang')` and applies on load.
- `persist(code)` — writes to `localStorage`.

### AccessibilityController
- `toggle()` — adds/removes `large-text` class on `<body>`.
- `init()` — reads `localStorage.getItem('largeText')` and applies on load.
- `persist(value)` — writes to `localStorage`.

### AnimationController
- Creates a single `IntersectionObserver` with `threshold: 0.15`.
- Observes all `.animate-on-scroll` elements.
- On intersection: adds `visible` class which triggers CSS transition.

### FAQController
- On question click: toggles `open` class on the answer element.
- Collapses any previously open answer before opening the new one (accordion behavior).

### StatisticsController
- Fact cards are `.animate-on-scroll` elements handled by AnimationController.
- No additional JS logic required beyond animation.

---

## Data Models

All data is defined as JavaScript constants in `app.js`.

```js
const PATIENT_DATA = {
  name: "Priya Sharma",
  age: 45,
  cancerType: "Breast Cancer",
  stage: "II",
  doctor: "Dr. Meena"
};

const HEALTH_METRICS = {
  heartRate:     { value: 78,        unit: "bpm" },
  bloodPressure: { value: "120/80",  unit: "mmHg" },
  spO2:          { value: 98,        unit: "%" },
  temperature:   { value: 98.6,      unit: "°F" }
};

// 7-day trend arrays for Chart.js
const CHART_DATA = {
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  heartRate:   [76, 78, 80, 77, 79, 78, 78],
  spO2:        [97, 98, 98, 99, 98, 97, 98],
  temperature: [98.4, 98.6, 98.7, 98.5, 98.6, 98.8, 98.6]
};

const TREATMENT_DATA = [
  { name: "Chemotherapy Cycle 3", status: "completed", date: "2024-05-10" },
  { name: "Radiation Session 5",  status: "in-progress", date: "2024-06-01" },
  { name: "Follow-up Scan",       status: "upcoming",   date: "2024-07-15" }
];

const APPOINTMENTS_DATA = [
  { date: "2024-06-20", time: "10:00 AM", doctor: "Dr. Meena",  purpose: "Oncology Review" },
  { date: "2024-07-05", time: "02:30 PM", doctor: "Dr. Rao",    purpose: "Radiology Check" }
];

// Translation keys map
const TRANSLATIONS = {
  en: { "nav.home": "Home", "nav.about": "About", /* ... */ },
  ta: { "nav.home": "முகப்பு", "nav.about": "பற்றி", /* ... */ },
  hi: { "nav.home": "होम", "nav.about": "के बारे में", /* ... */ }
};
```

### CSS Custom Properties (Theme Tokens)

```css
:root {
  --color-primary: #e91e8c;
  --color-secondary: #9c27b0;
  --color-bg: #ffffff;
  --color-surface: #fce4ec;
  --color-text: #212121;
  --font-size-base: 16px;
}

body.dark-mode {
  --color-bg: #121212;
  --color-surface: #1e1e1e;
  --color-text: #f5f5f5;
}

body.large-text {
  --font-size-base: 20px;
}
```

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Patient Details panel renders all required fields

*For any* initialization of the DashboardController, the Patient Details panel in the DOM should contain the name, age, cancer type, stage, and doctor values exactly as defined in `PATIENT_DATA`.

**Validates: Requirements 4.1**

---

### Property 2: Health Metrics panel renders all required metrics

*For any* initialization of the DashboardController, the Health Metrics panel should contain all four metrics (heart rate, blood pressure, SpO2, temperature) with their values and units exactly as defined in `HEALTH_METRICS`.

**Validates: Requirements 4.2**

---

### Property 3: Treatment Tracker renders all treatment items

*For any* `TREATMENT_DATA` array, the Treatment Tracker component should render exactly as many items as the array contains, each showing the treatment name, status, and date.

**Validates: Requirements 4.4**

---

### Property 4: Appointment Tracker renders all appointments

*For any* `APPOINTMENTS_DATA` array, the Appointment Tracker component should render exactly as many rows as the array contains, each showing date, time, and doctor name.

**Validates: Requirements 4.5**

---

### Property 5: Valid appointment form submission produces confirmation

*For any* appointment form submission where all fields (name, phone, date, doctor) are non-empty and valid, `validateAppointmentForm` should return `{ valid: true }` and the UI should display a confirmation message.

**Validates: Requirements 5.2**

---

### Property 6: Invalid appointment form submission produces per-field errors

*For any* appointment form submission where one or more fields are missing or invalid, `validateAppointmentForm` should return `{ valid: false, errors }` where `errors` contains an entry for each invalid field, and the UI should display those inline error messages.

**Validates: Requirements 5.3**

---

### Property 7: Valid contact form submission produces success message

*For any* contact form submission where name is non-empty, email matches a valid email pattern, and message is non-empty, `validateContactForm` should return `{ valid: true }` and the UI should display a success confirmation.

**Validates: Requirements 8.2**

---

### Property 8: Invalid contact form submission produces per-field errors

*For any* contact form submission where name is empty, email is malformed, or message is empty, `validateContactForm` should return `{ valid: false, errors }` with an entry for each invalid field, and the UI should display those inline errors.

**Validates: Requirements 8.3**

---

### Property 9: Dark mode toggle is a round trip

*For any* initial theme state, toggling dark mode on adds the `dark-mode` class to `<body>`, and toggling it off removes it, restoring the original state. Additionally, after each toggle, `localStorage.getItem('theme')` reflects the current state.

**Validates: Requirements 9.2, 9.3, 9.4**

---

### Property 10: Language switch updates all translated elements

*For any* language code in `TRANSLATIONS` (`en`, `ta`, `hi`), after calling `LanguageController.setLanguage(code)`, every element with a `[data-i18n]` attribute should have its `textContent` equal to `TRANSLATIONS[code][key]` for its corresponding key.

**Validates: Requirements 10.2**

---

### Property 11: Language preference persists across reload

*For any* language selection, `localStorage.getItem('lang')` should equal the selected language code after `LanguageController.persist(code)` is called, and `LanguageController.init()` should apply that language on load.

**Validates: Requirements 10.3**

---

### Property 12: Large text toggle is a round trip

*For any* initial accessibility state, activating the large text toggle adds the `large-text` class to `<body>` (resulting in base font size ≥ 20px), and deactivating it removes the class (restoring base font size to 16px). After each toggle, `localStorage.getItem('largeText')` reflects the current state.

**Validates: Requirements 11.2, 11.3, 11.4**

---

### Property 13: FAQ accordion collapses previous answer on new open

*For any* sequence of FAQ question clicks, at most one answer should be in the `open` state at any time — opening a new answer must collapse the previously open one.

**Validates: Requirements 7.2**

---

### Property 14: IntersectionObserver adds visible class on entry

*For any* element with the `animate-on-scroll` class, when the IntersectionObserver callback fires with `isIntersecting: true`, the element should have the `visible` class added to it.

**Validates: Requirements 12.3, 6.5**

---

## Error Handling

| Scenario | Handling |
|---|---|
| Appointment form — missing field | `validateAppointmentForm` returns error for that field; inline `<span class="error">` shown below the field |
| Appointment form — invalid phone | Regex check; inline error shown |
| Contact form — empty name or message | Inline error shown below field |
| Contact form — invalid email | Regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` check; inline error shown |
| Chart.js not loaded (CDN failure) | Canvas element remains; no JS error thrown (Chart constructor guarded with `if (typeof Chart !== 'undefined')`) |
| localStorage unavailable | All `localStorage` calls wrapped in try/catch; defaults applied silently |
| Missing translation key | `LanguageController.setLanguage` falls back to English value if key missing in target language |

---

## Testing Strategy

### Dual Testing Approach

Both unit tests and property-based tests are required. They are complementary:
- Unit tests catch concrete bugs with specific inputs and verify structural DOM requirements.
- Property-based tests verify universal correctness across many generated inputs.

### Unit Tests (specific examples and structural checks)

Use a lightweight test runner (e.g., Jest with jsdom, or plain assertions in a test HTML file).

Focus areas:
- Navbar contains all 6 required links (Req 1.1)
- Hero section contains heading text, image, and intro paragraph (Req 2.1–2.3)
- About section contains 4 cancer type subsections (Req 3.2)
- Dashboard canvas element exists (Req 4.3)
- Appointment form contains all 4 fields (Req 5.1)
- Statistics section contains ≥ 3 fact cards with required text (Req 6.1–6.4)
- FAQ section contains 3 categories each with ≥ 2 questions (Req 7.1, 7.3)
- Contact form contains Name, Email, Message fields (Req 8.1)
- Helpline section contains phone and email (Req 8.4)
- Dark mode toggle button exists (Req 9.1)
- Language selector contains English, Tamil, Hindi options (Req 10.1)
- Accessibility toggle button exists (Req 11.1)

### Property-Based Tests

Use [fast-check](https://github.com/dubzzz/fast-check) (JavaScript PBT library). Configure each test to run a minimum of **100 iterations**.

Each test must include a comment tag in the format:
`// Feature: women-cancer-monitoring, Property N: <property_text>`

| Property | Test Description | fast-check Arbitraries |
|---|---|---|
| P1: Patient Details panel | Generate random PATIENT_DATA objects; assert all fields appear in rendered HTML | `fc.record({ name: fc.string(), age: fc.integer(), ... })` |
| P2: Health Metrics panel | Generate random HEALTH_METRICS objects; assert all metrics appear in rendered HTML | `fc.record(...)` |
| P3: Treatment Tracker | Generate arrays of treatment items; assert rendered count equals array length | `fc.array(fc.record(...), { minLength: 1 })` |
| P4: Appointment Tracker | Generate arrays of appointments; assert rendered count equals array length | `fc.array(fc.record(...), { minLength: 2 })` |
| P5: Valid appointment form | Generate valid form data; assert `validateAppointmentForm` returns `valid: true` | `fc.record({ name: fc.string({ minLength: 1 }), phone: fc.string(), date: fc.string(), doctor: fc.string({ minLength: 1 }) })` |
| P6: Invalid appointment form | Generate form data with at least one empty field; assert `validateAppointmentForm` returns errors | `fc.record(...)` with at least one empty string |
| P7: Valid contact form | Generate valid contact data; assert `validateContactForm` returns `valid: true` | `fc.record({ name: fc.string({ minLength: 1 }), email: fc.emailAddress(), message: fc.string({ minLength: 1 }) })` |
| P8: Invalid contact form | Generate contact data with empty/invalid fields; assert errors returned | `fc.record(...)` with invalid email or empty fields |
| P9: Dark mode round trip | Toggle on then off; assert body class and localStorage state | Stateful test |
| P10: Language switch | For each language code, assert all [data-i18n] elements updated | `fc.constantFrom('en', 'ta', 'hi')` |
| P11: Language persistence | For any language code, assert localStorage reflects selection | `fc.constantFrom('en', 'ta', 'hi')` |
| P12: Large text round trip | Toggle on then off; assert body class and localStorage state | Stateful test |
| P13: FAQ accordion | Click any sequence of FAQ questions; assert at most one open at a time | `fc.array(fc.integer({ min: 0, max: faqCount - 1 }), { minLength: 1 })` |
| P14: IntersectionObserver visible class | Simulate observer callback with isIntersecting: true; assert visible class added | Mock IntersectionObserver |

**Configuration:**
```js
fc.assert(fc.property(...), { numRuns: 100 });
```
