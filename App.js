import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './src/screens/HomeScreen';
import RecipeDetailScreen from './src/screens/RecipeDetailScreen';
import CategoryScreen from './src/screens/CategoryScreen';
import AddRecipeScreen from './src/screens/AddRecipeScreen';
import MyRecipesScreen from './src/screens/MyRecipesScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Foodie - Recipe App' }}
        />
        <Stack.Screen 
          name="RecipeDetail" 
          component={RecipeDetailScreen} 
          options={{ title: 'Recipe Details' }}
        />
        <Stack.Screen 
          name="Category" 
          component={CategoryScreen} 
          options={({ route }) => ({ title: route.params.category })}
        />
        <Stack.Screen 
          name="AddRecipe" 
          component={AddRecipeScreen} 
          options={{ title: 'Add New Recipe' }}
        />
        <Stack.Screen 
          name="MyRecipes" 
          component={MyRecipesScreen} 
          options={{ title: 'My Recipes' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
