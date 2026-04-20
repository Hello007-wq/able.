import { Link } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LessonPage } from "@/components/LessonScaffold";

export default function NotesListScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F2F2F2" }}>
      <ScrollView>
        <LessonPage active="notes">
          <Text style={styles.sectionTitle}>Your Notes</Text>
          <Link href="/lesson/note-detail" asChild>
            <Pressable>
              <Text style={styles.noteRow}>Untitled 1      250 words     ›</Text>
            </Pressable>
          </Link>
          <Text style={styles.noteRow}>Notes2         50 words      ›</Text>

          <Text style={[styles.sectionTitle, { marginTop: 12 }]}>Caregiver Notes</Text>
          <View style={styles.caregiverRow}>
            <View style={styles.icon} />
            <Text style={styles.caregiverText}>Your caregiver has not saved any notes</Text>
          </View>
        </LessonPage>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { fontSize: 20, color: "#0E4F8D", marginTop: 10, marginBottom: 6 },
  noteRow: { backgroundColor: "#D3DDE6", borderRadius: 10, minHeight: 50, textAlignVertical: "center", paddingHorizontal: 10, paddingVertical: 10, fontSize: 20, color: "#333", marginBottom: 8 },
  caregiverRow: { backgroundColor: "#D3DDE6", borderRadius: 10, minHeight: 70, paddingHorizontal: 10, flexDirection: "row", alignItems: "center", gap: 10 },
  icon: { width: 42, height: 42, borderRadius: 8, backgroundColor: "#ECECEC" },
  caregiverText: { fontSize: 18, color: "#3A3A3A", flex: 1 },
});
