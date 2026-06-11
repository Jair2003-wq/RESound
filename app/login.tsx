import CustomAlert from "@/components/CustomAlert";
import { Montserrat_400Regular, useFonts } from "@expo-google-fonts/montserrat";
import Feather from '@expo/vector-icons/Feather';
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { ActivityIndicator, Animated, Easing, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { supabase } from "./lib/supabase";

export default function Login( {navigation} : any){
    const router = useRouter();
    const[email,setEmail]=useState("");
    const[password, setPassword]=useState("");
    const[loading, setLoading]=useState(false);
    const[fontsLoaded]=useFonts({ Montserrat_400Regular });

    const [alertVisible, setAlertVisible] = useState(false);
    const [alertTitle, setAlertTitle] = useState("");
    const [alertMessage, setAlertMessage] = useState("");
    const showAlert = (title: string, message: string) => { setAlertTitle(title); setAlertMessage(message); setAlertVisible(true); };

    const logoTranslateY = useRef(new Animated.Value(-50)).current; 
    const logoOpacity = useRef(new Animated.Value(0)).current;
    const logoBeatScale = useRef(new Animated.Value(1)).current;
    const emailScale = useRef(new Animated.Value(1)).current;
    const passwordScale = useRef(new Animated.Value(1)).current;
    const buttonScale = useRef(new Animated.Value(1)).current;
    const linkScale = useRef(new Animated.Value(1)).current;

    const noteAnim1 = useRef(new Animated.Value(0)).current;
    const noteAnim2 = useRef(new Animated.Value(0)).current;
    const noteAnim3 = useRef(new Animated.Value(0)).current;
    const noteAnim4 = useRef(new Animated.Value(0)).current;
    const noteAnim5 = useRef(new Animated.Value(0)).current;
    const noteAnim6 = useRef(new Animated.Value(0)).current;

    const waveAnim1 = useRef(new Animated.Value(0)).current;
    const waveAnim2 = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const startFloating = (value: Animated.Value, duration: number) => {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(value, { toValue: 1, duration: duration, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
                    Animated.timing(value, { toValue: 0, duration: duration, easing: Easing.inOut(Easing.ease), useNativeDriver: true })
                ])
            ).start();
        };

        const startWaves = (value: Animated.Value, duration: number) => {
            Animated.loop(
                Animated.timing(value, { toValue: 1, duration: duration, easing: Easing.linear, useNativeDriver: true })
            ).start();
        };

        startFloating(noteAnim1, 3000);
        startFloating(noteAnim2, 4200);
        startFloating(noteAnim3, 3500);
        startFloating(noteAnim4, 4800);
        startFloating(noteAnim5, 3800);
        startFloating(noteAnim6, 5200);
        startWaves(waveAnim1, 14000);
        startWaves(waveAnim2, 10000);

        Animated.parallel([
            Animated.timing(logoTranslateY, {
                toValue: 0,
                duration: 800,
                easing: Easing.out(Easing.back(1)),
                useNativeDriver: true,
            }),
            Animated.timing(logoOpacity, {
                toValue: 1,
                duration: 800,
                useNativeDriver: true,
            }),
        ]).start(() => {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(logoBeatScale, {
                        toValue: 1.05,
                        duration: 1000,
                        easing: Easing.inOut(Easing.ease),
                        useNativeDriver: true,
                    }),
                    Animated.timing(logoBeatScale, {
                        toValue: 1,
                        duration: 1000,
                        easing: Easing.inOut(Easing.ease),
                        useNativeDriver: true,
                    }),
                ])
            ).start();
        });
    }, []);

    const animateScale = (animatedValue: Animated.Value, toValue: number) => {
        Animated.timing(animatedValue, {
            toValue: toValue,
            duration: 200, 
            easing: Easing.out(Easing.quad),
            useNativeDriver: true,
        }).start();
    };

    if (!fontsLoaded) return null;

    const handleLogin = async () => {
        if(!email || !password){
            showAlert("Campos vacíos", "Por favor completa todos los campos");
            return;
        }
        setLoading(true);
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });
        
        if(error){
            setLoading(false);
            showAlert("Error", "Correo o contraseña incorrectos");
        } else {
            if(data.user) {
                await supabase
                    .from("usuarios")
                    .update({ ultimo_login: new Date().toISOString() })
                    .eq("id_usuario", data.user.id);

                const { data: usuario } = await supabase
                    .from("usuarios")
                    .select("generos_seleccionados")
                    .eq("id_usuario", data.user.id)
                    .single();

                setLoading(false);

                if(usuario?.generos_seleccionados) {
                    router.replace("/(tabs)/main_menu" as any);
                } else {
                    router.replace("../preferences");
                }
            }
        }
    }

    const float1 = noteAnim1.interpolate({ inputRange: [0, 1], outputRange: [0, -40] });
    const float2 = noteAnim2.interpolate({ inputRange: [0, 1], outputRange: [0, 50] });
    const float3 = noteAnim3.interpolate({ inputRange: [0, 1], outputRange: [0, -60] });
    const float4 = noteAnim4.interpolate({ inputRange: [0, 1], outputRange: [0, 40] });
    const float5 = noteAnim5.interpolate({ inputRange: [0, 1], outputRange: [0, -55] });
    const float6 = noteAnim6.interpolate({ inputRange: [0, 1], outputRange: [0, 45] });

    const spinWave1 = waveAnim1.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
    const spinWave2 = waveAnim2.interpolate({ inputRange: [0, 1], outputRange: ['360deg', '0deg'] });

    return(
        <View style={styles.container}>
            <CustomAlert visible={alertVisible} title={alertTitle} message={alertMessage} onClose={() => setAlertVisible(false)} />

            <View style={StyleSheet.absoluteFillObject}>
                <View style={styles.darkBackground} />
                <Animated.View style={[styles.floatingNote, { top: 70, left: 35, transform: [{ translateY: float1 }] }]}>
                    <Feather name="music" size={26} color="rgba(227, 47, 236, 0.35)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { top: 180, left: 70, transform: [{ translateY: float2 }] }]}>
                    <Feather name="music" size={20} color="rgba(108, 47, 235, 0.3)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { top: 110, right: 40, transform: [{ translateY: float3 }] }]}>
                    <Feather name="music" size={32} color="rgba(227, 47, 236, 0.4)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { top: 220, right: 80, transform: [{ translateY: float4 }] }]}>
                    <Feather name="music" size={22} color="rgba(108, 47, 235, 0.3)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { bottom: 260, left: 50, transform: [{ translateY: float5 }] }]}>
                    <Feather name="music" size={28} color="rgba(108, 47, 235, 0.35)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { bottom: 220, right: 45, transform: [{ translateY: float6 }] }]}>
                    <Feather name="music" size={31} color="rgba(227, 47, 236, 0.35)" />
                </Animated.View>
                <View style={styles.waveContainer}>
                    <Animated.View style={[styles.waveBack, { transform: [{ rotate: spinWave1 }] }]} />
                    <Animated.View style={[styles.waveFront, { transform: [{ rotate: spinWave2 }] }]} />
                </View>
            </View>

            <Animated.Image
                source={require("@/assets/images/logo.png")}
                style={[styles.logo, { opacity: logoOpacity, transform: [{ translateY: logoTranslateY }, { scale: logoBeatScale }] }]}
            />

            <Text style={styles.titleDark}>Bienvenido a RESound</Text>
            
            <Animated.View style={{ transform: [{ scale: emailScale }], position: 'absolute', top: 350 }}>
                <TextInput
                placeholder="Correo"
                placeholderTextColor="rgba(255,255,255,0.4)"
                value={email}
                onChangeText={setEmail}
                onFocus={() => animateScale(emailScale, 1.05)}
                onBlur={() => animateScale(emailScale, 1)}
                style={[styles.input1, styles.inputDark, { top: 0, position: 'relative' }]}
                autoCapitalize="none"
                keyboardType="email-address"
                />
            </Animated.View>

            <Animated.View style={{ transform: [{ scale: passwordScale }], position: 'absolute', top: 420 }}>
                <TextInput
                placeholder="Contraseña"
                placeholderTextColor="rgba(255,255,255,0.4)"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                onFocus={() => animateScale(passwordScale, 1.05)}
                onBlur={() => animateScale(passwordScale, 1)}
                style={[styles.input2, styles.inputDark, { top: 0, position: 'relative' }]}
                />
            </Animated.View>

            <Animated.View style={{ transform: [{ scale: buttonScale }], position: 'absolute', top: 520 }}>
                <TouchableOpacity 
                style={[styles.button, { top: 0, position: 'relative' }]}
                activeOpacity={1}
                onPressIn={() => animateScale(buttonScale, 1.1)}
                onPressOut={() => animateScale(buttonScale, 1)}
                onPress={handleLogin}
                disabled={loading}>
                    {loading ? (
                        <ActivityIndicator color="white"/>
                    ) : (
                        <Text style={styles.buttonText}>Entrar</Text>
                    )}
                </TouchableOpacity>
            </Animated.View>

            <Animated.View style={{ transform: [{ scale: linkScale }], position: 'absolute', top: 590 }}>
                <TouchableOpacity 
                activeOpacity={1}
                onPressIn={() => animateScale(linkScale, 1.1)} 
                onPressOut={() => animateScale(linkScale, 1)}   
                onPress={() => router.push("../register")}>
                    <Text style={styles.linkDark}>Crear cuenta</Text>
                </TouchableOpacity>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#fff",
        flex: 1,
        justifyContent: "center",
        alignItems:"center",
    },
    darkBackground: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#0a0914', 
    },
    floatingNote: {
        position: 'absolute',
    },
    waveContainer: {
        position: 'absolute',
        bottom: -320,
        width: '100%',
        height: 450,
        alignItems: 'center',
    },
    waveBack: {
        position: 'absolute',
        width: 580,
        height: 560,
        borderRadius: 240,
        backgroundColor: 'rgba(108, 47, 235, 0.22)',
        bottom: 0,
    },
    waveFront: {
        position: 'absolute',
        width: 550,
        height: 530,
        borderRadius: 220,
        backgroundColor: 'rgba(227, 47, 236, 0.25)',
        bottom: -20,
    },
    titleDark: {
        fontSize:24,
        marginBottom:20,
        fontFamily:"Montserrat_400Regular",
        position:'absolute',
        top:270, 
        alignSelf:'center',
        color: '#ffffff', 
    },
    inputDark: {
        backgroundColor: 'rgba(255, 255, 255, 0.04)', 
        borderColor: 'rgba(255, 255, 255, 0.18)',   
        color: '#ffffff',                             
    },
    linkDark: {
        marginTop:15,
        color:"rgba(255,255,255,0.75)",              
        textDecorationLine:"underline",
        fontFamily:"Montserrat_400Regular",
    },
    logo: {
        width: 160, 
        height: 160,
        marginBottom: 20,
        position: 'absolute',
        top: 100, 
        alignSelf:'center'
    },
    title: {
        fontSize:24,
        marginBottom:20,
        fontFamily:"Montserrat_400Regular",
        position:'absolute',
        top:270, 
        alignSelf:'center',
    },
    input1: {
        width: 250,
        height: 40,
        borderWidth: 1,
        borderColor: '#000',
        borderRadius: 8,
        position:'absolute',
        top:350,
        paddingHorizontal: 10,
        backgroundColor:"#ffffff",
        fontFamily:"Montserrat_400Regular",
    },
    input2: {
        width: 250,
        height: 40,
        borderWidth: 1,
        borderColor: '#000',
        borderRadius: 8,
        position:'absolute',
        top:420,
        paddingHorizontal: 10,
        backgroundColor:"#ffffff",
        fontFamily:"Montserrat_400Regular",
    },
    button: {
        backgroundColor: "#e32fec", 
        padding: 10,
        width:250,
        borderRadius: 20,
        position:'absolute',
        top:520,
        alignItems: "center",
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
    },
    buttonText: {
        color:"white",
        fontWeight: 'bold',
        fontFamily:"Montserrat_400Regular",
    },
    linkText:{
        marginTop:15,
        color:"#003366",
        textDecorationLine:"underline",
        fontFamily:"Montserrat_400Regular",
        position:'absolute',
        top: 590, 
        alignSelf:'center',
    }
})