# Requirements Document

## Introduction

The Women Cancer Patient Monitoring System is a web-based application designed to raise awareness about women's cancers, provide a patient health monitoring dashboard with realistic sample data, offer educational resources, and connect patients with support services. The system targets patients, caregivers, and healthcare advocates seeking a simple, accessible, and informative platform.

## Glossary

- **System**: The Women Cancer Patient Monitoring System web application
- **Dashboard**: The monitoring interface displaying patient health metrics and treatment data
- **Patient**: A woman cancer patient whose health data is tracked in the system
- **Health_Metrics**: Vital signs including heart rate, blood pressure, SpO2, and temperature
- **Treatment_Tracker**: A component that displays and tracks the patient's treatment schedule and progress
- **Appointment_Tracker**: A component that displays upcoming and past medical appointments
- **Chart**: A visual graph rendering health trend data over time
- **Dark_Mode**: An alternate color theme using dark backgrounds and light text
- **Language_Switcher**: A UI control that changes the display language of the application
- **Accessibility_Toggle**: A UI control that increases text size for improved readability
- **Form_Validator**: The JavaScript module responsible for validating user-submitted form data
- **Navbar**: The top navigation bar providing links to all major sections

---

## Requirements

### Requirement 1: Navigation and Layout

**User Story:** As a visitor, I want a clear navigation bar, so that I can easily move between sections of the website.

#### Acceptance Criteria

1. THE System SHALL render a Navbar containing links to: Home, About, Monitoring, Services, Statistics, and Contact sections.
2. WHEN a Navbar link is clicked, THE System SHALL scroll smoothly to the corresponding section.
3. WHILE the user scrolls the page, THE System SHALL keep the Navbar visible at the top of the viewport.
4. THE System SHALL render all pages using a color palette of soft pink, white, and light purple.
5. THE System SHALL use large, readable sans-serif fonts with a minimum body font size of 16px.
6. THE System SHALL render all layouts responsively so that content is fully usable on mobile, tablet, and desktop screen sizes.

---

### Requirement 2: Home Page

**User Story:** As a visitor, I want an informative home page, so that I can understand the purpose of the system at a glance.

#### Acceptance Criteria

1. THE System SHALL display the heading "Women Cancer Patient Monitoring System" prominently in the hero section.
2. THE System SHALL display a healthcare-related hero image in the home section.
3. THE System SHALL display a short introductory paragraph describing the purpose of monitoring women cancer patients.
4. THE System SHALL display a "Start Monitoring" button that navigates the user to the Monitoring Dashboard section.
5. THE System SHALL display a "View Dashboard" button that navigates the user to the Monitoring Dashboard section.
6. WHEN a button is hovered, THE System SHALL apply a visible hover effect such as a color change or shadow transition.

---

### Requirement 3: About Page

**User Story:** As a visitor, I want to learn about cancer and its impact on women, so that I can understand the importance of monitoring and early detection.

#### Acceptance Criteria

1. THE System SHALL display an About section explaining cancer and its general impact on women.
2. THE System SHALL include dedicated subsections for: Breast Cancer, Cervical Cancer, Lung Cancer, and Ovarian Cancer.
3. THE System SHALL include content explaining the importance of early detection for each cancer type.
4. THE System SHALL present the About content in a readable card or section layout with appropriate spacing.

---

### Requirement 4: Monitoring Dashboard

**User Story:** As a caregiver or patient, I want to view a monitoring dashboard with realistic sample data, so that I can understand how patient health tracking works.

#### Acceptance Criteria

1. THE System SHALL display a Patient Details panel showing: Name (Priya Sharma), Age (45), Cancer Type (Breast Cancer), Stage (II), and Doctor (Dr. Meena).
2. THE System SHALL display a Health Metrics panel showing: Heart Rate (78 bpm), Blood Pressure (120/80 mmHg), SpO2 (98%), and Temperature (98.6°F).
3. THE System SHALL render at least one Chart visualizing health metric trends over time using sample data.
4. THE System SHALL display a Treatment Tracker showing a sample treatment schedule or progress indicator.
5. THE System SHALL display an Appointment Tracker showing at least two sample upcoming appointments with date, time, and doctor name.
6. WHEN the Dashboard section is loaded, THE System SHALL animate the Health Metrics values into view using a simple entrance animation.

---

### Requirement 5: Services Section

**User Story:** As a patient or caregiver, I want access to services like appointment booking, educational resources, and support, so that I can get help and information easily.

