import { useFavorites } from "@/components/context/favoritescontext";
import { useThemeCustom } from '@/components/context/themecontext';
import { Montserrat_400Regular, useFonts } from "@expo-google-fonts/montserrat";
import Feather from "@expo/vector-icons/Feather";
import { useLocalSearchParams } from "expo-router";
import {
    Animated,
    Easing,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import { usePlayer } from "@/components/context/playercontext";
import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import Slider from "@react-native-community/slider";
import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import { supabase } from "../lib/supabase";

export default function Reproducer() {
    const {theme} = useThemeCustom();
    const router = useRouter();
    const { favorites, setFavorites, loadFavorites } = useFavorites();
    const params = useLocalSearchParams();

    const {
        sound,
        isPlaying,
        position,
        duration,
        loadAudio,
        togglePlay,
        songs,
        setSongs,
        currentIndex,
        setCurrentIndex,
        nextSong,
        previousSong,
        currentSong,
        setCurrentSong
    } = usePlayer();

    const animation = useRef(new Animated.Value(300)).current;

    useEffect(() => {
        if (params.song) {
            const parsedSong = JSON.parse(params.song as string);
            setCurrentSong(parsedSong);
            loadAudio(parsedSong.archivo_url, parsedSong);
        }
        startAnimation();
    }, []);

    useEffect(() => {
        getSong();
        loadFavorites();
    }, []);

    async function getSong() {
        try {
            const { data, error } = await supabase
                .from("canciones")
                .select("*");

            console.log(data);

            if (error) {
                console.log(error);
                return;
            }

            if (data && data.length > 0) {
                setSongs(data);
                const index = data.findIndex(
                    (item) => item.id_cancion === currentSong?.id_cancion
                );
                if (index !== -1) {
                    setCurrentIndex(index);
                }
            }
        } catch (error) {
            console.log(error);
        }
    }

    async function toggleFavorite(song: any) {
        const { data: authData } = await supabase.auth.getUser();
        if (!authData.user) return;

        const isFavorite = favorites.includes(song.id_cancion);

        if (isFavorite) {
            await supabase
                .from("favoritos")
                .delete()
                .eq("id_usuario", authData.user.id)
                .eq("id_cancion", song.id_cancion);

            setFavorites((prev: string[]) =>
                prev.filter((id: string) => id !== song.id_cancion)
            );
        } else {
            await supabase
                .from("favoritos")
                .insert({
                    id_usuario: authData.user.id,
                    id_cancion: song.id_cancion
                });

            setFavorites((prev: string[]) => [...prev, song.id_cancion]);
        }
    }

    async function handleSlider(value: number) {
        if (!sound) return;
        await sound.setPositionAsync(value);
    }

    function formatTime(ms: number) {
        const totalSeconds = Math.floor(ms / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
    }

    function startAnimation() {
        animation.setValue(300);
        Animated.loop(
            Animated.timing(animation, {
                toValue: -600,
                duration: 8000,
                easing: Easing.linear,
                useNativeDriver: true,
            })
        ).start();
    }

    const [fontsLoaded] = useFonts({ Montserrat_400Regular });

    if (!fontsLoaded) return null;

    return (
        <View style={[styles.container, {backgroundColor: theme.background}]}>

            <TouchableOpacity
                style={styles.arrowButton}
                onPress={() => router.replace('/(tabs)/main_menu')}
            >
                <FontAwesome6 name="circle-arrow-left" size={24} color={theme.text} />
            </TouchableOpacity>

            <Image
                source={{ uri: currentSong?.portada_url }}
                style={[styles.cancion, {borderColor: theme.border}]}
            />

            <View style={styles.songInfo}>
                <View style={[styles.textContainer, {borderColor: theme.text}]}>
                    <Animated.Text
                        numberOfLines={1}
                        style={[
                            styles.desc_cancion,
                            { transform: [{ translateX: animation }] },
                            {color: theme.text}
                        ]}>
                        {currentSong?.titulo}
                    </Animated.Text>
                </View>
                <TouchableOpacity onPress={() => toggleFavorite(currentSong)}>
                    <Feather
                        name="heart"
                        size={22}
                        color={favorites.includes(currentSong?.id_cancion) ? "#ff2e63" : theme.text}
                    />
                </TouchableOpacity>
            </View>

            <Slider
                style={styles.slider}
                minimumValue={0}
                maximumValue={duration}
                value={position}
                minimumTrackTintColor={theme.text}
                maximumTrackTintColor={theme.text}
                thumbTintColor={theme.text}
                onSlidingComplete={handleSlider}
            />

            <View style={styles.timeContainer}>
                <Text style={{color: theme.text}}>{formatTime(position)}</Text>
                <Text style={{color: theme.text}}>{formatTime(duration)}</Text>
            </View>

            <View style={styles.controls}>
                <TouchableOpacity onPress={previousSong}>
                    <Entypo name="controller-jump-to-start" size={30} color={theme.text} />
                </TouchableOpacity>

                <TouchableOpacity style={styles.playButton} onPress={togglePlay}>
                    <Entypo
                        name={isPlaying ? "controller-paus" : "controller-play"}
                        size={35}
                        color={theme.text}
                    />
                </TouchableOpacity>

                <TouchableOpacity onPress={nextSong}>
                    <Entypo name="controller-next" size={30} color={theme.text} />
                </TouchableOpacity>
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#141313",
        alignItems: "center",
    },
    arrowButton: {
        position: 'absolute',
        top: 60,
        left: 50,
    },
    cancion: {
        width: 300,
        height: 300,
        borderRadius: 20,
        marginTop: 170,
        borderWidth: 2,
        backgroundColor: "#ddd"
    },
    songInfo: {
        width: 300,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 20,
    },
    textContainer: {
        width: 250,
        overflow: "hidden",
        height: 40,
        justifyContent: "center",
    },
    desc_cancion: {
        color: "white",
        fontSize: 24,
        fontFamily: "Montserrat_400Regular",
        position: "absolute",
    },
    slider: {
        width: 300,
        marginTop: 20,
    },
    timeContainer: {
        width: 300,
        flexDirection: "row",
        justifyContent: "space-between",
    },
    controls: {
        flexDirection: "row",
        alignItems: "center",
        gap: 80,
        marginTop: 10,
    },
    playButton: {
        width: 80,
        height: 80,
        borderRadius: 30,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 0,
    },
});