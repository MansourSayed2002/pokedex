import { uiStyle } from "@/style/ui-style";
import { useContext } from "react";
import { Image, Pressable, Text, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import { colorsByType } from "../constants/type-poke";
import { PokemonContext } from "../hooks/pokemon-context";
import { fontStyle } from "../style/font-style";
import { router } from "expo-router";
function PokemonCard() {
    const pokemon=useContext(PokemonContext);
    return (
        <FlatList
        numColumns={2}
        data={pokemon}
        keyExtractor={(item) => item['name']}
        renderItem={({ item }) => (
          <Pressable onPress={()=>router.push({
            pathname:"details-screen",
            params:{
              "pokemon":JSON.stringify(item),
            }
          })}>
            <View style={[uiStyle.card,{backgroundColor:colorsByType[item['type'][0]['type']['name']]+50}]}>
            <Image source={{uri:item['image']}} style={{
            width:150,
            height:150
            }}></Image>
            <Text style={fontStyle.hint}>
              {item['name']}
            </Text>
            <Text style={fontStyle.subHint}>
              {item['type'][0]['type']['name']}
            </Text>
          </View>
          </Pressable>
          
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
        
    );
}


export default PokemonCard;