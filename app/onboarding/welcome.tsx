import { Link } from "expo-router";
import { Dimensions, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { OrnamentBackground, TopGlow } from "@/components/Design";

const { width } = Dimensions.get("window");
const circleSize = Math.min(width * 1.3, 560);

export default function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <TopGlow />
      <OrnamentBackground />
      <View style={[styles.circle, { width: circleSize, height: circleSize }]}>
        <Image
          source={require("../../assets/images/able-logo.jpg")}
          resizeMode="cover"
          style={styles.heroImage}
        />
      </View>
      <View style={styles.content}>
        <Text style={styles.titleTop}>Welcome To</Text>
        <Text style={styles.titleBottom}>ABLE</Text>
        <Text style={styles.subtitle}>
          We&apos;d like to know a little about you so we can personalize your learning
          experience
        </Text>
        <Link href="/onboarding/role" asChild>
          <Pressable style={styles.button}>
            <Text style={styles.buttonText}>GET STARTED</Text>
          </Pressable>
        </Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F2F2F2",
  },
  circle: {
    position: "absolute",
    top: 88,
    left: -width * 0.32,
    borderRadius: 999,
    borderWidth: 5,
    borderColor: "#0C5AA0",
    overflow: "hidden",
    backgroundColor: "#D0D6DF",
  },
  heroImage: {
    width: "100%",
    height: "100%",
    opacity: 0.45,
  },
  content: {
    flex: 1,
    justifyContent: "flex-end",
    paddingHorizontal: 38,
    paddingBottom: 30,
  },
  titleTop: {
    textAlign: "center",
    color: "#0E4F8D",
    fontSize: 49,
    fontWeight: "800",
    lineHeight: 52,
  },
  titleBottom: {
    textAlign: "center",
    color: "#F2AB00",
    fontSize: 51,
    fontWeight: "900",
    lineHeight: 56,
    marginBottom: 10,
  },
  subtitle: {
    textAlign: "center",
    color: "#676767",
    fontSize: 20,
    lineHeight: 30,
    marginBottom: 22,
  },
  button: {
    backgroundColor: "#0E4F8D",
    minHeight: 56,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  buttonText: {
    color: "#fff",
    fontSize: 40,
    fontWeight: "800",
    lineHeight: 40,
  },
});
