import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CardShell, OrnamentBackground, PrimaryButton, StepDots, TopGlow } from "@/components/Design";
import { useOnboarding } from "@/components/OnboardingContext";

export default function AccountScreen() {
  const { data, setData } = useOnboarding();

  return (
    <SafeAreaView style={styles.safeArea}>
      <TopGlow />
      <OrnamentBackground />
      <ScrollView contentContainerStyle={styles.container}>
        <CardShell>
          <View style={styles.badge} />
          <View style={styles.innerCard}>
            <Text style={styles.label}>Name of the Account</Text>
            <TextInput
              style={[styles.input, styles.nameInput]}
              value={data.accountName}
              onChangeText={(text) => setData((prev) => ({ ...prev, accountName: text }))}
              placeholder=" "
            />
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={[styles.input, styles.passwordInput]}
              value={data.password}
              secureTextEntry
              onChangeText={(text) => setData((prev) => ({ ...prev, password: text }))}
              placeholder=" "
            />
            <Pressable style={styles.linkTag}>
              <Text style={styles.linkText}>link</Text>
            </Pressable>
          </View>
          <StepDots current={0} />
        </CardShell>
        <PrimaryButton label="NEXT" onPress={() => router.push("/onboarding/name-bio")} />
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
    marginBottom: 14,
  },
  innerCard: {
    backgroundColor: "#F3F3F3",
    borderRadius: 12,
    padding: 16,
    position: "relative",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  label: { fontSize: 17, color: "#1F1F1F", marginBottom: 6, fontWeight: "500" },
  input: {
    borderWidth: 1,
    borderColor: "#0E4F8D",
    borderRadius: 6,
    minHeight: 54,
    marginBottom: 12,
  },
  nameInput: { backgroundColor: "#E9D39F" },
  passwordInput: { backgroundColor: "#A7BED2", marginBottom: 16 },
  linkTag: {
    position: "absolute",
    right: 12,
    bottom: 12,
    backgroundColor: "#0E4F8D",
    borderRadius: 10,
    width: 54,
    height: 54,
    alignItems: "center",
    justifyContent: "center",
  },
  linkText: { color: "#fff", fontWeight: "700", fontSize: 14 },
});
