# Tapza Care

## React Native Healthcare Appointment & Prescription Demo

**Project type:** React Native CLI application\
**Language:** TypeScript\
**Platform focus:** Android\ios
**Backend:** Mock API with local persistence\
**React Native:** 0.81.5

---

## 1. Project Overview

Tapza Care is a healthcare appointment and prescription demo built with
React Native CLI and TypeScript. It demonstrates patient registration,
doctor discovery, doctor details, appointment scheduling, booking
history, prescription viewing, medicine-dose tracking, profile
preferences, and reminder-related functionality.

The app uses mock services and local persistence so that its main user
journeys can be demonstrated without a live backend. It also includes
configurable home content, theme selection, runtime language switching,
and mock network settings.

**Delivery status:** This is a demo/handover baseline. The known
limitations in Section 8 must be considered before treating it as
production-ready.

## 2. Technology Stack

Area Technology

---

Mobile framework React Native CLI 0.81.5
Language TypeScript
Navigation React Navigation Native Stack
Local persistence AsyncStorage
API foundation Axios
Localization i18next, react-i18next
Safe area react-native-safe-area-context
Android build Gradle / Android SDK

### Recommended environment

- Node.js 20.19.6 (package engine requirement: \>=20.19.0)
- npm 11.6.x recommended
- Java 17
- Android Studio
- Android SDK Platform 35 and compatible Build Tools
- Android emulator or physical Android device

## 3. Navigation and Screen Inventory

---

Route Screen Purpose

---

`Register` Registration First-time patient
registration

`Home` Home dashboard Main app entry point
and configured content

`Doctors` Doctor listing Browse/search doctors
and specialty filtering

`DoctorDetails` Doctor details View a selected
doctor's information

`Booking` Appointment booking Select date and
available appointment
slot

`Bookings` My Bookings View saved demo
bookings

`Prescriptions` Prescriptions Browse patient
prescriptions

`PrescriptionDetails` Prescription details View prescription and
medicine-dose
information

`Profile` Profile Edit profile,
preferences, quick
actions, mock settings

`Reminders` Reminders Reminder-related demo
screen

---

The Home screen is the main navigation destination. The app can display
a Home shortcut in the header of non-Home screens so that the user can
return directly to the dashboard.

## 4. Screen-by-Screen Functionality

### 4.1 Register Screen (`Register`)

**Purpose:** Collect the basic patient information required to enter the
demo.

**Fields and actions:** - Full name - Phone number - Date of birth -
Gender - Address - Save/registration action

**Behaviour:** - Required fields are validated before saving. - Phone
validation checks for at least 10 digits. - The profile is saved locally
through the storage service. - Successful registration completes the
registration flow and opens the patient experience. - The form uses a
keyboard-aware scroll container so the focused field can be brought into
view while typing.

**Persisted profile data:** full name, phone, address, date of birth,
gender, and language. Email is not part of the current registration
form.

### 4.2 Home Screen (`Home`)

**Purpose:** Main dashboard and entry point to healthcare features.

**Described functionality:** - Loads home content through the
configuration/mock service. - Supports Normal Day and Diwali
configurations. - Displays configured sections in their configured
order. - Provides entry points to doctor discovery and other app
journeys. - Uses configuration-defined content and theme information
where supplied by the config.

**Section types described for this delivery:** 1. Hero 2. Specialties 3.
Appointment 4. Doctors 5. Banner 6. Quick Actions

The section names above reflect the current delivery description. They
should not be assumed to match every section type in the larger original
assignment specification without checking the source implementation.

### 4.3 Doctors Screen (`Doctors`)

**Purpose:** Help patients discover doctors.

**Described functionality:** - Displays doctors supplied by mock
data/services. - Supports specialty-based discovery. - Supports
navigation to a selected doctor's details. - Accepts optional route
parameters `specialty` and `query`.

### 4.4 Doctor Details Screen (`DoctorDetails`)

**Purpose:** Display the selected doctor's information before booking.

**Route parameter:** `doctorId`.

**User journey:** 1. Patient selects a doctor from the listing. 2. The
app opens that doctor's details. 3. Patient can continue to the booking
flow.

