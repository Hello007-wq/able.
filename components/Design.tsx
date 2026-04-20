import { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export function TopGlow() {
  return <View style={styles.topGlow} />;
}

export function OrnamentBackground() {
  const ornaments = [
    { top: 112, left: 32, text: "1" },
    { top: 120, right: 56, text: "1" },
    { top: 210, right: 24, text: "△" },
    { top: 350, left: 16, text: "△" },
    { top: 420, right: 30, text: "1" },
    { top: 602, left: 42, text: "1" },
    { top: 640, right: 22, text: "△" },
  ] as const;

  return (
    <>
      {ornaments.map((item, index) => (
        <Text key={`orn-${index}`} style={[styles.ornament, item]}>
          {item.text}
        </Text>
      ))}
    </>
  );
}

export function PrimaryButton({
  label,
  onPress,
  disabled,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[styles.primaryButton, disabled && styles.primaryButtonDisabled]}
    >
      <Text style={styles.primaryButtonText}>{label}</Text>
    </Pressable>
  );
}

export function StepDots({
  current,
  total = 3,
}: {
  current: number;
  total?: number;
}) {
  return (
    <View style={styles.dots}>
      {Array.from({ length: total }).map((_, idx) => {
        const active = idx === current;
        return <View key={idx} style={[styles.dot, active && styles.dotActive]} />;
      })}
    </View>
  );
}

export function CardShell({ children }: { children: ReactNode }) {
  return <View style={styles.cardShell}>{children}</View>;
}

const styles = StyleSheet.create({
  topGlow: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 16,
    backgroundColor: "#0E4F8D",
    shadowColor: "#0E4F8D",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.65,
    shadowRadius: 8,
    elevation: 6,
    zIndex: 10,
  },
  ornament: {
    position: "absolute",
    color: "#F2B747",
    fontSize: 42,
    opacity: 0.5,
    fontWeight: "300",
  },
  primaryButton: {
    backgroundColor: "#0E4F8D",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 54,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  primaryButtonDisabled: {
    opacity: 0.5,
  },
  primaryButtonText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 35,
    lineHeight: 35,
    letterSpacing: 0.4,
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
    marginTop: 12,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#fff",
  },
  dotActive: {
    backgroundColor: "#0E4F8D",
  },
  cardShell: {
    backgroundColor: "#F2AB00",
    borderRadius: 30,
    padding: 20,
    marginTop: 120,
    minHeight: 380,
  },
});
