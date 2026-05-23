import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import Entypo from '@expo/vector-icons/Entypo';
import { useRouter } from "expo-router";

export default function MiniPlayer({
    isPlaying,
    togglePlay
}: any) {

    const router = useRouter();

    return (
        <TouchableOpacity
            style={styles.container}
            onPress={() => router.push('/reproducer')}
        >

            <Image
                source={require("@/assets/images/imagen_cancion.png")}
                style={styles.image}
            />

            <View style={styles.info}>
                <Text style={styles.title}>uwu ft. uwu</Text>
                <Text>Drake</Text>
            </View>

            <TouchableOpacity onPress={togglePlay}>
                <Entypo
                    name={isPlaying ? "controller-paus" : "controller-play"}
                    size={28}
                    color="black"
                />
            </TouchableOpacity>

        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({

    container: {
        position: 'absolute',
        bottom: 20,
        left: 10,
        right: 10,
        height: 70,
        backgroundColor: '#fff',
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
        elevation: 5,
    },

    image: {
        width: 50,
        height: 50,
        borderRadius: 10,
    },

    info: {
        flex: 1,
        marginLeft: 10,
    },

    title: {
        fontWeight: 'bold',
    }

});