import React, { useState, useEffect } from "react";
import { Text, StyleSheet, View, TextInput, FlatList, Image, TouchableOpacity} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import SearchBox from "../companent/SearchBox";
import RecipeCard from "../companent/RecipeCard";

const HomeScreen = ({ navigation }) => { 
  const [search, setSearch] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [favorites, setFavorites] = useState([]); 

  useEffect(() => {
    fetchRecipes();
    loadFavorites();
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", loadFavorites);
    return unsubscribe;
  }, [navigation]);

  const fetchRecipes = async () => {
    try {
      const response = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/search.php?s="
      );
      setRecipes(response.data.meals || []);
    } catch (error) {
      console.error("Cannot fetch data!!", error);
    }
  };

  const loadFavorites = async () => {
    try {
      const storageFavorite = await AsyncStorage.getItem("favorite");
      setFavorites(storageFavorite ? JSON.parse(storageFavorite) : []);
    } catch (error) {
      console.error("Error loading favorites", error);
    }
  };


  const toggleFavorite = async (recipe) => {
    try {
      let updatedFavorites = [...favorites];
      const index = updatedFavorites.findIndex((fav) => fav.idMeal === recipe.idMeal);

      if (index !== -1) {
        updatedFavorites.splice(index, 1);
      } else {
        updatedFavorites.push(recipe);
      }

      await AsyncStorage.setItem("favorite", JSON.stringify(updatedFavorites));
      setFavorites(updatedFavorites);
    } catch (error) {
      console.error("Error saving favorite", error);
    }
  };

  return (
    <View style={style.container}>
      <View style={style.header}>
        <Text style={style.title}>Menu Bar</Text>
         {/* ปุ่มไปหน้า Favorites */}
         <TouchableOpacity style={style.favoriteButton} onPress={() => navigation.navigate("Favorite")}>
          <Text style={style.favoriteButtonText}>♡ Favorites</Text>
        </TouchableOpacity>
      </View>
      
      <SearchBox
        placeholder="Search recipes..."
        value={search}
        onChangeText={(value) => setSearch(value)}
      />
      <FlatList
        data={recipes.filter((recipe) => 
            recipe.strMeal.toLowerCase().includes(search.toLowerCase())
        )}
        keyExtractor={(item) => item.idMeal}
        renderItem={({ item }) => (
          <RecipeCard 
            recipe={item} 
            navigation={navigation} 
            isFavorite={favorites.some((fav) => fav.idMeal === item.idMeal)}
            onToggleFavorite={() => toggleFavorite(item)}
            />  
        )}
      />
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: "#faebd7",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#8fbc8f",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10, 
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "black", 
  },
  favoriteButton: {
    backgroundColor: "#ea3c53",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20, 
  },
  favoriteButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
});


export default HomeScreen;