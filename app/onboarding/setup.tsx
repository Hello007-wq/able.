import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useOnboarding } from "@/components/OnboardingContext";
import { Role } from "@/components/OnboardingContext";
import { colors } from "@/constants/theme";

const roles: Role[] = ["Learner", "Caregiver", "Teacher"];
const accessibilityOptions = ["Vision", "Hearing", "Movement", "Learning"];
const supportOptions = [
  "Text-to-Speech",
  "High Contrast",
  "Large Text",
  "Simple Language",
  "Haptic Prompts",
];

export default function SetupScreen() {
  const { data, setData } = useOnboarding();
  const canContinue = data.accountName.trim().length > 0 && !!data.role;

  function toggleItem(items: string[], value: string) {
    if (items.includes(value)) {
      return items.filter((item) => item !== value);
    }
    return [...items, value];
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.header}>Set up your account</Text>

        <Text style={styles.sectionTitle}>Choose your role</Text>
        <View style={styles.rowWrap}>
          {roles.map((role) => {
            const selected = data.role === role;
            return (
              <Pressable
                key={role}
                onPress={() => setData((prev) => ({ ...prev, role }))}
                style={[styles.chip, selected && styles.chipSelected]}
              >
                <Text
                  style={[styles.chipText, selected && styles.chipTextSelected]}
                >
                  {role}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>Accessibility needs</Text>
        {accessibilityOptions.map((item) => {
          const selected = data.accessibilityNeeds.includes(item);
          return (
            <Pressable
              key={item}
              onPress={() =>
                setData((prev) => ({
                  ...prev,
                  accessibilityNeeds: toggleItem(prev.accessibilityNeeds, item),
                }))
              }
              style={styles.optionRow}
            >
              <View style={[styles.checkbox, selected && styles.checkboxSelected]}>
                {selected ? <Text style={styles.checkMark}>✓</Text> : null}
              </View>
              <Text style={styles.optionText}>{item}</Text>
            </Pressable>
          );
        })}

        <Text style={styles.sectionTitle}>Support preferences</Text>
        {supportOptions.map((item) => {
          const selected = data.supportPreferences.includes(item);
          return (
            <Pressable
              key={item}
              onPress={() =>
                setData((prev) => ({
                  ...prev,
                  supportPreferences: toggleItem(prev.supportPreferences, item),
                }))
              }
              style={styles.optionRow}
            >
              <View style={[styles.checkbox, selected && styles.checkboxSelected]}>
                {selected ? <Text style={styles.checkMark}>✓</Text> : null}
              </View>
              <Text style={styles.optionText}>{item}</Text>
            </Pressable>
          );
        })}

        <Text style={styles.sectionTitle}>Account name</Text>
        <TextInput
          placeholder="Enter your name"
          value={data.accountName}
          onChangeText={(text) => setData((prev) => ({ ...prev, accountName: text }))}
          style={styles.input}
        />

        <Pressable
          disabled={!canContinue}
          onPress={() => router.replace("/(tabs)")}
          style={[styles.nextButton, !canContinue && styles.nextButtonDisabled]}
        >
          <Text style={styles.nextButtonText}>Next</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    padding: 20,
    paddingBottom: 36,
  },
  header: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.text,
    marginTop: 14,
    marginBottom: 10,
  },
  rowWrap: {
    flexDirection: "row",
    gap: 10,
    flexWrap: "wrap",
  },
  chip: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: "#fff",
  },
  chipSelected: {
    borderColor: colors.primary,
    backgroundColor: "#EAF0FF",
  },
  chipText: {
    color: colors.text,
    fontWeight: "600",
  },
  chipTextSelected: {
    color: colors.primaryDark,
  },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    backgroundColor: "#fff",
  },
  checkboxSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  checkMark: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 14,
    lineHeight: 14,
  },
  optionText: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "500",
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.text,
  },
  nextButton: {
    marginTop: 24,
    backgroundColor: colors.primary,
    borderRadius: 12,
    alignItems: "center",
    paddingVertical: 14,
  },
  nextButtonDisabled: {
    backgroundColor: "#A9B9EA",
  },
  nextButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
