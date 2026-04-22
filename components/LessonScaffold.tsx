import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { ReactNode } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const tabs = [
  { key: "home", label: "Home", href: "/lesson/home" },
  { key: "grades", label: "Grades", href: "/lesson/grades" },
  { key: "notes", label: "Notes", href: "/lesson/notes-empty" },
  { key: "resources", label: "Resources", href: "/lesson/resources-empty" },
  { key: "guardian", label: "Guardian Notes", href: "/lesson/guardian-notes" },
] as const;

export function LessonHeader({ active }: { active: "home" | "grades" | "notes" | "resources" | "guardian" }) {
  return (
    <View>
      <View style={styles.topRow}>
        <Link href="/(tabs)" asChild>
          <Pressable>
            <Ionicons name="arrow-back" size={24} color="#373737" />
          </Pressable>
        </Link>
        <Text style={styles.site}>A.B.L.E.com</Text>
        <View style={styles.rightIcons}>
          <Ionicons name="alarm-outline" size={23} color="#373737" />
          <Ionicons name="ellipsis-vertical" size={22} color="#373737" />
        </View>
      </View>
      <Text style={styles.series}>Arts & Science series :</Text>
      <Text style={styles.lesson}>Lesson 1</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabRow}>
        {tabs.map((tab) => {
          const activeTab = active === tab.key;
          return (
            <Link key={tab.key} href={tab.href} asChild>
              <Pressable style={[styles.tabPill, activeTab && styles.tabPillActive]} hitSlop={6}>
                <Text style={[styles.tab, activeTab && styles.tabActive]}>{tab.label}</Text>
              </Pressable>
            </Link>
          );
        })}
      </ScrollView>
      <Text style={styles.moduleLabel}>Module</Text>
      <View style={styles.moduleRow}>
        {[1, 2, 3, 4].map((num, idx) => (
          <View key={num} style={styles.moduleItem}>
            <View style={[styles.circle, idx === 0 && styles.circleHalf]} />
            <Text style={styles.moduleText}>{num}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export function LessonPage({
  active,
  children,
}: {
  active: "home" | "grades" | "notes" | "resources" | "guardian";
  children: ReactNode;
}) {
  return (
    <View style={styles.page}>
      <LessonHeader active={active} />
      {children}
      <View style={styles.floatBlob} />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#F2F2F2", paddingHorizontal: 18, paddingTop: 56 },
  topRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  rightIcons: { marginLeft: "auto", flexDirection: "row", gap: 10, alignItems: "center" },
  site: { fontSize: 20, color: "#F0A500", marginLeft: 4 },
  series: { fontSize: 22, fontWeight: "800", color: "#333", marginTop: 10 },
  lesson: { fontSize: 40, fontWeight: "800", color: "#333", marginTop: 4, marginBottom: 6 },
  tabRow: { flexDirection: "row", gap: 10, marginBottom: 8, paddingRight: 8 },
  tabPill: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#B5C6D7",
    backgroundColor: "#E8EEF4",
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  tabPillActive: {
    borderColor: "#0E4F8D",
    backgroundColor: "#D5E5F5",
  },
  tab: { fontSize: 16, color: "#3D3D3D", fontWeight: "600" },
  tabActive: { color: "#0E4F8D", fontWeight: "700" },
  moduleLabel: { color: "#0E4F8D", fontSize: 17, fontWeight: "700", marginBottom: 4 },
  moduleRow: {
    borderWidth: 2,
    borderColor: "#0E4F8D",
    borderRadius: 12,
    minHeight: 54,
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    marginBottom: 12,
  },
  moduleItem: { flexDirection: "row", alignItems: "center", gap: 8 },
  circle: { width: 30, height: 30, borderRadius: 15, backgroundColor: "#0E4F8D" },
  circleHalf: { backgroundColor: "#F2AB00" },
  moduleText: { fontSize: 22, color: "#202020" },
  floatBlob: {
    position: "absolute",
    right: -24,
    top: "55%",
    width: 86,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#F2AB00",
  },
});
