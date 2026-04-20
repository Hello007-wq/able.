import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function NoteDetailScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.topRow}>
          <Link href="/lesson/notes-list" asChild>
            <Pressable>
              <Ionicons name="arrow-back" size={24} color="#333" />
            </Pressable>
          </Link>
          <Text style={styles.backText}>Your Notes</Text>
          <View style={{ marginLeft: "auto", flexDirection: "row", gap: 10 }}>
            <Ionicons name="search-outline" size={22} color="#333" />
            <Ionicons name="ellipsis-vertical" size={22} color="#333" />
          </View>
        </View>

        <Text style={styles.title}>Introduction to Science</Text>
        <Text style={styles.subtitle}>What is Science?</Text>
        <Text style={styles.body}>
          Science is the study of the world around us. It helps us learn how things work, why things happen, and what things are made of.
          Scientists observe, ask questions, and do simple experiments to find answers. Science can be about plants, animals, the weather,
          space, or even how our bodies work. It teaches us to be curious and to explore new ideas.
        </Text>
        <Text style={styles.timer}>00.00 - 2.00</Text>

        <Text style={styles.snippet}>saved snippet</Text>
        <View style={styles.videoCard}>
          <View style={styles.playCircle}>
            <Ionicons name="play" size={44} color="#fff" />
          </View>
          <View style={styles.videoTimeline}>
            <Text style={styles.videoTime}>00.00</Text>
            <View style={styles.videoTrack} />
            <Text style={styles.videoTime}>02.00</Text>
          </View>
        </View>
        <Text style={styles.watch}>watch full video</Text>
        <Text style={styles.body}>Science is the study of the world around us. It helps us learn how things work.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F2F2F2" },
  container: { padding: 18, paddingTop: 56, paddingBottom: 40 },
  topRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  backText: { color: "#F0A500", fontSize: 20 },
  title: { fontSize: 46, fontWeight: "800", color: "#333", marginTop: 12, borderBottomWidth: 1, borderBottomColor: "#C7C7C7" },
  subtitle: { fontSize: 44, fontWeight: "800", color: "#333", marginTop: 12 },
  body: { fontSize: 19, lineHeight: 34, color: "#333", marginTop: 8 },
  timer: { color: "#0E4F8D", fontSize: 16, alignSelf: "flex-end", fontWeight: "700", marginTop: 10 },
  snippet: { color: "#0E4F8D", fontWeight: "700", marginTop: 22 },
  videoCard: { minHeight: 220, borderWidth: 2, borderColor: "#0E4F8D", borderRadius: 10, backgroundColor: "#1E1E1E", justifyContent: "center", marginTop: 8, paddingHorizontal: 8 },
  playCircle: { alignSelf: "center" },
  videoTimeline: { marginTop: 58, flexDirection: "row", alignItems: "center", gap: 8 },
  videoTime: { color: "#fff", fontSize: 24 },
  videoTrack: { flex: 1, height: 10, borderRadius: 6, backgroundColor: "#EEE" },
  watch: { color: "#0E4F8D", alignSelf: "flex-end", fontWeight: "700", fontSize: 18, marginTop: 8 },
});

