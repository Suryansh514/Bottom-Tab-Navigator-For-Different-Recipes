import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import RecipeScreen from './RecipeScreen';
import RecipeDetailsScreen from './RecipeDetailsScreen';
import SettingsScreen from './SettingsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// This Stack handles moving from the list to the specific recipe details
function RecipeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="RecipeList" 
        component={RecipeScreen} 
        options={{ title: 'Our Recipes', headerTitleAlign: 'center' }} 
      />
      <Stack.Screen 
        name="RecipeDetails" 
        component={RecipeDetailsScreen} 
        options={{ title: 'Recipe Details', headerTitleAlign: 'center' }} 
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator 
        screenOptions={{ 
          tabBarActiveTintColor: '#FF6347', 
          tabBarInactiveTintColor: 'gray',
          headerShown: false 
        }}
      >
        <Tab.Screen 
          name="RecipesTab" 
          component={RecipeStack} 
          options={{ title: 'Recipes' }} 
        />
        <Tab.Screen 
          name="Settings" 
          component={SettingsScreen} 
          options={{ title: 'Settings', headerShown: true, headerTitleAlign: 'center' }} 
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}