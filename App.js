import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { colors } from './src/theme';
import HomeScreen from './src/screens/HomeScreen';
import CommunityScreen from './src/screens/CommunityScreen';
import LearnScreen from './src/screens/LearnScreen';
import GamesScreen from './src/screens/GamesScreen';
import StrongBondScreen from './src/screens/StrongBondScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const icons = {
  Home: 'home', Community: 'people', Learn: 'book',
  Games: 'game-controller', Bond: 'heart', Profile: 'person',
};

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerTitle: 'Safe Partner',
            headerTitleStyle: { color: colors.primary, fontWeight: '800' },
            headerStyle: { backgroundColor: colors.bg, elevation: 0, shadowOpacity: 0 },
            tabBarActiveTintColor: colors.primary,
            tabBarInactiveTintColor: colors.muted,
            tabBarLabelStyle: { fontSize: 10, fontWeight: '600' },
            tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.border, height: 62, paddingBottom: 6 },
            tabBarIcon: ({ color, size }) => <Ionicons name={icons[route.name]} size={size} color={color} />,
          })}
        >
          <Tab.Screen name="Home" component={HomeScreen} />
          <Tab.Screen name="Community" component={CommunityScreen} />
          <Tab.Screen name="Learn" component={LearnScreen} />
          <Tab.Screen name="Games" component={GamesScreen} />
          <Tab.Screen name="Bond" component={StrongBondScreen} options={{ title: 'Strong Bond' }} />
          <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
              }
