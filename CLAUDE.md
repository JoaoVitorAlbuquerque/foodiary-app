# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Important: Expo Version

**Always read the exact versioned docs at https://docs.expo.dev/versions/v54.0.0/ before writing any code.** Expo APIs change between versions; do not rely on training data or generic Expo patterns.

## Commands

```bash
npm start           # Start Expo dev server (interactive menu for platform)
npm run android     # Start with Android emulator
npm run ios         # Start with iOS simulator
npm run typecheck   # Run TypeScript type checking (tsc --noEmit)
npx eslint .        # Run ESLint
```

There is no test suite configured. TypeScript strict mode is enabled.

## Path Aliases

Two path aliases are configured in [tsconfig.json](tsconfig.json):

- `@ui/*` → `src/ui/*`
- `@app/*` → `src/app/*`

Always use these aliases for imports across layer boundaries.

## Architecture

The app is a React Native / Expo 54 app with the new architecture enabled (`newArchEnabled: true`).

### Layer structure

```
src/
  App.tsx                      # Root: fonts, GestureHandlerRootView, SafeAreaProvider
  app/
    navigation/                # React Navigation stacks (AuthStack)
    types/                     # Domain types (Goal, Gender enums)
  ui/
    components/                # Shared UI components
    screens/                   # Screen-level components grouped by feature
    styles/
      theme/index.ts           # Single source of truth for colors, fontFamily, fontSize
      utils/createVariants.ts  # Utility for variant-based StyleSheet composition
    utils/                     # Pure formatting helpers (formatDecimal, formatDateToAPI, etc.)
```

### Navigation

Two nested navigators:

1. **AuthStack** (`src/app/navigation/AuthStack.tsx`) — top-level native stack with `Greetings` and `Onboarding` screens.
2. **OnboardingStack** (`src/ui/screens/Onboarding/OnboardingStack.tsx`) — an independent nested `NavigationContainer` (using `NavigationIndependentTree`) that houses the multi-step onboarding flow. A `createNavigationContainerRef` named `onboardingNavigation` is used to navigate imperatively from outside the tree.

### Onboarding flow

Steps are ordered in `src/ui/screens/Onboarding/steps.ts`. Navigation between steps is driven by `OnboardingProvider` (`src/ui/screens/Onboarding/context/OnboardingProvider.tsx`), which tracks `currentStepIndex` and calls `onboardingNavigation.navigate(nextStep)` imperatively. The `useOnboarding()` hook exposes `nextStep`, `previousStep`, and `currentStepIndex` to each step screen.

Each step is built from composable `Step*` sub-components (`Step`, `StepHeader`, `StepTitle`, `StepSubtitle`, `StepContent`, `StepFooter`) defined in `src/ui/screens/Onboarding/components/Step/`.

### Styling conventions

- All design tokens (colors, font sizes, font families) come from `theme` in `src/ui/styles/theme/index.ts`. Do not hardcode values.
- `createVariants` (`src/ui/styles/utils/createVariants.ts`) is used to build variant-aware `StyleSheet` factories, similar to CVA. Use it for any component that has multiple visual variants.
- Styles live in a `styles.ts` sibling file alongside each component's `index.tsx`.

### Component conventions

- `AppText` wraps `Text` and enforces the design system font (`HostGrotesk`). Use it instead of `<Text>`.
- `Button` supports `variant`, `size`, `isLoading`, and `leftIcon` props. It handles Android ripple and iOS opacity press states internally.
- `RadioGroup` / `RadioGroupItem` / `RadioGroupIcon` / `RadioGroupLabel` / `RadioGroupDescription` are compound components that share state via React context. Use them for any single-selection option list.

### Key dependencies

| Package | Purpose |
|---|---|
| `@react-navigation/native-stack` | Navigation |
| `react-native-reanimated` ~4 + `react-native-worklets` | Animations |
| `@gorhom/bottom-sheet` | Bottom sheet (sign-in) |
| `@react-native-community/datetimepicker` | Date picker in BirthDateStep |
| `lucide-react-native` | Icons |
| `react-native-svg` | SVG support (required by lucide) |
