import React from "react";
import { Text, View, StyleSheet,Image,Button,Alert } from "react-native";//Siempre importat los componentes a utilizar
import SimpleTouchButton from "@/components/simple-touch-button";
import {router} from "expo-router";

const App = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hola mundo</Text>
      <Image source={require("../assets/images/jake.png")}
        style={styles.Image}
      />
      <Button
        color="red"
        title="Presioname"
        onPress={() => Alert.alert("Hola EPN")}
      />
      <SimpleTouchButton
        title="Touchable Reutilizable"
        onPress={() => router.push("/mensaje")}
      />
      <SimpleTouchButton
        title="Boton para navegar"
        onPress={() => Alert.alert("AAAAAAA")}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#89cfa4",
  },
  title: {
    fontSize: 30,
    color: "#1508ca",
  },
  Image: {
    width: 152,
    height: 220,
    borderRadius: 20
  },
});

export default App;