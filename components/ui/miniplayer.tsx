import {
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import Entypo from '@expo/vector-icons/Entypo';

import { useRouter } from "expo-router";

import { usePlayer } from "../context/playercontext";

export default function MiniPlayer() {

    const router = useRouter();

    const {
        isPlaying,
        togglePlay,
        currentSong,
        nextSong,
        previousSong
    } = usePlayer();

    if (!currentSong) return null;

    return (

        <TouchableOpacity
            style={styles.container}
            onPress={() => router.push('../reproducer')}
            activeOpacity={0.9}
        >

            <Image
                source={{
                    uri: currentSong?.portada_url
                }}
                style={styles.image}
            />

            <View style={styles.info}>

                <Text
                    style={styles.title}
                    numberOfLines={1}
                >
                    {currentSong?.titulo}
                </Text>

                <Text
                    style={styles.artist}
                    numberOfLines={1}
                >
                    {currentSong?.artistas?.nombre || "Artista"}
                </Text>

            </View>

            <View style={styles.controls}>

                <TouchableOpacity
                    onPress={previousSong}
                >

                    <Entypo
                        name="controller-jump-to-start"
                        size={22}
                        color="black"
                    />

                </TouchableOpacity>

                <TouchableOpacity
                    onPress={togglePlay}
                >

                    <Entypo
                        name={
                            isPlaying
                                ? "controller-paus"
                                : "controller-play"
                        }
                        size={28}
                        color="black"
                    />

                </TouchableOpacity>

                <TouchableOpacity
                    onPress={nextSong}
                >

                    <Entypo
                        name="controller-next"
                        size={22}
                        color="black"
                    />

                </TouchableOpacity>

            </View>

        </TouchableOpacity>

    )

}

const styles = StyleSheet.create({

    container: {
        position: 'absolute',
        bottom: -100,
        left: 0,
        right: 0,
        height: 70,
        backgroundColor: '#ffffff',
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
        marginLeft: 12,
    },

    title: {
        fontSize: 15,
        fontWeight: 'bold',
    },

    artist: {
        fontSize: 12,
        color: 'gray',
        marginTop: 2,
    },

    controls: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
    }

});