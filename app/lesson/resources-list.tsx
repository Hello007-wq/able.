import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LessonPage } from "@/components/LessonScaffold";

export default function ResourcesListScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F2F2F2" }}>
      <ScrollView>
        <LessonPage active="resources">
          <View style={styles.row}>
            <Text style={styles.rowText}>Lesson 1 Gloassary</Text>
            <Text style={styles.arrow}>›</Text>
          </View>
        </LessonPage>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  row: {
    marginTop: 12,
    minHeight: 54,
    borderRadius: 10,
    backgroundColor: "#D3DDE6",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
  },
  rowText: { fontSize: 19, color: "#333", fontWeight: "700" },
  arrow: { marginLeft: "auto", fontSize: 34, color: "#333" },
});
