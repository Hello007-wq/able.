import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/constants/theme";

const progressCards = [
  { label: "Lessons Completed", value: "7" },
  { label: "Weekly Goal", value: "70%" },
  { label: "Support Sessions", value: "2" },
];

export default function ProgressTab() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Progress</Text>
        <Text style={styles.subtitle}>Mock progress metrics.</Text>

        {progressCards.map((card) => (
          <View key={card.label} style={styles.card}>
            <Text style={styles.label}>{card.label}</Text>
            <Text style={styles.value}>{card.value}</Text>
          </View>
        ))}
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
    gap: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.text,
  },
  subtitle: {
    color: colors.subtext,
    marginBottom: 8,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
  },
  label: {
    color: colors.subtext,
    marginBottom: 6,
  },
  value: {
    color: colors.primary,
    fontSize: 24,
    fontWeight: "800",
  },
});