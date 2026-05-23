import { Montserrat_400Regular, useFonts } from "@expo-google-fonts/montserrat";
import {
    Animated,
    Easing,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import Slider from "@react-native-community/slider";
import { Audio } from "expo-av";
import Entypo from '@expo/vector-icons/Entypo';
import { useEffect, useRef, useState } from "react";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { useRouter } from "expo-router";

export default function Reproducer() {
    const router=useRouter();

    const [sound, setSound] = useState<Audio.Sound | null>(null);

    const [isPlaying, setIsPlaying] = useState(false);

    const [position, setPosition] = useState(0);

    const [duration, setDuration] = useState(1);

    const animation = useRef(new Animated.Value(300)).current;

    useEffect(() => {

        loadAudio();

        startAnimation();

        return () => {
            if (sound) {
                sound.unloadAsync();
            }
        };

    }, []);

    async function loadAudio() {

        const { sound } = await Audio.Sound.createAsync(
            require("../../assets/music/Drake - shabang.mp3"),
            { shouldPlay: false }
        );

        setSound(sound);

        sound.setOnPlaybackStatusUpdate((status: any) => {

            if (status.isLoaded) {

                setPosition(status.positionMillis);

                setDuration(status.durationMillis || 1);

            }

        });

    }

    async function togglePlay() {

        if (!sound) return;

        if (isPlaying) {

            await sound.pauseAsync();

        } else {

            await sound.playAsync();

        }

        setIsPlaying(!isPlaying);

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
                toValue: -300,
                duration: 7000,
                easing: Easing.linear,
                useNativeDriver: true,
            })
        ).start();

    }

    const [fontsLoaded] = useFonts({
        Montserrat_400Regular
    });

    if (!fontsLoaded) return null;

    return (

        <View style={styles.container}>
            <TouchableOpacity style={styles.arrowButton} onPress={() => router.push('/main_menu')}>
                <FontAwesome6 name="circle-arrow-left" size={24} color="black" />
            </TouchableOpacity>

            <Image
                source={require("@/assets/images/imagen_cancion.png")}
                style={styles.cancion}
            />

            <View style={styles.textContainer}>

                <Animated.Text
                    style={[
                        styles.desc_cancion,
                        {
                            transform: [{ translateX: animation }]
                        }
                    ]}
                >
                    uwu ft. uwu
                </Animated.Text>

            </View>

            <Slider
                style={styles.slider}
                minimumValue={0}
                maximumValue={duration}
                value={position}
                minimumTrackTintColor="black"
                maximumTrackTintColor="gray"
                thumbTintColor="black"
                onSlidingComplete={handleSlider}
            />

            <View style={styles.timeContainer}>
                <Text>{formatTime(position)}</Text>
                <Text>{formatTime(duration)}</Text>
            </View>

            <View style={styles.controls}>

                <TouchableOpacity>
                    <Entypo
                        name="controller-jump-to-start"
                        size={30}
                        color="black"
                    />
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.playButton}
                    onPress={togglePlay}
                >
                    <Entypo
                        name={isPlaying ? "controller-paus" : "controller-play"}
                        size={35}
                        color="black"
                    />
                </TouchableOpacity>

                <TouchableOpacity>
                    <Entypo
                        name="controller-next"
                        size={30}
                        color="black"
                    />
                </TouchableOpacity>

            </View>

            <TouchableOpacity style={styles.buttonAsist}>
                <Image
                    style={styles.asistIcon}
                    source={require("@/assets/images/logonegro.png")}
                />
            </TouchableOpacity>

        </View>
    )
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#fff",
        alignItems: "center",
    },
    arrowButton:{
        position:'absolute',
        top:50,
        left:50,

    },

    cancion: {
        width: 150,
        height: 150,
        borderRadius: 20,
        marginTop: 200,
    },

    textContainer: {
        width: 250,
        overflow: "hidden",
        marginTop: 20,
        height: 40,
        justifyContent: "center",
    },

    desc_cancion: {
        fontSize: 24,
        fontFamily: "Montserrat_400Regular",
        position: "absolute",
    },

    slider: {
        width: 250,
        marginTop: 20,
    },

    timeContainer: {
        width: 250,
        flexDirection: "row",
        justifyContent: "space-between",
    },

    controls: {
        flexDirection: "row",
        alignItems: "center",
        gap: 30,
        marginTop: 10,
    },

    playButton: {
        width: 60,
        height: 60,
        borderRadius: 30,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 0,
    },

    buttonAsist: {
        position: 'absolute',
        top: 550,
        right: 110,
        width: 150,
        height: 150,
        borderRadius: 75,
        borderWidth: 2,
        alignItems: 'center',
        justifyContent: 'center'
    },

    asistIcon: {
        width: 50,
        height: 50,
        resizeMode: "contain",
    },

});