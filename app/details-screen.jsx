
import { useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';
import { uiStyle } from '../style/ui-style';

export default function DetailsScreen() {
const params=useLocalSearchParams();
const pokemon = params.pokemon ? JSON.parse(params.pokemon) : null;
console.log(pokemon['name']);
    return (
        <View style={uiStyle.container}>
            <Text style={{fontSize:40}}>{pokemon['name']}</Text>
        </View>
    );
}