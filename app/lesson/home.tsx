import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LessonPage } from "@/components/LessonScaffold";

export default function LessonHomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F2F2F2" }}>
      <ScrollView>
        <LessonPage active="home">
          <View style={styles.progressBarWrap}>
            <View style={styles.progressFill} />
          </View>
          <Text style={styles.progressText}>50% complete</Text>
          <Ionicons name="download-outline" size={28} color="#333" style={styles.downloadIcon} />

          <Text style={styles.heading}>What is Science?</Text>
          <Text style={styles.minutes}>10 minutes</Text>

          <View style={styles.videoCard}>
            <View style={styles.playCircle}>
              <Ionicons name="play" size={46} color="#fff" />
            </View>
            <View style={styles.videoTimeline}>
              <Text style={styles.videoTime}>03:45</Text>
              <View style={styles.videoTrack} />
              <Text style={styles.videoTime}>10:00</Text>
            </View>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>What is Science?</Text>
            <Text style={styles.infoText}>
              Your first learning journey on what is Science helping children get a foothold on the learning journey science
            </Text>
            <View style={styles.infoRow}>
              <Ionicons name="heart-outline" size={30} color="#333" />
              <Ionicons name="share-social-outline" size={26} color="#333" />
              <Ionicons name="download-outline" size={30} color="#333" style={{ marginLeft: "auto" }} />
            </View>
          </View>

          <Text style={styles.lessonHeader}>Lessons</Text>
          {[2, 3, 4, 5].map((num) => (
            <View key={num} style={styles.lessonCard}>
              <Text style={styles.lessonTitle}>Lesson {num}: Introduction to Science and Stuff</Text>
              <Ionicons name="download-outline" size={28} color="#333" style={{ marginLeft: "auto" }} />
              <View style={styles.chipRow}>
                <Text style={styles.chip}>video</Text>
                <Text style={styles.chip}>speech to text</Text>
              </View>
            </View>
          ))}

          <Link href="/lesson/grades" asChild>
            <Pressable>
              <Text style={styles.viewMore}>view more</Text>
            </Pressable>
          </Link>
        </LessonPage>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  progressBarWrap: { height: 12, borderRadius: 6, backgroundColor: "#8FB2CE", overflow: "hidden", marginTop: 8 },
  progressFill: { width: "47%", height: "100%", backgroundColor: "#F2AB00" },
  progressText: { alignSelf: "flex-end", fontSize: 16, color: "#333", fontWeight: "700", marginTop: 2 },
  downloadIcon: { alignSelf: "flex-end", marginTop: -24 },
  heading: { fontSize: 42, fontWeight: "800", color: "#333", marginTop: 12 },
  minutes: { color: "#747474", fontSize: 18, marginBottom: 8 },
  videoCard: {
    borderWidth: 2,
    borderColor: "#0E4F8D",
    borderRadius: 12,
    backgroundColor: "#1D2126",
    minHeight: 240,
    justifyContent: "center",
    padding: 8,
  },
  playCircle: { alignSelf: "center" },
  videoTimeline: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 70 },
  videoTime: { color: "#fff", fontSize: 20 },
  videoTrack: { flex: 1, height: 10, borderRadius: 5, backgroundColor: "#E8E8E8" },
  infoCard: { backgroundColor: "#C9D7E3", borderBottomLeftRadius: 12, borderBottomRightRadius: 12, marginTop: -2, padding: 10 },
  infoTitle: { fontSize: 41, fontWeight: "800", color: "#333" },
  infoText: { fontSize: 15, color: "#5A5A5A", marginTop: 4 },
  infoRow: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 8 },
  lessonHeader: { marginTop: 14, fontSize: 40, fontWeight: "800", color: "#333", borderBottomWidth: 1, borderBottomColor: "#A2B8CA" },
  lessonCard: {
    minHeight: 102,
    borderWidth: 1,
    borderColor: "#0E4F8D",
    borderRadius: 12,
    padding: 10,
    backgroundColor: "#fff",
    marginTop: 12,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 8,
  },
  lessonTitle: { fontSize: 16, fontWeight: "700", color: "#303030", flex: 1 },
  chipRow: { width: "100%", flexDirection: "row", gap: 10 },
  chip: { borderWidth: 1, borderColor: "#0E4F8D", color: "#0E4F8D", borderRadius: 6, paddingHorizontal: 10, paddingVertical: 1, fontSize: 15 },
  viewMore: { alignSelf: "flex-end", fontWeight: "700", color: "#333", fontSize: 18, marginVertical: 12 },
});

