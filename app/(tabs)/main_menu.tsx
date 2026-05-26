import 'react-native-url-polyfill/auto';
import { Montserrat_400Regular, useFonts } from "@expo-google-fonts/montserrat";
import { useRouter } from "expo-router";

import {
    Animated,
    Easing,
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import MiniPlayer from "@/components/ui/miniplayer";

import Feather from '@expo/vector-icons/Feather';

import { Audio } from "expo-av";

import { useEffect, useRef, useState } from "react";

export default function MainMenu() {

    const router = useRouter();

    const [recognizedText, setRecognizedText] = useState("");

    const [recording, setRecording] = useState<any>(null);

    const [isRecording, setIsRecording] = useState(false);

    const [fontsLoaded] = useFonts({
        Montserrat_400Regular
    });

    // =========================
    // START RECORDING
    // =========================

    async function startRecording() {

        try {

            const permission =
                await Audio.requestPermissionsAsync();

            if (!permission.granted) {

                console.log("Sin permisos");

                return;

            }

            await Audio.setAudioModeAsync({
                allowsRecordingIOS: true,
                playsInSilentModeIOS: true,
            });

            const { recording } =
                await Audio.Recording.createAsync(
                    Audio.RecordingOptionsPresets.HIGH_QUALITY
                );

            setRecording(recording);

            setIsRecording(true);

            console.log("GRABANDO");

        } catch (error) {

            console.log(error);

        }

    }

    // =========================
    // STOP RECORDING
    // =========================

    async function stopRecording() {

        try {

            if (!recording) return;

            setIsRecording(false);

            await recording.stopAndUnloadAsync();

            const uri = recording.getURI();

            console.log("AUDIO:");
            console.log(uri);

            setRecording(null);

            if (uri) {

                await sendToWhisper(uri);

            }

        } catch (error) {

            console.log("ERROR RECORDING:");
            console.log(error);

        }

    }

    // =========================
    // WHISPER
    // =========================

    async function sendToWhisper(uri: string) {

        try {

            const formData = new FormData();

            formData.append("file", {
                uri,
                type: "audio/m4a",
                name: "audio.m4a",
            } as any);

            formData.append("model", "whisper-1");

            const response = await fetch(
                "https://api.openai.com/v1/audio/transcriptions",
                {
                    method: "POST",
                    headers: {
                        Authorization:
                            `Bearer ${process.env.EXPO_PUBLIC_OPENAI_API_KEY}`,
                    },
                    body: formData,
                }
            );

            const data = await response.json();

            console.log("WHISPER RESULT:");
            console.log(data);

            if (data.text) {

                setRecognizedText(data.text);

                console.log("TEXTO:");
                console.log(data.text);

            }

        } catch (error) {

            console.log("WHISPER ERROR:");
            console.log(error);

        }

    }

    // =========================
    // ANIMACIONES BOTONES
    // =========================

    const scaleArtist = useRef(new Animated.Value(1)).current;
    const scaleGenero = useRef(new Animated.Value(1)).current;
    const scaleMusic = useRef(new Animated.Value(1)).current;
    const scaleAsist = useRef(new Animated.Value(1)).current;

    const animateScale = (
        animatedValue: Animated.Value,
        toValue: number
    ) => {

        Animated.timing(animatedValue, {
            toValue: toValue,
            duration: 150,
            easing: Easing.out(Easing.quad),
            useNativeDriver: true,
        }).start();

    };

    // =========================
    // ANIMACIONES FONDO
    // =========================

    const noteAnim1 = useRef(new Animated.Value(0)).current;
    const noteAnim2 = useRef(new Animated.Value(0)).current;
    const noteAnim3 = useRef(new Animated.Value(0)).current;
    const noteAnim4 = useRef(new Animated.Value(0)).current;

    useEffect(() => {

        const startFloating = (
            value: Animated.Value,
            duration: number
        ) => {

            Animated.loop(
                Animated.sequence([
                    Animated.timing(value, {
                        toValue: 1,
                        duration: duration,
                        easing: Easing.inOut(Easing.ease),
                        useNativeDriver: true
                    }),

                    Animated.timing(value, {
                        toValue: 0,
                        duration: duration,
                        easing: Easing.inOut(Easing.ease),
                        useNativeDriver: true
                    })
                ])
            ).start();

        };

        startFloating(noteAnim1, 3000);
        startFloating(noteAnim2, 4200);
        startFloating(noteAnim3, 3500);
        startFloating(noteAnim4, 4800);

    }, []);

    const float1 = noteAnim1.interpolate({
        inputRange: [0, 1],
        outputRange: [0, -40]
    });

    const float2 = noteAnim2.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 50]
    });

    const float3 = noteAnim3.interpolate({
        inputRange: [0, 1],
        outputRange: [0, -60]
    });

    const float4 = noteAnim4.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 40]
    });

    if (!fontsLoaded) return null;


    return (

        <SafeAreaView style={{ flex: 1, backgroundColor: '#0a0914' }}>

            <View style={StyleSheet.absoluteFillObject}>

                <View style={styles.darkBackground} />

                <Animated.View style={[
                    styles.floatingNote,
                    {
                        top: 70,
                        left: 35,
                        transform: [{ translateY: float1 }]
                    }
                ]}>
                    <Feather
                        name="music"
                        size={26}
                        color="rgba(227, 47, 236, 0.35)"
                    />
                </Animated.View>

                <Animated.View style={[
                    styles.floatingNote,
                    {
                        top: 110,
                        right: 40,
                        transform: [{ translateY: float3 }]
                    }
                ]}>
                    <Feather
                        name="music"
                        size={32}
                        color="rgba(227, 47, 236, 0.4)"
                    />
                </Animated.View>

                <Animated.View style={[
                    styles.floatingNote,
                    {
                        top: 180,
                        left: 70,
                        transform: [{ translateY: float2 }]
                    }
                ]}>
                    <Feather
                        name="music"
                        size={20}
                        color="rgba(108, 47, 235, 0.3)"
                    />
                </Animated.View>

                <Animated.View style={[
                    styles.floatingNote,
                    {
                        top: 220,
                        right: 80,
                        transform: [{ translateY: float4 }]
                    }
                ]}>
                    <Feather
                        name="music"
                        size={22}
                        color="rgba(108, 47, 235, 0.3)"
                    />
                </Animated.View>

            </View>

            <ScrollView contentContainerStyle={styles.container}>

                <View style={styles.headerContainer}>

                    <Text style={styles.title}>
                        RESound
                    </Text>

                    <Text style={styles.voiceText}>
                        {recognizedText}
                    </Text>

                </View>

                <View style={styles.menuWrapper}>

                    <View style={styles.rowContainer}>

                        <Animated.View
                            style={{
                                transform: [{ scale: scaleArtist }]
                            }}
                        >

                            <TouchableOpacity
                                style={styles.buttonArtist}
                                activeOpacity={1}

                                onPressIn={() =>
                                    animateScale(scaleArtist, 1.1)
                                }

                                onPressOut={() =>
                                    animateScale(scaleArtist, 1)
                                }

                                onPress={() =>
                                    router.push('../reproducer')
                                }
                            >

                                <Image
                                    source={require("@/assets/images/paleta.png")}
                                    style={styles.artistIcon}
                                />

                                <Text style={styles.text}>
                                    Artista
                                </Text>

                            </TouchableOpacity>

                        </Animated.View>

                        <Animated.View
                            style={{
                                transform: [{ scale: scaleGenero }]
                            }}
                        >

                            <TouchableOpacity
                                style={styles.buttonGenero}
                                activeOpacity={1}

                                onPressIn={() =>
                                    animateScale(scaleGenero, 1.1)
                                }

                                onPressOut={() =>
                                    animateScale(scaleGenero, 1)
                                }
                            >

                                <Image
                                    source={require("@/assets/images/genero.png")}
                                    style={styles.generoIcon}
                                />

                                <Text style={styles.text}>
                                    Género
                                </Text>

                            </TouchableOpacity>

                        </Animated.View>

                    </View>

                    <Animated.View
                        style={{
                            transform: [{ scale: scaleMusic }],
                            alignItems: 'center'
                        }}
                    >

                        <TouchableOpacity
                            style={styles.buttonMusic}
                            activeOpacity={1}

                            onPressIn={() =>
                                animateScale(scaleMusic, 1.1)
                            }

                            onPressOut={() =>
                                animateScale(scaleMusic, 1)
                            }
                        >

                            <Image
                                source={require("@/assets/images/musica.png")}
                                style={styles.musicIcon}
                            />

                            <Text style={styles.text}>
                                Canción
                            </Text>

                        </TouchableOpacity>

                    </Animated.View>

                    <Animated.View
                        style={{
                            transform: [{ scale: scaleAsist }],
                            alignItems: 'center'
                        }}
                    >

                        <TouchableOpacity
                            style={styles.buttonAsist}
                            activeOpacity={1}

                            onPressIn={() => {

                                animateScale(scaleAsist, 1.1);

                                startRecording();

                            }}

                            onPressOut={() => {

                                animateScale(scaleAsist, 1);

                                stopRecording();

                            }}
                        >

                            <Image
                                source={require("@/assets/images/logonegro.png")}
                                style={styles.asistIcon}
                            />

                        </TouchableOpacity>

                    </Animated.View>

                    <MiniPlayer />

                </View>
            </ScrollView>

        </SafeAreaView>

    );

}

