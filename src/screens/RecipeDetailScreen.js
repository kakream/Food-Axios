import React, { useState, useEffect } from "react";
import { View, Text, Image, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

const RecipeDetailScreen = ({ route }) => {
  const { recipe } = route.params;
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => { 
    checkIsFavorite();
  }, []);

  const checkIsFavorite = async () => {
    try {
      const storageFavorite = await AsyncStorage.getItem("favorite"); // ✅ แก้ชื่อคีย์ให้ถูกต้อง
      let favorite = storageFavorite ? JSON.parse(storageFavorite) : [];
      const exists = favorite.some((fav) => fav.idMeal === recipe.idMeal);
      setIsFavorite(exists);
    } catch (error) {
      console.error("Error Loading Favorite", error);
    }
  };

  const toggleFavorite = async () => {
    try {
      const storageFavorite = await AsyncStorage.getItem("favorite");
      let favorite = storageFavorite ? JSON.parse(storageFavorite) : [];

      if (isFavorite) {
        // Remove from favorite
        favorite = favorite.filter((fav) => fav.idMeal !== recipe.idMeal);
      } else {
        // Add to favorite
        favorite.push(recipe);
      }

      await AsyncStorage.setItem("favorite", JSON.stringify(favorite));
      setIsFavorite(!isFavorite);
    } catch (error) {
      console.error("Error Saving Favorite", error);
    }
  };

  const renderIngredient = ({ item }) => (
    <View style={styles.ingredientItem}>
      <MaterialIcons name="check-circle" size={18} color="#ff6f61" />
      <Text style={styles.ingredientText}>{item}</Text>
    </View>
  );

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ingredient) {
      ingredients.push(`${measure} ${ingredient}`);
    }
  }

  return (
    <FlatList
      data={ingredients}
      keyExtractor={(item, index) => index.toString()}
      renderItem={renderIngredient}
      ListHeaderComponent={
        <>
          <View style={styles.header}>
            <Image style={styles.image} source={{ uri: recipe.strMealThumb }} />
            <TouchableOpacity style={styles.favoriteButton} onPress={toggleFavorite}>
              <MaterialIcons 
                name={isFavorite ? "favorite" : "favorite-border"} 
                size={28} 
                color={isFavorite ? "#ff6f61" : "#fff"} 
              />
            </TouchableOpacity>
          </View>
          <View style={styles.content}>
            <Text style={styles.title}>{recipe.strMeal}</Text>
            <Text style={styles.category}>{recipe.strCategory} | {recipe.strArea}</Text>
            <Text style={styles.sectionTitle}>-------------- 🍳 Ingredients -------------</Text>
          </View>
        </>
      }
      ListFooterComponent={
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>------------ 📖 Instructions --------------</Text>
          <Text style={styles.instructions}>{recipe.strInstructions}</Text>
        </View>
      }
      
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    position: "relative",
  },
  image: {
    width: "100%",
    height: 230,
  },
  favoriteButton: {
    position: "absolute",
    top: 20,
    right: 20,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    padding: 10,
    borderRadius: 50,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
  },
  category: {
    fontSize: 14,
    color: "#777",
    textAlign: "center",
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 15,
    color: "#ff6f61",
  },
  ingredientItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 5,
  },
  ingredientText: {
    fontSize: 14,
    marginLeft: 8,
    color: "#333",
  },
  instructions: {
    fontSize: 14,
    color: "#555",
    marginTop: 5,
    lineHeight: 22,
  },
});

export default RecipeDetailScreen;