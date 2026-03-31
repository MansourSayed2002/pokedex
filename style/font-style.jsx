import { PixelRatio, StyleSheet } from "react-native";


const fontSCale=PixelRatio.getFontScale();

export const fontStyle = StyleSheet.create({
    "title":{
        fontSize:40*fontSCale,
        fontWeight:"bold",
        color:"#4B4E6D"
    },"subTitle":{
        color:"grey",
        fontSize:14*fontSCale,
        fontWeight:"400",
        lineHeight:23
    },
    "hint":{
        fontSize:24*fontSCale,
        color:"black",
        fontWeight:"bold"
    },
    "subHint":{
        fontSize:14 * fontSCale,
        color:'grey',
        fontWeight:"300"
    }
});

