import { Tabs } from 'expo-router';
import { Text, View, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';

function TabIcon({ icon, label, focused }: { icon: string; label: string; focused: boolean }) {
  return (
    <View style={styles.tabItem}>
      <Text style={[styles.tabIcon, focused && styles.tabIconFocused]}>{icon}</Text>
      <Text style={[styles.tabLabel, focused && styles.tabLabelFocused]}>{label}</Text>
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: Colors.background },
        headerTintColor: Colors.primaryDark,
        headerTitleStyle: { fontWeight: '700', fontSize: 20 },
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
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: '💧 Water Tracker',
          tabBarIcon: ({ focused }) => <TabIcon icon="💧" label="Home" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: '📊 History',
          tabBarIcon: ({ focused }) => <TabIcon icon="📊" label="History" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="reminders"
        options={{
          title: '🔔 Reminders',
          tabBarIcon: ({ focused }) => <TabIcon icon="🔔" label="Reminders" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="motivation"
        options={{
          title: '💪 Motivation',
          tabBarIcon: ({ focused }) => <TabIcon icon="💪" label="Motivation" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: '👤 Profile',
          tabBarIcon: ({ focused }) => <TabIcon icon="👤" label="Profile" focused={focused} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  tabIcon: {
    fontSize: 22,
    opacity: 0.5,
  },
  tabIconFocused: {
    opacity: 1,
  },
  tabLabel: {
    fontSize: 10,
    color: Colors.textLight,
    fontWeight: '500',
  },
  tabLabelFocused: {
    color: Colors.primary,
    fontWeight: '700',
  },
});
