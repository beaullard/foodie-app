// Sample recipe data with 10+ categories
export const categories = [
  'Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Vegetarian',
  'Vegan', 'Gluten-Free', 'Quick & Easy', 'Healthy', 'Italian',
  'Mexican', 'Asian', 'My Food'
];

export const sampleRecipes = [
  {
    id: '1',
    name: 'Classic Pancakes',
    category: 'Breakfast',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400',
    ingredients: [
      '1 cup all-purpose flour',
      '2 tbsp sugar',
      '2 tsp baking powder',
      '1/2 tsp salt',
      '1 cup milk',
      '1 egg',
      '2 tbsp melted butter'
    ],
    instructions: [
      'Mix dry ingredients in bowl',
      'Add wet ingredients and mix',
      'Cook on griddle until bubbles form',
      'Flip and cook until golden brown'
    ],
    prepTime: '15 mins',
    servings: 4,
    calories: 250,
    difficulty: 'Easy',
    isFavorite: false
  },
  {
    id: '2',
    name: 'Vegetable Stir Fry',
    category: 'Healthy',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
    ingredients: [
      '2 cups mixed vegetables',
      '1 tbsp olive oil',
      '2 cloves garlic',
      '1 tbsp soy sauce',
      '1 tsp ginger'
    ],
    instructions: [
      'Heat oil in pan',
      'Add garlic and ginger',
      'Add vegetables and stir fry',
      'Add soy sauce and serve'
    ],
    prepTime: '20 mins',
    servings: 2,
    calories: 180,
    difficulty: 'Easy',
    isFavorite: false
  },
  {
    id: '3',
    name: 'Chocolate Cake',
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
    ingredients: [
      '2 cups flour',
      '1 3/4 cups sugar',
      '3/4 cup cocoa',
      '2 tsp baking soda',
      '1 tsp baking powder',
      '1 tsp salt',
      '1 cup buttermilk',
      '1/2 cup oil',
      '2 eggs',
      '2 tsp vanilla'
    ],
    instructions: [
      'Preheat oven to 350°F',
      'Mix dry ingredients',
      'Add wet ingredients',
      'Bake for 30-35 minutes'
    ],
    prepTime: '45 mins',
    servings: 8,
    calories: 350,
    difficulty: 'Medium',
    isFavorite: false
  },
  {
    id: '4',
    name: 'Caesar Salad',
    category: 'Lunch',
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400',
    ingredients: [
      '1 head romaine lettuce',
      '1/2 cup parmesan cheese',
      '1 cup croutons',
      '1/4 cup Caesar dressing',
      '1 tbsp lemon juice'
    ],
    instructions: [
      'Chop lettuce',
      'Add cheese and croutons',
      'Mix with dressing',
      'Add lemon juice and serve'
    ],
    prepTime: '10 mins',
    servings: 2,
    calories: 200,
    difficulty: 'Easy',
    isFavorite: false
  },
  {
    id: '5',
    name: 'Spaghetti Carbonara',
    category: 'Italian',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400',
    ingredients: [
      '8 oz spaghetti',
      '2 eggs',
      '1 cup parmesan cheese',
      '4 slices bacon',
      '2 cloves garlic',
      'Salt and pepper'
    ],
    instructions: [
      'Cook spaghetti',
      'Fry bacon and garlic',
      'Mix eggs and cheese',
      'Combine all ingredients'
    ],
    prepTime: '25 mins',
    servings: 2,
    calories: 450,
    difficulty: 'Medium',
    isFavorite: false
  },
  {
    id: '6',
    name: 'Guacamole',
    category: 'Mexican',
    image: 'https://images.unsplash.com/photo-1562059395-58b6c64efa45?w=400',
    ingredients: [
      '3 avocados',
      '1 lime',
      '1/2 onion',
      '1 tomato',
      '1/4 cup cilantro',
      'Salt to taste'
    ],
    instructions: [
      'Mash avocados',
      'Dice onion and tomato',
      'Mix all ingredients',
      'Add lime juice and salt'
    ],
    prepTime: '10 mins',
    servings: 4,
    calories: 150,
    difficulty: 'Easy',
    isFavorite: false
  },
  {
    id: '7',
    name: 'Vegetable Curry',
    category: 'Asian',
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400',
    ingredients: [
      '2 cups mixed vegetables',
      '1 onion',
      '2 cloves garlic',
      '1 tbsp curry powder',
      '1 cup coconut milk',
      '1 tbsp oil'
    ],
    instructions: [
      'Sauté onion and garlic',
      'Add curry powder',
      'Add vegetables and coconut milk',
      'Simmer for 15 minutes'
    ],
    prepTime: '25 mins',
    servings: 3,
    calories: 220,
    difficulty: 'Medium',
    isFavorite: false
  },
  {
    id: '8',
    name: 'Berry Smoothie',
    category: 'Quick & Easy',
    image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400',
    ingredients: [
      '1 cup mixed berries',
      '1 banana',
      '1 cup yogurt',
      '1/2 cup milk',
      '1 tbsp honey'
    ],
    instructions: [
      'Add all ingredients to blender',
      'Blend until smooth',
      'Serve immediately'
    ],
    prepTime: '5 mins',
    servings: 1,
    calories: 180,
    difficulty: 'Easy',
    isFavorite: false
  },
  {
    id: '9',
    name: 'Quinoa Bowl',
    category: 'Vegan',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
    ingredients: [
      '1 cup quinoa',
      '2 cups water',
      '1 cup roasted vegetables',
      '1/4 cup nuts',
      '2 tbsp dressing'
    ],
    instructions: [
      'Cook quinoa in water',
      'Roast vegetables',
      'Combine in bowl',
      'Add nuts and dressing'
    ],
    prepTime: '20 mins',
    servings: 2,
    calories: 280,
    difficulty: 'Easy',
    isFavorite: false
  },
  {
    id: '10',
    name: 'Gluten-Free Pizza',
    category: 'Gluten-Free',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400',
    ingredients: [
      '2 cups gluten-free flour',
      '1 cup tomato sauce',
      '1 cup cheese',
      'Toppings of choice',
      '1 tsp yeast',
      '1 tsp sugar'
    ],
    instructions: [
      'Make dough and let rise',
      'Roll out dough',
      'Add sauce and toppings',
      'Bake at 425°F for 15 mins'
    ],
    prepTime: '40 mins',
    servings: 4,
    calories: 320,
    difficulty: 'Medium',
    isFavorite: false
  }
];