Doctor information is supplied by the mock data/service layer.

### 4.5 Booking Screen (`Booking`)

**Purpose:** Demonstrate appointment scheduling.

**Described functionality:** - Select an appointment date. -
Load/display available slots from the mock service. - Select an
available slot. - Confirm a booking. - Handle duplicate/conflicting
booking attempts through mock conflict handling.

**Optional route parameters:** `doctorId`, `serviceId`, `serviceName`,
and `feeInr`.

A real server-side booking API is still required for authoritative
availability and concurrency control.

### 4.6 Bookings Screen (`Bookings`)

**Purpose:** Display the patient's demo appointment bookings.

**Described functionality:** - Shows bookings created through the demo
booking flow. - Uses the mock booking service and local persistence
layer.

### 4.7 Prescriptions Screen (`Prescriptions`)

**Purpose:** Display the patient's available prescriptions.

**Described functionality:** - Shows the prescription list from mock
data/services. - Allows a patient to open an individual prescription. -
Navigates to Prescription Details.

### 4.8 Prescription Details Screen (`PrescriptionDetails`)

**Purpose:** Show details of a selected prescription.

**Route parameter:** `prescriptionId`.

**Described functionality:** - Displays the selected prescription. -
Shows medicine and dose information from mock prescription data. -
Supports medicine-dose completion. - Persists dose completion state
locally.

This is a demo tracking flow, not a clinical medication-management
system and not a source of medical advice.

### 4.9 Profile Screen (`Profile`)

**Purpose:** Central location for patient profile information and app
preferences.

**Profile management:** - Displays saved patient information. - Provides
an Edit Profile mode. - Saves profile changes locally. - Current profile
format uses a single Full Name field; email is not included in the
current form.

**Quick actions:** - Navigate to Bookings. - Navigate to
Prescriptions. - Navigate to Reminders.

**Appearance:** - Light theme. - Dark theme. - System theme (as
supported by the theme provider).

**Language:** - English (`en`). - Hindi (`hi`). - Telugu (`te`). -
Runtime language changes through i18next. - Selected language is saved
with the patient profile.

**Mock/developer settings:** - Slow network simulation. - Request
failure simulation. - Empty-list simulation.

**Account action:** - Logout removes the locally stored patient profile
and returns the app to registration.

### 4.10 Reminders Screen (`Reminders`)

**Purpose:** Provide the reminder-related area of the demo.

**Current implementation boundary:** - Reminder preferences/data are
persisted locally by the reminder service. - OS-level scheduled
notifications are not implemented in this delivery.

The Reminders screen must therefore not be represented as proof that
Android notifications are scheduled or delivered.

## 5. Mock Services and Local Persistence

The demo uses a mock service layer so the application flows can run
without a production API.

**Described capabilities:** - Configurable mock network latency. -
Configurable request-failure behaviour. - Configurable empty-list
behaviour. - Home configuration caching. - Local patient profile
persistence. - Local booking persistence. - Local prescription-dose
completion persistence. - Axios client foundation for future API
integration.

### Mock settings

Setting Purpose

---

Slow Network Simulates slower service responses
Fail Requests Enables mock request failures
Empty Lists Simulates empty list responses

These settings are intended for development/demo use, not production
operation.

## 6. Setup -- Windows PowerShell

### Prerequisites

Install Node.js 20.19.6, npm 11.6.x (recommended), Java 17, Android
Studio, Android SDK Platform 35 and compatible Build Tools. Configure an
Android emulator or physical device.

Set `ANDROID_HOME` to the Android SDK directory and add these folders to
Windows `Path`:

- `%ANDROID_HOME%\platform-tools`
- `%ANDROID_HOME%\emulator`

### Install dependencies

Run from the project root:

```powershell
cd TapzaCare
Copy-Item .env.example .env
npm install
npx react-native doctor
```

Review the doctor output and resolve any missing Java, SDK, or device
configuration.

### Start Metro

Terminal 1:

```powershell
npm start
```

### Run Android

Terminal 2:

```powershell
npm run android
```

## 7. Validation and APK Build

### TypeScript

```powershell
npm run typecheck
```

### Tests

```powershell
npm test
```

