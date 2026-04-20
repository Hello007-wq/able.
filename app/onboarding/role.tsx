import { router } from "expo-router";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { OrnamentBackground, PrimaryButton, TopGlow } from "@/components/Design";
import { Role, useOnboarding } from "@/components/OnboardingContext";

const roles: { key: Role; icon: string; tint: string }[] = [
  { key: "Learner", icon: "🧑‍🎓", tint: "#E9D39F" },
  { key: "Caregiver", icon: "♿", tint: "#A7BED2" },
  { key: "Teacher", icon: "👩‍🏫", tint: "#A7BED2" },
];

export default function RoleScreen() {
  const { data, setData } = useOnboarding();

  return (
    <SafeAreaView style={styles.safeArea}>
      <TopGlow />
      <OrnamentBackground />
      <ScrollView contentContainerStyle={styles.container}>
        <Image source={require("../../assets/images/able-logo.jpg")} style={styles.logo} />
        <Text style={styles.title}>
          <Text style={styles.blue}>Choose Your </Text>
          <Text style={styles.gold}>Role</Text>
        </Text>

        {roles.map((role) => {
          const active = data.role === role.key;
          return (
            <Pressable
              key={role.key}
              onPress={() => setData((prev) => ({ ...prev, role: role.key }))}
              style={[
                styles.roleRow,
                { backgroundColor: active ? "#E9D39F" : role.tint },
              ]}
            >
              <Text style={styles.icon}>{role.icon}</Text>
              <Text style={styles.roleText}>{role.key}</Text>
            </Pressable>
          );
        })}

        <PrimaryButton label="NEXT" onPress={() => router.push("/onboarding/accessibility")} />
        <View style={styles.bullets}>
          <Text style={styles.bullet}>■ Text-to-Speech(TTS active) - everything is read aloud.</Text>
          <Text style={styles.bullet}>■ Speech-to-Text(STT active) - users can speak their answers.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F2F2F2" },
  container: { padding: 20, paddingBottom: 30, gap: 14 },
  logo: { width: 150, height: 120, alignSelf: "center", marginTop: 26, marginBottom: 6 },
  title: { textAlign: "center", fontSize: 52, fontWeight: "800", marginBottom: 8 },
  blue: { color: "#0E4F8D" },
  gold: { color: "#F2AB00" },
  roleRow: {
    minHeight: 78,
    borderWidth: 1,
    borderColor: "#0E4F8D",
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    gap: 10,
  },
  icon: { fontSize: 30 },
  roleText: { fontSize: 42, color: "#333" },
  bullets: { marginTop: 10, gap: 8 },
  bullet: { color: "#0E4F8D", fontSize: 17, lineHeight: 28, fontWeight: "600" },
});
