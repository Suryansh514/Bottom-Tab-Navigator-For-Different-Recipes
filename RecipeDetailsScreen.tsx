import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';

const RecipeDetailsScreen = ({ route }: any) => {
  const { recipe } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: recipe.image }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.name}>{recipe.name}</Text>
        <Text style={styles.info}>Cuisine: {recipe.cuisine} | Difficulty: {recipe.difficulty}</Text>
        <Text style={styles.info}>Prep Time: {recipe.prepTimeMinutes} mins | Cook Time: {recipe.cookTimeMinutes} mins</Text>
        
        <Text style={styles.sectionHeader}>Ingredients:</Text>
        {recipe.ingredients.map((ing: string, index: number) => (
          <Text key={index} style={styles.bullet}>• {ing}</Text>
        ))}

        <Text style={styles.sectionHeader}>Instructions:</Text>
        {recipe.instructions.map((step: string, index: number) => (
          <Text key={index} style={styles.step}>{index + 1}. {step}</Text>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff' 
  },
  image: { 
    width: '100%', 
    height: 250 
  },
  content: { 
    padding: 16 
  },
  name: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 8 
  },
  info: { 
    fontSize: 14, 
    color: '#666', 
    marginBottom: 4 
  },
  sectionHeader: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    marginTop: 16, 
    marginBottom: 8,
    color: '#FF6347'
  },
  bullet: { 
    fontSize: 16, 
    marginBottom: 4, 
    paddingLeft: 8,
    lineHeight: 22
  },
  step: {
    fontSize: 16,
    marginBottom: 8,
    lineHeight: 22
  }
});

export default RecipeDetailsScreen;