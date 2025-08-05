import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

const RecipeCard = ({ recipe, navigation, isFavorite, onToggleFavorite }) => {
  const handlePress = () => {
    navigation.navigate("RecipeDetail", { recipe });
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress}>
      {/* รูปอาหาร */}
      <Image style={styles.image} source={{ uri: recipe.strMealThumb }} />
      
      {/* ปุ่ม Favorite หัวใจ */}
      <TouchableOpacity style={styles.favoriteButton} onPress={onToggleFavorite}>
        <MaterialIcons 
          name={isFavorite ? "favorite" : "favorite-border"} 
          size={24} 
          color={isFavorite ? "#ff6f61" : "#ccc"} 
        />
      </TouchableOpacity>

      {/* รายละเอียดเมนู */}
      <View style={styles.textContainer}>
        <Text style={styles.title}>{recipe.strMeal}</Text>
        <View style={styles.footer}>
          <Text style={styles.category}>{recipe.strCategory}</Text>
          <MaterialIcons name="arrow-forward-ios" size={20} color="black" />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginVertical: 8,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 5,
    padding: 10,
    position: "relative", // ให้ตำแหน่งลูกหัวใจถูกต้อง
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  favoriteButton: {
    position: "absolute",
    top: 5,
    right: 5,
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    padding: 5,
    borderRadius: 50,
  },
  textContainer: {
    flex: 1,
    paddingLeft: 12,
    justifyContent: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  category: {
    fontSize: 14,
    color: "#777",
    marginTop: 4,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});

export default RecipeCard;
