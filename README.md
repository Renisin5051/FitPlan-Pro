# FitPlan Pro — Android Fitness & Nutrition App

A science-based fitness tracking app with multi-user support, workout planning, and calorie tracking.

## Features

### Workout Planning
- **11 categories**: Push, Pull, Legs, Upper, Lower, Arms, Shoulders, Abs, Cardio, Full Body
- **10+ split templates**: PPL (3 or 6 day), Upper/Lower, Full Body, Bro Split, Cardio-focused, Custom
- **3 time slots**: 30 min, 60 min, 90 min workouts
- **80+ exercises** with sets, reps, rest times, tips, and difficulty levels
- **Custom exercise selection**: Add, remove, adjust sets per exercise
- **Personalized based on**: Experience level, equipment availability, goal

### Nutrition Tracking
- **BMR/TDEE calculation** using Harris-Benedict equation
- **Goal-based calorie targets**: Bulk (+15%), Cut (-20%), Recomp (-10%), Maintain
- **Macro calculation**: Protein (1.6-2.3g/kg), Fat (20-35%), Carbs (remainder)
- **40+ foods** in database with protein, carbs, fat, fiber, sugar, sodium
- **Portion sizing**: Adjust portions to track accurate intake
- **Quick add**: Add calories without macros (100/200/300/400/500/700 kcal)
- **Manual entry**: Custom protein/carbs/fat/calories
- **Daily tracking**: Real-time macro progress bars

### Multi-User Support
- Create multiple user profiles
- Each user has independent:
  - Personal info (age, height, weight, gender)
  - Goals (bulk, cut, recomp, maintain)
  - Experience level (beginner/intermediate/advanced)
  - Training preferences (days/week, workout duration, split type)
  - Equipment availability
  - Activity level
  - Calorie and macro targets
  - Workout history and food logs

### Settings
- Dark/light mode toggle
- Notification preferences
- Workout and meal reminders
- App info and stats

## Science Basis

### Workouts (ACSM Guidelines)
- 10+ sets per week per muscle group for hypertrophy
- Compound lifts first (multi-joint before isolation)
- 60-120 seconds rest between sets
- Full range of motion
- 6-12 rep range for most exercises, 3-5 for strength
- Stop 1-3 reps short of failure for compounds

### Nutrition (Evidence-Based)
- Protein: 1.6-2.3g/kg body weight (higher for cutting)
- Fat: 20-35% of total calories
- Carbs: Remainder (fuel for training)
- Bulk: 10-20% surplus above TDEE
- Cut: 10-25% deficit below TDEE
- Expected weekly change: 0.25-0.5% body weight

## Project Structure

```
A:/FitnessApp/
├── app.json                 # Expo config
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript config
├── assets/                  # Images (placeholder)
├── src/
│   ├── types.ts             # TypeScript types
│   ├── store.ts             # Zustand state management
│   ├── exercises.ts         # 80+ exercise database
│   ├── nutrition.ts         # Food database + macro calc
│   └── screens/
│       ├── HomeScreen.tsx           # Dashboard
│       ├── workout/
│       │   ├── WorkoutScreen.tsx    # Browse/workouts
│       │   ├── WorkoutBuilder.tsx   # Build workout
│       │   └── WorkoutDaySelector.tsx # Weekly planner
│       ├── nutrition/
│       │   ├── NutritionScreen.tsx  # Calorie overview
│       │   ├── FoodLogScreen.tsx    # Log food entries
│       │   ├── FoodDatabaseScreen.tsx # Browse foods
│       │   └── CalorieCalculator.tsx # TDEE/macro calc
│       └── profile/
│           ├── ProfileScreen.tsx    # User management
│           ├── UserProfileSetup.tsx # Profile creation wizard
│           └── SettingsScreen.tsx   # App settings
└── README.md
```

## Build Instructions

### Prerequisites
- Node.js 18+ installed
- npm or yarn
- Android Studio (for APK build) or use EAS Build

### Option 1: EAS Build (Cloud APK Build)
1. Install EAS CLI: `npm install -g @expo/eas-cli`
2. Login: `eas login`
3. Configure: `eas build:configure`
4. Build APK: `eas build --platform android --profile production`
5. Download from EAS dashboard

### Option 2: Local Build with Expo
1. `cd A:/FitnessApp`
2. `npm install`
3. `npx expo start`
4. Scan QR code with Expo Go app on your phone
5. For APK: `npx expo export --platform android`

### Option 3: Bare React Native Build
1. `npx react-native init`
2. Copy source files
3. Build with Android Studio

## Known Limitations & TODO

- [ ] Camera/food photo recognition requires ML model integration (not yet available)
- [ ] Watch Bluetooth integration requires specific SDK (Fitbit/Garmin/Apple Watch)
- [ ] Real APK build requires EAS credentials or Android keystore setup
- [ ] Local storage is in-memory (Zustand); persist to AsyncStorage for offline
- [ ] Push notifications need Firebase/Expo setup
- [ ] Icons and splash screens need proper resolution (512x512, 1024x1024)

## Getting Started

1. Install dependencies: `npm install`
2. Start app: `npx expo start`
3. Open with Expo Go on your phone
4. Create user profiles
5. Customize workouts and track nutrition

## Tech Stack

- **React Native** 0.76
- **Expo Router** for navigation
- **Zustand** for state management
- **TypeScript** for type safety
- **Harris-Benedict** for BMR calculation
- **ACSM guidelines** for exercise programming

## License

Personal use. Not for redistribution.
