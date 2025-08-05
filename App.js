import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './src/screens/HomeScreen';
import RecipeDetailScreen from './src/screens/RecipeDetailScreen';
import FavoriteScreen from './src/screens/FavoriteScreen';

const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home"
        screenOptions={
          {headerStyle: {backgroundColor: "#2e8b57"},
          headerTintColor: "white",
          headerTitleAlign: "center",
          headerTitleStyle: { fontSize: 24, fontWeight: "bold"}
          }
        }
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{
            title: "E a t .... M E 🍴"
          }}
        />
        <Stack.Screen name="RecipeDetail" component={RecipeDetailScreen} />
        <Stack.Screen name="Favorite" component={FavoriteScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;