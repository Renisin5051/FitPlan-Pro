import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { View, Text, StyleSheet } from 'react-native';
import { useStore } from './src/store';

// Screens
import HomeScreen from './src/screens/HomeScreen';
import WorkoutScreen from './src/screens/workout/WorkoutScreen';
import WorkoutBuilderScreen from './src/screens/workout/WorkoutBuilderScreen';
import WorkoutDaySelector from './src/screens/workout/WorkoutDaySelector';
import NutritionScreen from './src/screens/nutrition/NutritionScreen';
import FoodLogScreen from './src/screens/nutrition/FoodLogScreen';
import FoodDatabaseScreen from './src/screens/nutrition/FoodDatabaseScreen';
import CalorieCalculatorScreen from './src/screens/nutrition/CalorieCalculatorScreen';
import ProfileScreen from './src/screens/profile/ProfileScreen';
import UserProfileSetup from './src/screens/profile/UserProfileSetup';
import SettingsScreen from './src/screens/profile/SettingsScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function MainTabNavigator() {
  const activeUser = useStore((s) => s.activeUser());

  const tabStyles = StyleSheet.create({
    tabBar: {
      backgroundColor: '#16213e',
      borderTopColor: '#0f3460',
    },
    tabBarText: {
      color: '#e94560',
    },
    tabBarIcon: {
      color: '#e94560',
    },
  });

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ navigation }) => ({
        headerStyle: {
          backgroundColor: '#16213e',
        },
        headerTintColor: '#e94560',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        tabBarStyle: {
          backgroundColor: '#16213e',
          borderTopColor: '#0f3460',
          borderTopWidth: 1,
          paddingBottom: 5,
          paddingTop: 5,
        },
        tabBarActiveTintColor: '#e94560',
        tabBarInactiveTintColor: '#a0a0a0',
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
        headerRight: () => (
          <View style={{ paddingHorizontal: 12 }}>
            <Text style={{ color: '#e94560', fontWeight: 'bold' }}>
              👤 {activeUser?.name || 'User'}
            </Text>
          </View>
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{
        tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🏠</Text>,
      }} />
      <Tab.Screen name="Workouts" component={WorkoutScreen} options={{
        tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>💪</Text>,
      }} />
      <Tab.Screen name="Nutrition" component={NutritionScreen} options={{
        tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🍽️</Text>,
      }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{
        tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>👤</Text>,
      }} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#16213e',
          },
          headerTintColor: '#e94560',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen name="Main" component={MainTabNavigator} options={{ headerShown: false }} />
        <Stack.Screen name="WorkoutBuilder" component={WorkoutBuilderScreen} options={{ title: 'Build Workout' }} />
        <Stack.Screen name="WorkoutDaySelector" component={WorkoutDaySelector} options={{ title: 'Select Day' }} />
        <Stack.Screen name="FoodLog" component={FoodLogScreen} options={{ title: 'Food Log' }} />
        <Stack.Screen name="FoodDatabase" component={FoodDatabaseScreen} options={{ title: 'Food Database' }} />
        <Stack.Screen name="CalorieCalculator" component={CalorieCalculatorScreen} options={{ title: 'Calculate Macros' }} />
        <Stack.Screen name="UserProfileSetup" component={UserProfileSetup} options={{ title: 'Profile Setup' }} />
        <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
