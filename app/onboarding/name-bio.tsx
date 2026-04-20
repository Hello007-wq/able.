import { router } from "expo-router";
import { Image, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { OrnamentBackground, PrimaryButton, TopGlow } from "@/components/Design";
import { useOnboarding } from "@/components/OnboardingContext";

export default function NameBioScreen() {
  const { data, setData } = useOnboarding();

  return (
    <SafeAreaView style={styles.safeArea}>
      <TopGlow />
      <OrnamentBackground />
      <ScrollView contentContainerStyle={styles.container}>
        <Image source={require("../../assets/images/able-logo.jpg")} style={styles.logo} />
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
          placeholderTextColor="#9B9B9B"
        />

        <Text style={styles.fieldLabel}>How old are you</Text>
        <TextInput
          style={[styles.input, styles.cool]}
          value={data.age}
          onChangeText={(text) => setData((prev) => ({ ...prev, age: text }))}
          placeholder="06/07/2009"
          placeholderTextColor="#7D8A99"
        />

        <Text style={styles.fieldLabel}>What&apos;s your nickname?</Text>
        <TextInput
          style={[styles.input, styles.cool]}
          value={data.nickname}
          onChangeText={(text) => setData((prev) => ({ ...prev, nickname: text }))}
          placeholder="jimmy"
          placeholderTextColor="#7D8A99"
        />

        <Text style={styles.bioHint}>Do you want to tell us something about yourself</Text>
        <View style={styles.bioBox} />

        <PrimaryButton label="NEXT" onPress={() => router.push("/onboarding/name-bio-photo")} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F2F2F2" },
  container: { padding: 20, paddingTop: 44, paddingBottom: 30 },
  logo: { width: 118, height: 100, alignSelf: "center", marginBottom: 16 },
  title: { textAlign: "center", fontWeight: "800", fontSize: 52, marginBottom: 14 },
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
  bioHint: {
    color: "#0E4F8D",
    fontStyle: "italic",
    fontSize: 15,
    marginBottom: 8,
  },
  bioBox: {
    minHeight: 90,
    backgroundColor: "#A7BED2",
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    marginBottom: -6,
  },
});