### Lint

```powershell
npm run lint
```

### Debug APK

From the project root:

```powershell
cd android
.\gradlew.bat assembleDebug
```

Expected output:

```text
android\app\build\outputs\apk\debug\app-debug.apk
```

Treat the APK as built only after Gradle completes successfully and the
output file is present.

## 8. Known Limitations and Delivery Status

### 8.1 Native Android scaffold

The delivered Android Gradle files are a minimal scaffold, not an
official React Native CLI-generated native wrapper. The Android build is
therefore not confirmed as ready.

In a network-enabled environment, generate the native project:

```powershell
cd ..
npx @react-native-community/cli@latest init TapzaCare --version 0.81.5 --skip-install
```

Then merge this delivery's application source, package configuration,
entry point, configuration, and documentation into the generated native
project.

**Do not overwrite the newly generated `android/` directory with the
minimal scaffold.**

The native bootstrap step is required before treating the project as
Android build-ready.

### 8.2 Backend

- No production backend URL or credentials were supplied.
- Mock services are active for the described demo flows.
- Axios is a client foundation.
- A production API mode or complete real-backend integration is not
  confirmed.

### 8.3 Reminders

- Reminder preferences/data are stored locally.
- Android OS-level scheduled notifications are not implemented.

### 8.4 UI and device verification

The following are not included or not confirmed: - Actual booking
success animation. - Dedicated skeleton-loading component. - Screenshot
evidence. - Emulator screen recording. - Physical-device test evidence.

### 8.5 API contract

The exact original assignment API schema was not attached to the
delivery description. The mock service contract must be checked against
the assignment specification before claiming exact API compatibility.

## 9. Suggested Source Structure

The following is a logical overview of the described application
structure. Confirm exact filenames and additional files against the
actual project directory.

```text
TapzaCare/
├── android/
├── src/
│   ├── components/
│   │   └── ui.tsx
│   ├── data/
│   │   └── mock configuration and data
│   ├── i18n/
│   │   └── localization and translations
│   ├── screens/
│   │   ├── RegisterScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── DoctorsScreen.tsx
│   │   ├── DoctorDetailsScreen.tsx
│   │   ├── BookingScreen.tsx
│   │   ├── BookingsScreen.tsx
│   │   ├── PrescriptionsScreen.tsx
│   │   ├── PrescriptionDetailsScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   └── RemindersScreen.tsx
│   ├── services/
│   │   ├── apiClient.ts
│   │   ├── mockApi.ts
│   │   ├── reminderService.ts
│   │   └── storage.ts
│   ├── theme/
│   └── types/
├── App.tsx
├── index.js
├── package.json
└── README.md
```

## 10. Handover and Test Checklist

- [ ] Confirm Node.js and Java versions.
- [ ] Run `npm install`.
- [ ] Run `npx react-native doctor`.
- [ ] Generate/verify the official React Native native project
      scaffold.
- [ ] Confirm Android SDK and emulator/device configuration.
- [ ] Run `npm run typecheck`.
- [ ] Run `npm test`.
- [ ] Run `npm run lint`.
- [ ] Launch on an Android emulator or physical device.
- [ ] Test registration and local profile persistence.
- [ ] Test Home configuration switching.
- [ ] Test doctor listing, specialty discovery, and doctor details.
- [ ] Test date/slot selection and booking conflict handling.
- [ ] Test Bookings and prescription flows.
- [ ] Test medicine-dose completion persistence.
- [ ] Test profile editing, theme switching, and language switching.
- [ ] Test mock network settings.
- [ ] Communicate reminder/notification limitations.
- [ ] Capture screenshots and an emulator/device recording if required
      by the assignment.

## 11. Project Summary

Tapza Care demonstrates a multi-screen healthcare appointment and
prescription experience using React Native CLI, TypeScript, mock
services, and local persistence. The described demo includes
registration, a configurable home dashboard, doctor discovery,
appointment booking, booking history, prescription viewing,
medicine-dose tracking, profile preferences, and reminder-related
functionality.

It is suitable as a **demo and project handover baseline**, subject to
the native Android scaffold, backend integration, notification
implementation, and device-verification limitations documented above.
