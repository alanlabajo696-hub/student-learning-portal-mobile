# Student Learning Portal – Mobile Application

A React Native mobile companion application for the Student Learning Portal, developed using Expo and TypeScript.

The application connects to the existing Laravel backend through RESTful API endpoints, allowing students to authenticate, browse courses, manage course enrollments, and participate in academic discussions using an Android device.

## Project Overview

The Student Learning Portal Mobile Application is designed to extend the functionality of the Laravel-based Student Learning Portal to Android devices.

It uses Laravel Sanctum for token-based authentication and communicates with the existing Laravel backend. Course information, enrollment operations, and discussion records are retrieved and processed through the backend and stored in the same MySQL database used by the web application.

The mobile application does not use a separate backend or independent database.

## Main Features

### 1. User Authentication
- Student login.
- Student registration.
- Token-based authentication using Laravel Sanctum.
- Persistent login sessions using Expo SecureStore.
- Logout functionality.
- Authentication state restoration when reopening the application.

### 2. Dashboard
- Personalized student welcome message.
- Navigation to course management.
- Navigation to academic discussions.
- Connection status information.
- Logout functionality.

### 3. Course Management
- Retrieve and display courses from the Laravel backend.
- View available courses.
- View currently enrolled courses.
- Open individual course details.
- Enroll in a course.
- Unenroll from a course.
- Display course enrollment status.

### 4. Academic Discussions
- Retrieve discussion posts from the Laravel backend.
- Display discussion information and authors.
- Create discussion posts.
- Update existing discussion posts.
- Display loading and error states.
- Refresh discussion information from the backend.

### 5. User Experience and Error Handling
- Loading indicators while retrieving data.
- Pull-to-refresh functionality.
- Error messages for failed requests.
- Authentication handling for protected endpoints.
- Input handling for login, registration, and discussion forms.
- Organized screen navigation using Expo Router.

## Technologies Used

| Technology | Purpose |
|---|---|
| React Native | Mobile application interface |
| Expo SDK 54 | Mobile development platform |
| TypeScript | Application programming language |
| Expo Router | Screen navigation |
| Laravel REST API | Communication with the backend |
| Laravel Sanctum | API token authentication |
| Expo SecureStore | Secure storage of authentication tokens |
| MySQL | Application database through Laravel |
| Git and GitHub | Source control and project hosting |
| Expo Application Services | Android APK builds |

## Application Screens

The mobile application includes the following main screens:

| Screen | File | Purpose |
|---|---|---|
| Login | `app/login.tsx` | Student authentication |
| Registration | `app/register.tsx` | Student account registration |
| Dashboard | `app/dashboard.tsx` | Main application navigation |
| Courses | `app/courses.tsx` | Course listing and enrollment management |
| Course Details | `app/course-details.tsx` | Individual course information |
| Discussions | `app/discussions.tsx` | View, create, and update discussion posts |

## Project Structure

```text
student-learning-portal-mobile/
├── app/
│   ├── _layout.tsx
│   ├── index.tsx
│   ├── login.tsx
│   ├── register.tsx
│   ├── dashboard.tsx
│   ├── courses.tsx
│   ├── course-details.tsx
│   ├── discussions.tsx
│   ├── event.tsx
│   └── eventdetails.tsx
├── context/
│   └── AuthContext.tsx
├── assets/
├── api.ts
├── app.json
├── eas.json
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

**Main application files:**

- `app/_layout.tsx` – Configures the application's navigation layout.
- `app/index.tsx` – Application entry screen and authentication navigation.
- `app/login.tsx` – Student login interface.
- `app/register.tsx` – Student registration interface.
- `app/dashboard.tsx` – Main student dashboard.
- `app/courses.tsx` – Course listing and enrollment operations.
- `app/course-details.tsx` – Individual course details.
- `app/discussions.tsx` – Discussion listing, creation, and updating.
- `context/AuthContext.tsx` – Manages authentication state and session persistence.
- `api.ts` – Central API configuration, requests, and backend integration.
- `app.json` – Expo application configuration.
- `eas.json` – Expo Application Services build configuration.

## Related Laravel Backend

The mobile application depends on the Laravel backend repository:

**Laravel Backend and Web Application:**

https://github.com/alanlabajo696-hub/student-learning-portal

The backend provides authentication, course management, discussion operations, and database integration.

**Mobile Application Repository:**

https://github.com/alanlabajo696-hub/student-learning-portal-mobile

Both projects must be configured to communicate with each other for live application functionality.

## Requirements and Prerequisites

Before running the mobile application, install:

- Node.js and npm.
- Git.
- Expo-compatible development environment.
- Android device or Android emulator.
- A running instance of the Laravel backend.
- MySQL configured for the Laravel backend.

## Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/alanlabajo696-hub/student-learning-portal-mobile.git
cd student-learning-portal-mobile
git checkout feature/student-learning-mobile
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure the Laravel API URL

Open `api.ts` and locate the API base URL configuration.

Update it to point to the computer running the Laravel backend:

```typescript
const API_URL = 'http://YOUR_COMPUTER_IP:8000/api';
```

Replace `YOUR_COMPUTER_IP` with the actual local IP address of the computer running Laravel.

The mobile device and backend computer must be able to communicate over the same network.

### Step 4: Start the Laravel Backend

Open the Laravel project and ensure that MySQL is running.

Start the Laravel server:

```bash
php artisan serve --host=0.0.0.0 --port=8000
```

### Step 5: Start the Mobile Application

From the mobile project directory, run:

```bash
npx expo start
```

Open the application on a compatible Android device or emulator.

## Android APK Generation

The project uses Expo Application Services (EAS Build) to generate an installable Android APK.

The preview build profile is configured for APK distribution.

To generate an APK:

```bash
eas build --platform android --profile preview
```

After the cloud build completes, download the APK from the Expo build page and install it on a compatible Android device.

**Important:** The installed application requires access to the Laravel backend for authentication, live course information, enrollment operations, and discussion functionality.

## API Integration

The mobile application communicates with the Laravel REST API using HTTP requests.

The API integration includes:

- User registration and authentication.
- Retrieval of authenticated user information.
- Course listing and course details.
- Course enrollment and unenrollment.
- Discussion retrieval.
- Discussion creation and updating.
- Authentication token handling.
- API response and error handling.

Authentication tokens are stored using Expo SecureStore and attached to protected API requests through the central API module.

For complete endpoint information, refer to the backend documentation:

[Laravel API Documentation](https://github.com/alanlabajo696-hub/student-learning-portal/blob/feature/mobile-api/docs/API_DOCUMENTATION.md)

## Testing and Integration

The following mobile application functions have been tested during development:

- Login and registration screens.
- Persistent authentication sessions.
- Course listing and course details.
- Course enrollment and unenrollment.
- Discussion retrieval.
- Creating discussion posts.
- Updating discussion posts.
- Communication with the Laravel backend from a physical Android device.
- Installation and operation of the generated Android APK.

The mobile application's course and discussion operations communicate with the same Laravel backend and MySQL database used by the web application.

## Academic Project Information

**Course:** FREE ELEC. 104 – Integrative Programming and Technologies 2

**Institution:** Northeastern Cebu Colleges, Inc.

**Project:** Student Learning Portal

**Mobile Framework:** React Native with Expo

**Backend:** Laravel 12

**Database:** MySQL

**API Authentication:** Laravel Sanctum

---

*Student Learning Portal – Bringing Academic Learning and Interaction to Mobile Devices.*
