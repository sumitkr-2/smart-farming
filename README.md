
# Server-Together- React Native Donation App

This is a React Native (Expo) implementation of the Sevaarth Donation Android application.

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Firebase account

## Setup Instructions

1. **Install dependencies:**
   ```bash
   cd sevaarth-rn
   npm install
   ```

2. **Configure Firebase:**
   - Create a new Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication (Email/Password provider)
   - Enable Realtime Database
   - Enable Storage
   - Copy your Firebase config values
   - Update `src/config/firebase.ts` with your Firebase configuration

3. **Configure Firebase Rules:**

   **Realtime Database Rules:**
   ```json
   {
     "rules": {
       "Users": {
         "$uid": {
           ".read": "auth != null",
           ".write": "auth != null && auth.uid == $uid"
         }
       },
       "Organisation": {
         "$uid": {
           ".read": "auth != null",
           ".write": "auth != null"
         }
       },
       "Events": {
         ".read": "auth != null",
         ".write": "auth != null"
       },
       "OrgDonations": {
         "$uid": {
           ".read": "auth != null",
           ".write": "auth != null"
         }
       }
     }
   }
   ```

   **Storage Rules:**
   ```json
   rules_version = '2';
   service firebase.storage {
     match /b/{bucket}/o {
       match /{allPaths=**} {
         allow read, write: if request.auth != null;
       }
     }
   }
   ```

4. **Run the app:**
   ```bash
   npm start
   ```

   Or for specific platforms:
   ```bash
   npm run android
   npm run ios
   npm run web
   ```

## Project Structure

```
sevaarth-rn/
├── App.tsx                    # Main entry point
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript configuration
├── src/
│   ├── config/
│   │   └── firebase.ts        # Firebase configuration
│   ├── services/
│   │   └── firebase.ts        # Firebase services
│   ├── types/
│   │   └── index.ts           # TypeScript interfaces
│   ├── context/
│   │   └── AuthContext.tsx    # Authentication context
│   ├── navigation/
│   │   └── AppNavigator.tsx   # Navigation setup
│   └── screens/
│       ├── auth/
│       │   ├── LoginScreen.tsx
│       │   ├── RegisterScreen.tsx
│       │   └── ForgotPasswordScreen.tsx
│       ├── donor/
│       │   ├── DonorDashboardScreen.tsx
│       │   ├── OrgListScreen.tsx
│       │   ├── OrgDetailsScreen.tsx
│       │   ├── DonateFormScreen.tsx
│       │   ├── HostEventScreen.tsx
│       │   └── EventsListScreen.tsx
│       ├── organization/
│       │   ├── OrgDashboardScreen.tsx
│       │   ├── OrgProfileScreen.tsx
│       │   ├── OrgDetailsFormScreen.tsx
│       │   ├── UploadDocumentScreen.tsx
│       │   ├── PreviousDonationsScreen.tsx
│       │   ├── CurrentDonationsScreen.tsx
│       │   └── OrgEventsListScreen.tsx
│       └── common/
│           ├── AboutUsScreen.tsx
│           ├── FAQScreen.tsx
│           └── UpdatePasswordScreen.tsx
```

## Features

### For Donors
- Login/Registration with role selection
- Filter organizations by donation type and location
- View organization details
- Submit donations
- Host events
- View upcoming events
- View FAQs and About section

### For Organizations
- Organization dashboard with verification status
- Complete profile details
- Upload verification documents
- View current and previous donations
- View events
- Update password

## Firebase Data Structure

### Users Node
```
Users/
  {encoded_email}/
    fullName: string
    email: string
    userType: "DONOR" | "ORGANISATION"
    enable: number
```

### Organisation Node
```
Organisation/
  {encoded_email}/
    head: string
    address: string
    city: string
    state: string
    strength: number
    area: number
    food: number
    clothes: number
    medicine: number
    book: number
    blood: number
    money: number
    phone: string
    desc: string
    details_verify: number
    docs_verify: number
    verify: number
    docs_status: number
    image_status: number
    details_status: number
```

### Events Node
```
Events/
  {event_id}/
    event_Details: string
    Date: string
    time: string
    type: string
    state: string
    city: string
```

### OrgDonations Node
```
OrgDonations/
  {encoded_email}/
    {donation_id}/
      name: string
      email: string
      food: string
      clothes: string
      books: string
      medicines: string
      blood: string
      money: string
      date_donated: string
      date_received: string
      complete: boolean
```

## Dependencies

- React Native (Expo SDK 43)
- React Navigation v5
- React Native Paper
- Firebase (React Native Firebase)
- Expo Image Picker
- Expo Mail Composer
- Expo Camera

## License

MIT License

