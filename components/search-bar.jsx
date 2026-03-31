import { Feather, Octicons } from "@expo/vector-icons";
import { TextInput, View } from "react-native";
import { getPixSize, uiStyle } from "../style/ui-style";


export default function SearchBarComponent() {
    return (
        <View style={[uiStyle.row,{
            marginTop: getPixSize(5),
      }]}>
      <View style={uiStyle.searchCard}>
         <Feather name="search" size={24} color="black" />
         <TextInput style={{flex:1,}}></TextInput>
      </View>
      <Octicons name="sliders" size={24} color="white" style={uiStyle.icon}/>
      </View>
    );
}