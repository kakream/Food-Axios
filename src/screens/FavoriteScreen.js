import React, { useState, useEffect } from "react";
import { View, Text, Image, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

const FavoriteScreen = ({ navigation }) => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const storageFavorite = await AsyncStorage.getItem("favorite");
        let favorite = storageFavorite ? JSON.parse(storageFavorite) : [];
        setFavorites(favorite);
      } catch (error) {
        console.error("Error Loading Favorite", error);
      }
    };

    const unsubscribe = navigation.addListener("focus", loadFavorites);
    return unsubscribe;
  }, [navigation]);

  const handlePress = (recipe) => {
    navigation.navigate("RecipeDetail", { recipe });
  };

  const renderFavoriteItem = ({ item }) => (
    <TouchableOpacity style={styles.favoriteItem} onPress={() => handlePress(item)}>
      <Image style={styles.favoriteImage} source={{ uri: item.strMealThumb }} />
      <View style={styles.favoriteInfo}>
        <Text style={styles.favoriteTitle}>{item.strMeal}</Text>
        <Text style={styles.favoriteCategory}>{item.strCategory} | {item.strArea}</Text>
      </View>
      <MaterialIcons name="arrow-forward-ios" size={20} color="black" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.idMeal.toString()}
        renderItem={renderFavoriteItem}
        ListEmptyComponent={<Text style={styles.emptyMessage}>No favorites yet!</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 20,
  },
  favoriteItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  favoriteImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  favoriteInfo: {
    flex: 1,
    marginLeft: 15,
    justifyContent: "center",
  },
  favoriteTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  favoriteCategory: {
    fontSize: 14,
    color: "#777",
    marginTop: 4,
  },
  emptyMessage: {
    textAlign: "center",
    fontSize: 18,
    color: "#aaa",
    marginTop: 20,
  },
});

export default FavoriteScreen;
