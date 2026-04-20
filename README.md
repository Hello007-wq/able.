# ABLE Mobile (Expo SDK 54)

React Native Expo app with onboarding + tab navigation using mock data.

## Included

- Splash screen configuration in `app.json`
- Onboarding flow:
  - Welcome screen with `Welcome To ABLE` and `Get Started`
  - Role selection: Learner, Caregiver, Teacher
  - Accessibility needs checkboxes: Vision, Hearing, Movement, Learning
  - Support preferences (5 options)
  - Account name input + `Next` button
- Main app with tabs: Home, Resources, Progress, Profile

## Run

```bash
npm install
npx expo install --fix
npm run start
```

Then press:
- `a` for Android
- `i` for iOS (on macOS)
- `w` for web

## Customize

- Onboarding data model: `components/OnboardingContext.tsx`
- Onboarding screens: `app/onboarding/*`
- Tab screens: `app/(tabs)/*`
