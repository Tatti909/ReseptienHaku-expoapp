import { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Button,
  FlatList,
  ActivityIndicator,
  Image,
} from "react-native";

export default function App() {
  const [ingredient, setIngredient] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleFetch = async () => {
    const q = ingredient.trim();

    if (!q) {
      setRecipes([]);
      setErrorMsg("Please enter an ingredient");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(q)}`
      );

      if (!response.ok) {
        throw new Error("Error in fetch: " + response.statusText);
      }

      const data = await response.json();

      if (!data.meals) {
        setRecipes([]);
        setErrorMsg("No recipes found for this ingredient");
      } else {
        setRecipes(data.meals);
      }
    } catch (error) {
      console.log(error);
      setRecipes([]);
      setErrorMsg("Error fetching recipes. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="ingredient (e.g. tomato)"
        value={ingredient}
        onChangeText={setIngredient}
        autoCapitalize="none"
      />

      <Button title="Find" onPress={handleFetch} />

      {loading && <ActivityIndicator style={{ marginTop: 10 }} />}

      {!loading && errorMsg ? (
        <Text style={styles.error}>{errorMsg}</Text>
      ) : null}

      <FlatList
        data={recipes}
        keyExtractor={(item) => item.idMeal}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Image source={{ uri: item.strMealThumb }} style={styles.image} />
            <Text style={styles.title}>{item.strMeal}</Text>
          </View>
        )}
        style={{ marginTop: 10 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
  input: {
    borderWidth: 1,
    padding: 8,
    marginBottom: 8,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  image: {
    width: 50,
    height: 50,
    marginRight: 10,
  },
  title: {
    fontSize: 16,
  },
  error: {
    marginTop: 10,
    color: "red",
  },
});