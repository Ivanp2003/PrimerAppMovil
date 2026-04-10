import{StyleSheet,Text,TouchableOpacity}from "react-native";

type SimpleTouchButtonProps = {
    title: string;
    onPress: () => void;
};

export default function SimpleTouchButton({ title, onPress }: SimpleTouchButtonProps) {
    return(
        <TouchableOpacity 
            onPress={onPress}
            style={styles.button}
        >
            <Text style={styles.text}>{title}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        marginTop: 12,
        backgroundColor: "#171881",
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius:8
    },
    text: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
});

