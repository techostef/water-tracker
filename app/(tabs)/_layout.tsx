import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/constants/Colors";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: Colors.background },
        headerTintColor: Colors.primaryDark,
        headerTitleStyle: { fontWeight: "700", fontSize: 20 },
        tabBarStyle: {
          backgroundColor: Colors.white,
          borderTopWidth: 1,
          borderTopColor: Colors.border,
          height: 65,
          paddingBottom: 8,
          paddingTop: 4,
          elevation: 8,
          shadowColor: Colors.shadow,
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
        },
        tabBarShowLabel: true,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Tracker",
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="water"
              size={24}
              color={focused ? Colors.primary : Colors.textLight}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: "History",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="bar-chart"
              size={size}
              color={focused ? Colors.primary : Colors.textLight}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="reminders"
        options={{
          title: "Reminders",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="notifications"
              size={size}
              color={focused ? Colors.primary : Colors.textLight}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="motivation"
        options={{
          title: "Motivation",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="information-circle"
              size={size}
              color={focused ? Colors.primary : Colors.textLight}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="person"
              size={size}
              color={focused ? Colors.primary : Colors.textLight}
            />
          ),
        }}
      />
    </Tabs>
  );
}
