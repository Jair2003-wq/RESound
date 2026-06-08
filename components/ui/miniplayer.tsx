import Entypo from '@expo/vector-icons/Entypo';
import { useRouter } from "expo-router";
import { Montserrat_400Regular, useFonts } from "@expo-google-fonts/montserrat";
import {
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { usePlayer } from "../context/playercontext";
import { useThemeCustom } from '@/components/context/themecontext';
export default function MiniPlayer() {
    const [fontsLoaded] = useFonts({
        Montserrat_400Regular
    });
    const {theme}=useThemeCustom();
    const router = useRouter();
    const insets = useSafeAreaInsets();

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
            style={[styles.container, { bottom: insets.bottom -140},{backgroundColor:theme.card},{borderColor:theme.border}]}
            onPress={() => router.push('../reproducer')}
            activeOpacity={0.9}
        >
            <Image
                source={{ uri: currentSong?.portada_url }}
                style={styles.image}
            />
            <View style={styles.info}>
                <Text style={[styles.title,{color:theme.text}]} numberOfLines={1}>
                    {currentSong?.titulo}
                </Text>
                <Text style={[styles.artist,{color:theme.text}]} numberOfLines={1}>
                    {currentSong?.artistas?.nombre || "Artista"}
                </Text>
            </View>
            <View style={styles.controls}>
                <TouchableOpacity onPress={previousSong}>
                    <Entypo name="controller-jump-to-start" size={22} color={theme.text} />
                </TouchableOpacity>
                <TouchableOpacity onPress={togglePlay}>
                    <Entypo
                        name={isPlaying ? "controller-paus" : "controller-play"}
                        size={28}
                        color={theme.text}
                    />
                </TouchableOpacity>
                <TouchableOpacity onPress={nextSong}>
                    <Entypo name="controller-next" size={22} color={theme.text} />
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        borderWidth:2,
        position: 'absolute',
        height: 60,
        width:350,
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
        elevation: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    image: {
        width: 50,
        height: 50,
        borderRadius: 10,
    },
    info: {
        flex: 1,
        marginLeft: 12,
        fontFamily:'Montserrat_400Regular',
    },
    title: {
        fontSize: 15,
        fontWeight: 'bold',
        fontFamily:'Montserrat_400Regular',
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