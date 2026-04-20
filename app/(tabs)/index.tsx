import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const topics = ["Language", "Science", "Arts", "Language"];

export default function HomeTab() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.topRow}>
          <Ionicons name="menu" size={32} color="#3A3A3A" />
          <Image source={require("../../assets/images/able-logo.jpg")} style={styles.logo} />
          <View style={styles.rightIcons}>
            <View style={styles.iconCircle}>
              <Ionicons name="search-outline" size={20} color="#3A3A3A" />
            </View>
            <View style={styles.iconCircle}>
              <Ionicons name="notifications" size={18} color="#3A3A3A" />
            </View>
          </View>
        </View>

        <View style={styles.progressWrap}>
          <View style={styles.progressLabel}>
            <Text style={styles.progressLabelText}>Your daily progress</Text>
          </View>
        </View>
        <Text style={styles.percent}>20% complete</Text>

        <Text style={styles.explore}>Explore</Text>
        <Text style={styles.topics}>Topics</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10 }}>
          {topics.map((item, idx) => (
            <View key={`${item}-${idx}`} style={styles.topicChip}>
              <Ionicons name="sync" size={20} color="#3D3D3D" />
              <Text style={styles.topicText}>{item}</Text>
            </View>
          ))}
        </ScrollView>

        <Text style={styles.section}>Continue...</Text>
        <View style={styles.continueRow}>
          <Link href="/lesson/home" asChild>
            <View style={styles.continueCard}>
              <Text style={styles.continueTitle}>Arts And Science</Text>
              <View style={styles.kidImage} />
              <Text style={styles.continueText}>we miss you come finish your lesson</Text>
              <View style={styles.track}>
                <View style={styles.trackFill} />
              </View>
            </View>
          </Link>
          <View style={styles.sideCard}>
            <View style={styles.sideBlob} />
            <Ionicons name="scan-outline" size={30} color="#F2AB00" style={{ marginTop: "auto" }} />
          </View>
        </View>

        <Text style={styles.section}>Recommended</Text>
        <View style={styles.recommendRow}>
          {[1, 2].map((i) => (
            <View style={styles.recoCard} key={i}>
              <View style={styles.recoTop}>
                <View style={styles.recoImg} />
                <Text style={styles.recoTitle}>Mathematics</Text>
              </View>
              <Text style={styles.recoText}>we miss you come finish your lesson</Text>
            </View>
          ))}
        </View>

        <Text style={styles.section}>Achievements</Text>
        <View style={styles.achievement}>
          <Ionicons name="trophy-outline" size={120} color="#D5D5D5" />
          <Text style={styles.achievementText}>this board will be soon filled with all your designs</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F2F2F2" },
  container: { padding: 18, paddingBottom: 30 },
  topRow: { flexDirection: "row", alignItems: "center" },
  logo: { width: 86, height: 56, alignSelf: "center", marginHorizontal: "auto" },
  rightIcons: { marginLeft: "auto", flexDirection: "row", gap: 10 },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#F2C96A",
    alignItems: "center",
    justifyContent: "center",
  },
  progressWrap: { height: 38, borderRadius: 8, backgroundColor: "#8FB2CE", marginTop: 10 },
  progressLabel: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: "33%",
    backgroundColor: "#F2AB00",
    borderRadius: 6,
    justifyContent: "center",
    paddingLeft: 8,
  },
  progressLabelText: { fontSize: 16, color: "#333", fontWeight: "700" },
  percent: { alignSelf: "flex-end", fontWeight: "700", fontSize: 14, color: "#333", marginTop: 2 },
  explore: { fontSize: 48, fontWeight: "800", color: "#333", marginTop: 4 },
  topics: { color: "#F2AB00", fontSize: 39, fontWeight: "800", marginTop: 6 },
  topicChip: {
    backgroundColor: "#A7BED2",
    borderRadius: 8,
    minHeight: 42,
    paddingHorizontal: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  topicText: { fontSize: 15, fontWeight: "700", color: "#333" },
  section: { fontSize: 36, fontWeight: "800", color: "#333", marginTop: 18, marginBottom: 8 },
  continueRow: { flexDirection: "row", gap: 12 },
  continueCard: {
    flex: 1,
    backgroundColor: "#073E6D",
    borderRadius: 20,
    padding: 12,
    minHeight: 260,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  continueTitle: { color: "#fff", fontWeight: "700", textAlign: "center", fontSize: 18 },
  kidImage: { width: 162, height: 132, borderRadius: 10, backgroundColor: "#E6E6E6", alignSelf: "center", marginTop: 12 },
  continueText: { textAlign: "center", color: "#fff", marginTop: 10, fontSize: 14 },
  track: { height: 8, borderRadius: 4, backgroundColor: "#E7E7E7", marginTop: 10, marginHorizontal: 10 },
  trackFill: { width: "25%", height: "100%", backgroundColor: "#F2AB00", borderRadius: 4 },
  sideCard: {
    width: 120,
    borderRadius: 20,
    backgroundColor: "#1F364A",
    padding: 14,
    minHeight: 260,
    alignItems: "center",
  },
  sideBlob: { width: 80, height: 52, borderRadius: 26, backgroundColor: "#F2AB00", marginTop: 104 },
  recommendRow: { flexDirection: "row", gap: 8 },
  recoCard: { flex: 1 },
  recoTop: { backgroundColor: "#8FB2CE", borderRadius: 8, flexDirection: "row", padding: 4, alignItems: "center", gap: 6 },
  recoImg: { width: 78, height: 54, borderRadius: 6, backgroundColor: "#ECECEC" },
  recoTitle: { fontSize: 17, color: "#333", fontWeight: "700" },
  recoText: { marginTop: 4, textAlign: "center", color: "#333", fontSize: 14 },
  achievement: { minHeight: 200, borderRadius: 6, backgroundColor: "#3B3B3B", alignItems: "center", justifyContent: "center", padding: 10 },
  achievementText: { color: "#fff", fontSize: 15, fontWeight: "700", textAlign: "center" },
});
