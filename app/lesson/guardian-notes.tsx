import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LessonPage } from "@/components/LessonScaffold";

export default function GuardianNotesScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F2F2F2" }}>
      <ScrollView>
        <LessonPage active="guardian">
          <View style={styles.emptyCard}>
            <View style={styles.docIcon} />
            <Text style={styles.emptyText}>Notes your guardian has written will show here</Text>
          </View>
        </LessonPage>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  emptyCard: { marginTop: 12, backgroundColor: "#D3DDE6", borderRadius: 12, minHeight: 280, alignItems: "center", justifyContent: "center", padding: 16 },
  docIcon: { width: 130, height: 160, borderRadius: 18, backgroundColor: "#EDEDED", marginBottom: 12 },
  emptyText: { fontSize: 18, color: "#383838" },
});
