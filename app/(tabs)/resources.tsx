import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/constants/theme";

const resources = [
  { id: "1", title: "Inclusive Math Basics", type: "Lesson" },
  { id: "2", title: "Speech-to-Text Toolkit", type: "Tool" },
  { id: "3", title: "Caregiver Communication Guide", type: "Guide" },
  { id: "4", title: "Classroom Adaptation Checklist", type: "Checklist" },
];

export default function ResourcesTab() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Resources</Text>
        <Text style={styles.subtitle}>Mock resources for your ABLE app.</Text>

        {resources.map((resource) => (
          <View key={resource.id} style={styles.card}>
            <Text style={styles.cardTitle}>{resource.title}</Text>
            <Text style={styles.cardType}>{resource.type}</Text>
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
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
  },
  cardType: {
    marginTop: 4,
    color: colors.subtext,
  },
});