#### Acceptance Criteria

1. THE System SHALL display an appointment booking form with fields for: patient name, contact number, preferred date, and doctor selection.
2. WHEN the appointment booking form is submitted with valid data, THE Form_Validator SHALL display a confirmation message to the user.
3. IF the appointment booking form is submitted with missing or invalid fields, THEN THE Form_Validator SHALL display an inline error message identifying the invalid field.
4. THE System SHALL display an Educational Resources subsection containing links or cards with cancer awareness content.
5. THE System SHALL display a Support Group subsection describing available support communities or groups.
6. THE System SHALL display a Chat/Help UI element such as a help button or chat widget placeholder.

---

### Requirement 6: Statistics Section

**User Story:** As a visitor, I want to see cancer statistics, so that I can understand the scale and urgency of the issue.

#### Acceptance Criteria

1. THE System SHALL display a Statistics section containing at least three fact cards.
2. THE System SHALL include a fact card stating that breast cancer is the most common cancer among women.
3. THE System SHALL include a fact card stating that early detection significantly increases survival rates.
4. THE System SHALL include a fact card stating that millions of women are affected by cancer globally each year.
5. WHEN the Statistics section scrolls into the viewport, THE System SHALL animate the fact cards into view using a fade or slide-in effect.

---

### Requirement 7: FAQ Section

**User Story:** As a visitor, I want answers to common questions about cancer, so that I can learn about symptoms, prevention, and screening.

#### Acceptance Criteria

1. THE System SHALL display a FAQ section with questions and answers organized into three categories: Symptoms, Prevention, and Screening.
2. WHEN a FAQ question is clicked, THE System SHALL expand the answer and collapse any previously open answer.
3. THE System SHALL include at least two questions per FAQ category.

---

### Requirement 8: Contact Section

**User Story:** As a visitor, I want to contact the organization, so that I can ask questions or seek help.

#### Acceptance Criteria

1. THE System SHALL display a Contact form with fields for: Name, Email, and Message.
2. WHEN the Contact form is submitted with valid data, THE Form_Validator SHALL display a success confirmation message.
3. IF the Contact form is submitted with an empty Name, empty Message, or an invalid Email format, THEN THE Form_Validator SHALL display an inline error message for each invalid field.
4. THE System SHALL display a Helpline section containing a support phone number and email address.

---

### Requirement 9: Dark Mode

**User Story:** As a user, I want to toggle dark mode, so that I can use the website comfortably in low-light environments.

#### Acceptance Criteria

1. THE System SHALL display a dark mode toggle button accessible from all pages.
2. WHEN the dark mode toggle is activated, THE System SHALL switch the color theme to a dark background with light text throughout the entire page.
3. WHEN the dark mode toggle is deactivated, THE System SHALL restore the default light color theme.
4. WHEN the page is reloaded, THE System SHALL restore the user's last selected theme preference using browser local storage.

---

### Requirement 10: Language Switch

**User Story:** As a user, I want to switch the display language, so that I can read the content in my preferred language.

#### Acceptance Criteria

1. THE System SHALL display a language selector offering: English, Tamil, and Hindi.
2. WHEN a language is selected, THE System SHALL update all static UI text to the chosen language without reloading the page.
3. WHEN the page is reloaded, THE System SHALL restore the user's last selected language preference using browser local storage.

---

### Requirement 11: Accessibility Large Text Toggle

**User Story:** As a user with visual impairment, I want to increase the text size, so that I can read the content more easily.

#### Acceptance Criteria

1. THE System SHALL display an Accessibility_Toggle button accessible from all pages.
2. WHEN the Accessibility_Toggle is activated, THE System SHALL increase the base font size to a minimum of 20px across all text elements.
3. WHEN the Accessibility_Toggle is deactivated, THE System SHALL restore the default font size.
4. WHEN the page is reloaded, THE System SHALL restore the user's last selected text size preference using browser local storage.

---

### Requirement 12: Animations and Interactions

**User Story:** As a visitor, I want smooth animations and interactions, so that the website feels polished and engaging.

#### Acceptance Criteria

1. THE System SHALL apply smooth scroll behavior when navigating between sections.
2. WHEN interactive elements such as buttons, cards, or links are hovered, THE System SHALL apply a visible transition effect within 300ms.
3. WHEN page sections enter the viewport during scrolling, THE System SHALL trigger entrance animations such as fade-in or slide-up effects.
