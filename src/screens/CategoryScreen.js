import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import { sampleRecipes } from '../data/recipes';

export default function CategoryScreen({ route, navigation }) {
  const { category } = route.params;
  
  const categoryRecipes = sampleRecipes.filter(recipe => recipe.category === category);

  const renderRecipeItem = ({ item }) => (
    <TouchableOpacity
      style={styles.recipeCard}
      onPress={() => navigation.navigate('RecipeDetail', { 
        recipe: item,
        toggleFavorite: () => {} 
      })}
    >
      <Image source={{ uri: item.image }} style={styles.recipeImage} />
      <View style={styles.recipeInfo}>
        <Text style={styles.recipeName}>{item.name}</Text>
        <Text style={styles.recipeDetails}>
          {item.prepTime} • {item.servings} servings • {item.difficulty}
        </Text>
        <Text style={styles.recipeCalories}>{item.calories} calories</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.categoryTitle}>{category} Recipes</Text>
      <Text style={styles.recipeCount}>{categoryRecipes.length} recipes found</Text>
      
      <FlatList
        data={categoryRecipes}
        renderItem={renderRecipeItem}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  categoryTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  recipeCount: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  recipeCard: {
    flexDirection: 'row',
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    marginBottom: 12,
    padding: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  recipeImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  recipeInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  recipeName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  recipeDetails: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  recipeCalories: {
    fontSize: 12,
    color: '#FF6B6B',
    fontWeight: '600',
  },
});
