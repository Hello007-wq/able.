import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LessonPage } from "@/components/LessonScaffold";

export default function LessonGradesScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F2F2F2" }}>
      <ScrollView>
        <LessonPage active="grades">
          <View style={styles.gradeHeader}>
            <Text style={styles.gradeTitle}>Overall Grade</Text>
            <Text style={styles.gradeValue}>90%</Text>
          </View>

          <View style={styles.passCard}>
            <View style={styles.confetti} />
            <View>
              <Text style={styles.cardTitle}>Introduction to Science</Text>
              <Text style={styles.cardRow}>Grade: <Text style={styles.bold}>90%</Text>   status: <Text style={styles.bold}>pass</Text></Text>
            </View>
          </View>

          {[1, 2].map((idx) => (
            <View key={idx} style={styles.lockCard}>
              <View style={styles.lockIcon} />
              <View>
                <Text style={styles.cardTitle}>Introduction to Science</Text>
                <Text style={styles.lockText}>Finish your test to view score</Text>
              </View>
            </View>
          ))}
        </LessonPage>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  gradeHeader: {
    marginTop: 6,
    backgroundColor: "#083B64",
    minHeight: 48,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
  },
  gradeTitle: { color: "#fff", fontSize: 18, fontWeight: "800" },
  gradeValue: { color: "#F2AB00", fontSize: 20, fontWeight: "900" },
  passCard: {
    marginTop: 12,
    backgroundColor: "#D3DDE6",
    borderRadius: 12,
    minHeight: 120,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#B8CBDC",
  },
  confetti: { width: 78, height: 78, borderRadius: 39, backgroundColor: "#F2AB00" },
  cardTitle: { fontSize: 18, fontWeight: "800", color: "#333" },
  cardRow: { marginTop: 6, color: "#333", fontSize: 16 },
  bold: { color: "#0E4F8D", fontWeight: "700" },
  lockCard: {
    marginTop: 12,
    backgroundColor: "#F2EBDC",
    borderRadius: 12,
    minHeight: 120,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#D1DCE6",
  },
  lockIcon: { width: 78, height: 78, borderRadius: 8, backgroundColor: "#0E4F8D" },
  lockText: { marginTop: 6, color: "#444", fontSize: 16, fontStyle: "italic" },
});
