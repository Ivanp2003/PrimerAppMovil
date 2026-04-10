import {router} from "expo-router";
import { View, Text, Button,StyleSheet } from "react-native";

export default function MensajeScreen(){
    return(
        <View>
            <Text>Esta es la nueva página de la app</Text>
            <Button title="Volver" onPress={()=>router.back()} />
        </View>
    );
}

const styles =StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#ebfa1f"
    }
})
