import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CardShell, OrnamentBackground, PrimaryButton, StepDots, TopGlow } from "@/components/Design";
import { useOnboarding } from "@/components/OnboardingContext";

const options = [
  "read text aloud",
  "convert speech to text",
  "sign language videos",
  "large text/High contrast",
  "vibration feedback",
];

export default function SupportScreen() {
  const { data, setData } = useOnboarding();

  const toggle = (value: string) =>
    setData((prev) => ({
      ...prev,
      supportPreferences: prev.supportPreferences.includes(value)
        ? prev.supportPreferences.filter((item) => item !== value)
        : [...prev.supportPreferences, value],
    }));

  return (
    <SafeAreaView style={styles.safeArea}>
      <TopGlow />
      <OrnamentBackground />
      <ScrollView contentContainerStyle={styles.container}>
        <CardShell>
          <View style={styles.badge} />
          <Text style={styles.title}>Support Preferences</Text>
          {options.map((item) => {
            const selected = data.supportPreferences.includes(item);
            return (
              <Pressable key={item} style={styles.row} onPress={() => toggle(item)}>
                <View style={[styles.checkbox, selected && styles.checkboxActive]} />
                <Text style={styles.label}>{item}</Text>
              </Pressable>
            );
          })}
          <StepDots current={1} />
        </CardShell>
        <PrimaryButton label="NEXT" onPress={() => router.push("/onboarding/account")} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F2F2F2" },
  container: { paddingHorizontal: 20, paddingBottom: 30 },
  badge: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#0E4F8D",
    marginBottom: 16,
  },
  title: { color: "#0E4F8D", fontWeight: "800", fontSize: 49, marginBottom: 12 },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 10, gap: 12 },
  checkbox: {
    width: 30,
    height: 30,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: "#0E4F8D",
    backgroundColor: "#fff",
  },
  checkboxActive: { backgroundColor: "#0E4F8D" },
  label: { fontSize: 39, color: "#1F1F1F" },
});
