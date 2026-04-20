import { Ionicons } from "@expo/vector-icons";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useOnboarding } from "@/components/OnboardingContext";

export default function ProfileScreen() {
  const { data } = useOnboarding();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.back}>
          <Ionicons name="arrow-back" size={26} color="#3A3A3A" />
        </View>
        <Text style={styles.title}>Profile</Text>
        <View style={styles.avatarWrap}>
          <View style={styles.avatar} />
          <View style={styles.editDot}>
            <Ionicons name="create" size={12} color="#0E4F8D" />
          </View>
        </View>
        <Text style={styles.name}>{data.accountName || "Sarah K Mapunga"}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F2F2F2" },
  container: { padding: 20, paddingTop: 56, alignItems: "center", minHeight: "100%" },
  back: { alignSelf: "flex-start" },
  title: { marginTop: 8, fontSize: 46, fontWeight: "800", color: "#333" },
  avatarWrap: { marginTop: 10, position: "relative" },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: "#F2AB00",
    backgroundColor: "#D0D0D0",
  },
  editDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#F2AB00",
    position: "absolute",
    right: 10,
    bottom: -2,
    alignItems: "center",
    justifyContent: "center",
  },
  name: { marginTop: 16, fontSize: 24, color: "#333" },
});
