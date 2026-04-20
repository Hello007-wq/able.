import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { OnboardingProvider } from "@/components/OnboardingContext";

export default function RootLayout() {
  return (
    <OnboardingProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding/welcome" />
        <Stack.Screen name="onboarding/role" />
        <Stack.Screen name="onboarding/accessibility" />
        <Stack.Screen name="onboarding/support" />
        <Stack.Screen name="onboarding/account" />
        <Stack.Screen name="onboarding/name-bio" />
        <Stack.Screen name="onboarding/name-bio-photo" />
        <Stack.Screen name="onboarding/name-bio-connect" />
        <Stack.Screen name="onboarding/name-bio-qr" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="lesson/home" />
        <Stack.Screen name="lesson/grades" />
        <Stack.Screen name="lesson/notes-empty" />
        <Stack.Screen name="lesson/notes-list" />
        <Stack.Screen name="lesson/note-detail" />
        <Stack.Screen name="lesson/resources-empty" />
        <Stack.Screen name="lesson/resources-list" />
        <Stack.Screen name="lesson/guardian-notes" />
      </Stack>
    </OnboardingProvider>
  );
}
