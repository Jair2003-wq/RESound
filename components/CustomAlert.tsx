import { Montserrat_400Regular, useFonts } from "@expo-google-fonts/montserrat";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Props {
    visible: boolean;
    title: string;
    message: string;
    onClose: () => void;
}

export default function CustomAlert({ visible, title, message, onClose }: Props) {
    const [fontsLoaded] = useFonts({ Montserrat_400Regular });
    if (!fontsLoaded) return null;

    return (
        <Modal visible={visible} transparent animationType="fade">
            <View style={styles.overlay}>
                <View style={styles.box}>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.message}>{message}</Text>
                    <TouchableOpacity style={styles.button} onPress={onClose}>
                        <Text style={styles.buttonText}>Aceptar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.7)",
        justifyContent: "center",
        alignItems: "center",
    },
    box: {
        width: 300,
        backgroundColor: "#0a0914",
        padding: 25,
        borderRadius: 20,
        alignItems: "center",
        borderWidth: 1,
        borderColor: '#e32fec',
        elevation: 10,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#ffffff',
        fontFamily: "Montserrat_400Regular",
        textAlign: 'center',
        marginBottom: 10,
    },
    message: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.75)',
        fontFamily: "Montserrat_400Regular",
        textAlign: 'center',
        marginBottom: 20,
    },
    button: {
        backgroundColor: '#e32fec',
        paddingVertical: 10,
        paddingHorizontal: 40,
        borderRadius: 20,
        elevation: 3,
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        fontFamily: "Montserrat_400Regular",
    },
});