const styles = StyleSheet.create({

    container: {
        backgroundColor: 'transparent',
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 110,
    },

    darkBackground: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#0a0914',
    },

    floatingNote: {
        position: 'absolute',
    },

    headerContainer: {
        width: '100%',
        alignItems: 'center',
        marginBottom: 25,
    },

    title: {
        fontSize: 32,
        fontFamily: "Montserrat_400Regular",
        textAlign: 'center',
        color: '#ffffff',
    },

    voiceText: {
        color: "white",
        marginTop: 10,
        fontSize: 18,
    },

    menuWrapper: {
        width: '100%',
        alignItems: 'center',
    },

    rowContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        width: '100%',
        gap: 20,
        maxWidth: 360,
        paddingHorizontal: 5,
        marginBottom: 25,
    },

    buttonArtist: {
        width: 150,
        height: 100,
        borderWidth: 1,
        borderColor: '#e32fec',
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.04)',
        alignItems: 'center',
        justifyContent: 'center',
    },

    artistIcon: {
        width: 50,
        height: 50,
        tintColor: '#ffffff',
    },

    text: {
        fontSize: 24,
        fontFamily: "Montserrat_400Regular",
        marginTop: 5,
        color: '#ffffff',
    },

    buttonGenero: {
        width: 150,
        height: 100,
        borderWidth: 1,
        borderColor: '#e32fec',
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.04)',
        alignItems: 'center',
        justifyContent: 'center',
    },

    generoIcon: {
        width: 50,
        height: 50,
        tintColor: '#ffffff',
    },

    buttonMusic: {
        width: 150,
        height: 100,
        borderWidth: 1,
        borderColor: '#e32fec',
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.04)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 35,
    },

    musicIcon: {
        width: 50,
        height: 50,
        tintColor: '#ffffff',
    },

    buttonAsist: {
        width: 140,
        height: 140,
        borderRadius: 70,
        borderWidth: 2,
        borderColor: '#e32fec',
        backgroundColor: 'rgba(255,255,255,0.04)',
        alignItems: 'center',
        justifyContent: 'center',
    },

    asistIcon: {
        width: 70,
        height: 70,
        resizeMode: 'contain',
        tintColor: '#ffffff',
    },

});