import React, { useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import PokemonCard from "../components/pokemon-card";
import SearchBarComponent from "../components/search-bar";
import { AppText } from "../constants/app-text";
import { PokemonContext } from "../hooks/pokemon-context";
import { fontStyle } from "../style/font-style";
import { uiStyle } from "../style/ui-style";

export default function Index() {
  const [loading, setLoading] = useState(false);
  const [pokemons, setPokemons] = useState([]);
  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const response = await fetch(
          "https://pokeapi.co/api/v2/pokemon?limit=20"
        );
        const data = await response.json();
        console.log("data", data);
        await fetchDetailedPokemons(data.results);
      } catch (error) {
        console.error("حدث خطأ أثناء جلب البيانات:", error);
      } finally {
        setLoading(false);
      }
    }

    async function fetchDetailedPokemons(basicData) {
      try {
        const detailPromises = basicData.map(async (pokemon) => {
          const response = await fetch(pokemon.url);
          const details = await response.json();
          return {
            name: pokemon.name,
            image: details.sprites.front_default,
            type: details.types,
          };
        });
        const detailedResults = await Promise.all(detailPromises);
        console.log(detailedResults);
        setPokemons(detailedResults);
      } catch (error) {
        console.error("خطأ في جلب تفاصيل الصور:", error);
      }
    }
    fetchData();
  }, []);

  return (
    <PokemonContext.Provider value={pokemons}>
      <SafeAreaView style={uiStyle.container}>
        <View style={{ flex: 1, margin: 20 }}>
          <Text style={fontStyle.title}>{AppText.nameApp}</Text>
          <Text style={fontStyle.subTitle}>{AppText.subTitle}</Text>
          <SearchBarComponent />
          {loading ? (
            <ActivityIndicator
              color={"#4B4E6D"}
              size={"large"}
              style={{ marginTop: 20 }}
            />
          ) : (
            <PokemonCard></PokemonCard>
          )}
        </View>
      </SafeAreaView>
    </PokemonContext.Provider>
  );
}
