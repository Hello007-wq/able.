import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { OrnamentBackground, PrimaryButton, TopGlow } from "@/components/Design";
import { useOnboarding } from "@/components/OnboardingContext";

export default function NameBioConnectScreen() {
  const { data, setData } = useOnboarding();

  return (
    <SafeAreaView style={styles.safeArea}>
      <TopGlow />
      <OrnamentBackground />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.avatar} />
        <View style={styles.banner}>
          <View style={styles.miniAvatar} />
          <Text style={styles.bannerText}>Do You Want to connect with a learner now?</Text>
          <Pressable onPress={() => router.push("/onboarding/name-bio-qr")}>
            <Text style={styles.check}>✅</Text>
          </Pressable>
          <Pressable onPress={() => router.replace("/(tabs)")}>
            <Text style={styles.cross}>❌</Text>
          </Pressable>
        </View>
        <Text style={styles.title}>
          <Text style={styles.blue}>Name &amp; </Text>
          <Text style={styles.gold}>Bio</Text>
        </Text>
        <Text style={styles.fieldLabel}>What is your name</Text>
        <TextInput
          style={[styles.input, styles.warm]}
          value={data.accountName}
          onChangeText={(text) => setData((prev) => ({ ...prev, accountName: text }))}
          placeholder="full name"
        />
        <Text style={styles.fieldLabel}>How old are you</Text>
        <TextInput
          style={[styles.input, styles.cool]}
          value={data.age}
          onChangeText={(text) => setData((prev) => ({ ...prev, age: text }))}
          placeholder="06/07/2009"
        />
        <Text style={styles.fieldLabel}>What is your email?</Text>
        <TextInput
          style={[styles.input, styles.cool]}
          value={data.email}
          onChangeText={(text) => setData((prev) => ({ ...prev, email: text }))}
          placeholder="ablebility2025@gmail.com"
        />
        <PrimaryButton label="NEXT" onPress={() => router.replace("/(tabs)")} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F2F2F2" },
  container: { padding: 20, paddingTop: 70, paddingBottom: 30 },
  avatar: {
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: "#CFCFCF",
    alignSelf: "center",
    borderWidth: 2,
    borderColor: "#4A4A4A",
  },
  banner: {
    marginTop: -20,
    backgroundColor: "#0E4F8D",
    minHeight: 74,
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
  },
  miniAvatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: "#D9D9D9" },
  bannerText: { color: "#fff", flex: 1, fontSize: 12 },
  check: { fontSize: 20 },
  cross: { fontSize: 20 },
  title: { textAlign: "center", fontWeight: "800", fontSize: 52, marginVertical: 14 },
  blue: { color: "#0E4F8D" },
  gold: { color: "#F2AB00" },
  fieldLabel: { fontSize: 20, fontWeight: "500", color: "#1E1E1E", marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#0E4F8D",
    borderRadius: 6,
    minHeight: 52,
    paddingHorizontal: 14,
    fontSize: 18,
    marginBottom: 16,
  },
  warm: { backgroundColor: "#E9D39F" },
  cool: { backgroundColor: "#A7BED2" },
});
