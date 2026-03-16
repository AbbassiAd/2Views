import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

// Screens principaux (Tabs)
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import FeedScreen from './src/screens/FeedScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import SettingsScreen from './src/screens/SettingsScreen';

// Screens de détail (Stack)
import PostDetailScreen from './src/screens/PostDetailScreen';
import PlaceDetailScreen from './src/screens/PlaceDetailScreen';
import BookingScreen from './src/screens/BookingScreen';
import MyBookingsScreen from './src/screens/MyBookingsScreen';
import MessagesScreen from './src/screens/MessagesScreen';

// ──────────────────────────────────────────────
// Types de navigation
// ──────────────────────────────────────────────

export type RootStackParamList = {
  Login: undefined;
  MainTabs: undefined;
  PostDetail: { postId: string };
  PlaceDetail: { placeId: string; placeType: 'hotel' | 'activity' };
  Booking: { postId: string };
  MyBookings: undefined;
  Messages: { postId: string; providerName: string };
};

export type TabParamList = {
  Accueil: undefined;
  Explorer: undefined;
  Profil: undefined;
  Paramètres: undefined;
};

type TabIconName = React.ComponentProps<typeof Ionicons>['name'];

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

// ──────────────────────────────────────────────
// Couleurs
// ──────────────────────────────────────────────

const COLORS = {
  bgDark: '#0F0F1A',
  bgCard: '#1A1A2E',
  primary: '#1B8A7A',
  accent: '#D2613B',
  textMuted: '#6B6B8D',
  border: 'rgba(255,255,255,0.08)',
} as const;

// ──────────────────────────────────────────────
// Indicateur d'onglet actif
// ──────────────────────────────────────────────

function ActiveTabIndicator(): React.JSX.Element {
  return (
    <LinearGradient
      colors={[COLORS.primary, COLORS.accent]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.activeIndicator}
    />
  );
}

// ──────────────────────────────────────────────
// Navigateur d'onglets (tabs principaux)
// ──────────────────────────────────────────────

function TabNavigator(): React.JSX.Element {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarLabelStyle: styles.tabLabel,
        tabBarIcon: ({ focused, color }) => {
          let iconName: TabIconName;
          if (route.name === 'Accueil') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Explorer') {
            iconName = focused ? 'images' : 'images-outline';
          } else if (route.name === 'Profil') {
            iconName = focused ? 'person' : 'person-outline';
          } else {
            iconName = focused ? 'settings' : 'settings-outline';
          }
          return (
            <View style={styles.tabIconWrap}>
              {focused && <ActiveTabIndicator />}
              <Ionicons name={iconName} size={22} color={color} />
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Accueil" component={HomeScreen} />
      <Tab.Screen name="Explorer" component={FeedScreen} />
      <Tab.Screen name="Profil" component={ProfileScreen} />
      <Tab.Screen name="Paramètres" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

// ──────────────────────────────────────────────
// Navigateur principal (Stack + Tabs)
// ──────────────────────────────────────────────

export default function App(): React.JSX.Element {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* Authentification */}
        <Stack.Screen name="Login" component={LoginScreen} />

        {/* App principale avec onglets */}
        <Stack.Screen name="MainTabs" component={TabNavigator} />

        {/* Écrans de détail accessibles depuis les tabs */}
        <Stack.Screen
          name="PostDetail"
          component={PostDetailScreen}
          options={{ animation: 'slide_from_right' }}
        />
        <Stack.Screen
          name="PlaceDetail"
          component={PlaceDetailScreen}
          options={{ animation: 'slide_from_right' }}
        />
        <Stack.Screen
          name="Booking"
          component={BookingScreen}
          options={{ animation: 'slide_from_bottom' }}
        />
        <Stack.Screen
          name="MyBookings"
          component={MyBookingsScreen}
          options={{ animation: 'slide_from_right' }}
        />
        <Stack.Screen
          name="Messages"
          component={MessagesScreen}
          options={{ animation: 'slide_from_right' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.bgCard,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 8,
    paddingBottom: 8,
    height: 65,
    elevation: 0,
    shadowOpacity: 0,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  tabIconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative' as const,
  },
  activeIndicator: {
    position: 'absolute' as const,
    top: -12,
    width: 24,
    height: 3,
    borderRadius: 2,
  },
});
