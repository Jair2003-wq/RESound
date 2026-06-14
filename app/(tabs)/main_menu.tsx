import { useThemeCustom } from '@/components/context/themecontext';
import { Montserrat_400Regular, useFonts } from "@expo-google-fonts/montserrat";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useRouter } from "expo-router";
import {
    Animated,
    Easing,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import 'react-native-url-polyfill/auto';

import MiniPlayer from "@/components/ui/miniplayer";
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import { Audio } from "expo-av";

import { useVoiceCommands } from '@/components/context/useVoiceCommands';
import { useRef, useState } from "react";

export default function MainMenu() {
    const {theme}=useThemeCustom();

    const router = useRouter();

    const [recognizedText, setRecognizedText] = useState("");

    const [recording, setRecording] = useState<any>(null);

    const [isRecording, setIsRecording] = useState(false);
    const {handleVoiceCommand}=useVoiceCommands();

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
               if (data.text){
                setRecognizedText(data.text);
                handleVoiceCommand(data.text);
            }

            }

        } catch (error) {

            console.log("WHISPER ERROR:");
            console.log(error);

        }

    }

    // =========================
    // ANIMACIONES BOTONES
    // =========================

    const scalePlaylist = useRef(new Animated.Value(1)).current;
    const scaleGenero = useRef(new Animated.Value(1)).current;
    const scaleMusic = useRef(new Animated.Value(1)).current;
    const scaleAsist = useRef(new Animated.Value(1)).current;
    const scaleForYou = useRef(new Animated.Value(1)).current;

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
    return (

        <SafeAreaView style={{ flex: 1, backgroundColor:theme.background }}>

            <View style={StyleSheet.absoluteFillObject}>
            </View>

            <ScrollView contentContainerStyle={styles.container}>

                <View style={styles.headerContainer}>

                    <Text style={[styles.title,{color:theme.text}]}>
                        RESound
                    </Text>
                </View>

                <View style={styles.menuWrapper}>

                    <View style={styles.rowContainer}>

                        <Animated.View
                            style={{
                                transform: [{ scale: scalePlaylist }]
                            }}
                        >

                            <TouchableOpacity
                                style={[styles.buttonPlaylist,{borderColor:theme.border},{backgroundColor:theme.card}]}
                                activeOpacity={1}

                                onPressIn={() =>
                                    animateScale(scalePlaylist, 1.1)
                                }

                                onPressOut={() =>
                                    animateScale(scalePlaylist, 1)
                                }

                                onPress={() =>
                                    router.push('../playlist')
                                }
                            >
                                <MaterialIcons name="playlist-add" size={40} color={theme.text} />

                                <Text style={[styles.text,{color:theme.text}]}>
                                    Playlist
                                </Text>

                            </TouchableOpacity>

                        </Animated.View>

                        <Animated.View
                            style={{
                                transform: [{ scale: scaleGenero }]
                            }}
                        >

                            <TouchableOpacity
                                style={[styles.buttonGenero,{borderColor:theme.border},{backgroundColor:theme.card}]}
                                activeOpacity={1}
                                onPress={()=>router.push('../generos')}

                                onPressIn={() =>
                                    animateScale(scaleGenero, 1.1)
                                }

                                onPressOut={() =>
                                    animateScale(scaleGenero, 1)
                                }
                            >
                                <MaterialCommunityIcons name="folder-music" size={40} color={theme.text} />

                                <Text style={[styles.text,{color:theme.text}]}>
                                    Género
                                </Text>

                            </TouchableOpacity>

                        </Animated.View>
                        </View>
                        <View style={styles.rowContainer}>
                    <Animated.View
                        style={{
                            transform: [{ scale: scaleMusic }],
                            alignItems: 'center'
                        }}
                    >

                        <TouchableOpacity
                            style={[styles.buttonTop,{borderColor:theme.border},{backgroundColor:theme.card}]}
                            activeOpacity={1}
                            onPress={()=>router.push('../top10')}

                            onPressIn={() =>
                                animateScale(scaleMusic, 1.1)
                            }

                            onPressOut={() =>
                                animateScale(scaleMusic, 1)
                            }
                        >
                            <AntDesign name="fire" size={35} color={theme.text} />

                            <Text style={[styles.textTops,{color:theme.text}]}>
                                Mas reproducidos
                            </Text>

                        </TouchableOpacity>

                    </Animated.View>

                    <Animated.View
                    style={{
                        transform:[{scale:scaleForYou}],
                        alignItems:'center',
                    }}
                    >
                        <TouchableOpacity
                        style={[styles.buttonForYou,{borderColor:theme.border},{backgroundColor:theme.card}]}
                        activeOpacity={1}
                        onPress={()=>router.push('../foryou')}>
                             <FontAwesome6 name="face-smile-beam" size={40} color={theme.text} />
                        <Text style={[styles.text,{color:theme.text}]}>
                            Para ti
                        </Text>

                        </TouchableOpacity>

                    </Animated.View>
                    </View>

                    <Animated.View
                        style={{
                            transform: [{ scale: scaleAsist }],
                            alignItems: 'center'
                        }}
                    >

                        <TouchableOpacity
                            style={[styles.buttonAsist,{borderColor:theme.border},{backgroundColor:theme.card}]}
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
                            <FontAwesome name="microphone" size={50} color={theme.text} />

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

    headerContainer: {
        width: '100%',
        alignItems: 'center',
        marginBottom: 25,
    },

    title: {
        fontSize: 32,
        fontFamily: "Montserrat_400Regular",
        textAlign: 'center',
    },

    menuWrapper: {
        width: '100%',
        alignItems: 'center',
    },

    rowContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        width: '100%',
        gap: 30,
        maxWidth: 360,
        paddingHorizontal: 5,
        marginBottom: 14,
    },

    buttonPlaylist: {
        width: 150,
        height: 100,
        borderWidth: 1,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },


    text: {
        fontSize: 24,
        fontFamily: "Montserrat_400Regular",
        marginTop: 5,

    },

    buttonGenero: {
        width: 150,
        height: 100,
        borderWidth: 1,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },

    buttonTop: {
        width: 150,
        height: 100,
        borderWidth: 1,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.04)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 35,
    },
    buttonForYou:{
        width:150,
        height:100,
        borderWidth:1,
        borderRadius:20,
        alignItems:'center',
        justifyContent:'center',
        marginBottom:35,
    },
    textTops: {
        fontSize: 18,
        fontFamily: "Montserrat_400Regular",
        marginTop: 5,
    },
    buttonAsist: {
        width: 140,
        height: 140,
        borderRadius: 70,
        borderWidth: 2,
        backgroundColor: 'rgba(255,255,255,0.04)',
        alignItems: 'center',
        justifyContent: 'center',
    },
});