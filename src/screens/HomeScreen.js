import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image
} from 'react-native';
import { categories, sampleRecipes } from '../data/recipes';

export default function HomeScreen({ navigation }) {
  const [recipes, setRecipes] = useState(sampleRecipes);
  const [favorites, setFavorites] = useState([]);

  // Toggle favorite status
  const toggleFavorite = (recipeId) => {
    setRecipes(prevRecipes =>
      prevRecipes.map(recipe =>
        recipe.id === recipeId
          ? { ...recipe, isFavorite: !recipe.isFavorite }
          : recipe
      )
    );
  };

  // Filter favorites
  useEffect(() => {
    const favs = recipes.filter(recipe => recipe.isFavorite);
    setFavorites(favs);
  }, [recipes]);

  const renderRecipeItem = ({ item }) => (
    <TouchableOpacity
      style={styles.recipeCard}
      onPress={() => navigation.navigate('RecipeDetail', { 
        recipe: item,
        toggleFavorite: toggleFavorite 
      })}
    >
      <Image source={{ uri: item.image }} style={styles.recipeImage} />
      <Text style={styles.recipeName}>{item.name}</Text>
      <Text style={styles.recipeCategory}>{item.category}</Text>
      <View style={styles.recipeInfo}>
        <Text style={styles.recipeTime}>{item.prepTime}</Text>
        <Text style={styles.recipeDifficulty}>{item.difficulty}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Categories Horizontal Scroll */}
      <Text style={styles.sectionTitle}>Recipe Categories</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
        <View style={styles.categoriesContainer}>
          {categories.map((category, index) => (
            <TouchableOpacity
              key={index}
              style={styles.categoryButton}
              onPress={() => {
                if (category === 'My Food') {
                  navigation.navigate('MyRecipes');
                } else {
                  navigation.navigate('Category', { category });
                }
              }}
            >
              <Text style={styles.categoryText}>{category}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Featured Recipes */}
      <Text style={styles.sectionTitle}>Featured Recipes</Text>
      <FlatList
        data={recipes}
        renderItem={renderRecipeItem}
        keyExtractor={item => item.id}
        numColumns={2}
        contentContainerStyle={styles.recipesGrid}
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 16,
    color: '#333',
  },
  categoriesScroll: {
    marginBottom: 16,
  },
  categoriesContainer: {
    flexDirection: 'row',
    paddingVertical: 8,
  },
  categoryButton: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  categoryText: {
    color: '#fff',
    fontWeight: '600',
  },
  recipesGrid: {
    paddingBottom: 16,
  },
  recipeCard: {
    flex: 1,
    margin: 8,
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  recipeImage: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginBottom: 8,
  },
  recipeName: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  recipeCategory: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  recipeInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  recipeTime: {
    fontSize: 11,
    color: '#888',
  },
  recipeDifficulty: {
    fontSize: 11,
    color: '#888',
  },
});
