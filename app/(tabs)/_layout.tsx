import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          height: 86,
          backgroundColor: "#F4F4F4",
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          borderTopWidth: 1,
          borderTopColor: "#C9C9C9",
          paddingTop: 12,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons name="home" size={32} color={focused ? "#F2AB00" : "#3B3B3B"} />
          ),
        }}
      />
      <Tabs.Screen name="resources" options={{ href: null }} />
      <Tabs.Screen name="progress" options={{ href: null }} />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons name="person" size={32} color={focused ? "#F2AB00" : "#3B3B3B"} />
          ),
        }}
      />
    </Tabs>
  );
}
