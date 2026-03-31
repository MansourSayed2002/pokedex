import { PixelRatio } from "react-native";

import { StyleSheet } from "react-native";

export const getPixSize = (size) => {
  return PixelRatio.getPixelSizeForLayoutSize(size);
};

export const uiStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  searchCard: {
    backgroundColor: "#F2F2F7",
    flexDirection: "row",
    flex: 1,
    paddingHorizontal: getPixSize(6),
    paddingVertical: getPixSize(3),
    alignItems: "center",
    borderRadius: getPixSize(4),
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: getPixSize(3),
  },
  column: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
  },
  icon: {
    backgroundColor: "#4B4E6D",
    padding: getPixSize(5),
    borderRadius: getPixSize(4),
  },
  card:{
    width:getPixSize(200),
    backgroundColor:"#F2F2F7",
    borderRadius:getPixSize(10),
        alignItems:"center",
    margin:getPixSize(5),
    justifyContent:"center",
   padding:getPixSize(10)
  }

});
