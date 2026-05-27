import { Montserrat_400Regular, useFonts } from "@expo-google-fonts/montserrat";
import { useState, useRef, useEffect } from "react";
import { Alert, ActivityIndicator, Image, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View, Animated, Easing } from "react-native";
import { useRouter } from "expo-router";
import { supabase } from "./lib/supabase";
import Feather from '@expo/vector-icons/Feather';

export default function Register({navigation}: any) {
    const router = useRouter();
    const [nombre, setNombre] = useState("");
    const [apellidos, setApellidos] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [passwordConfirm, setPasswordConfirm] = useState("");
    const [fontsLoaded] = useFonts({ Montserrat_400Regular });
    const [codigo, setCodigo] = useState("");
    const [mostratModal, setMostrarModal] = useState(false);
    const [loading, setLoading] = useState(false);

    const logoTranslateY = useRef(new Animated.Value(-30)).current;
    const logoOpacity = useRef(new Animated.Value(0)).current;
    const logoBeatScale = useRef(new Animated.Value(1)).current;
    const scaleNombre = useRef(new Animated.Value(1)).current;
    const scaleApellidos = useRef(new Animated.Value(1)).current;
    const scaleEmail = useRef(new Animated.Value(1)).current;
    const scalePassword = useRef(new Animated.Value(1)).current;
    const scaleConfirm = useRef(new Animated.Value(1)).current;
    const scaleButton = useRef(new Animated.Value(1)).current;
    const scaleModalInput = useRef(new Animated.Value(1)).current;
    const scaleModalBtn = useRef(new Animated.Value(1)).current;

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
                    Animated.timing(value, { toValue: 1, duration, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
                    Animated.timing(value, { toValue: 0, duration, easing: Easing.inOut(Easing.ease), useNativeDriver: true })
                ])
            ).start();
        };

        const startWaves = (value: Animated.Value, duration: number) => {
            Animated.loop(
                Animated.timing(value, { toValue: 1, duration, easing: Easing.linear, useNativeDriver: true })
            ).start();
        };

        startFloating(noteAnim1, 2800);
        startFloating(noteAnim2, 4000);
        startFloating(noteAnim3, 3300);
        startFloating(noteAnim4, 4600);
        startFloating(noteAnim5, 3600);
        startFloating(noteAnim6, 5000);
        startWaves(waveAnim1, 15000);
        startWaves(waveAnim2, 11000);

        Animated.parallel([
            Animated.timing(logoTranslateY, { toValue: 0, duration: 800, easing: Easing.out(Easing.back(1)), useNativeDriver: true }),
            Animated.timing(logoOpacity, { toValue: 1, duration: 800, useNativeDriver: true }),
        ]).start(() => {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(logoBeatScale, { toValue: 1.05, duration: 1000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
                    Animated.timing(logoBeatScale, { toValue: 1, duration: 1000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
                ])
            ).start();
        });
    }, []);

    const animateScale = (animatedValue: Animated.Value, toValue: number) => {
        Animated.timing(animatedValue, {
            toValue, duration: 150, easing: Easing.out(Easing.quad), useNativeDriver: true,
        }).start();
    };

    if (!fontsLoaded) return null;

    const handleLogin = async () => {
        if (!nombre || !email || !password) {
            alert("Completa los campos");
            return;
        }
        if (password !== passwordConfirm) {
            alert("Tu contraseña no coincide");
            return;
        }
        if (password.length < 6) {
            alert("La contraseña debe tener al menos 6 caracteres");
            return;
        }

        setLoading(true);

        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: { data: { nombre: `${nombre} ${apellidos}` } }
        });

        if (error) {
            setLoading(false);
            Alert.alert("Error", error.message);
            return;
        }

        if (data.user) {
            const { error: dbError } = await supabase.from("usuarios").insert({
                id_usuario: data.user.id,
                nombre: `${nombre} ${apellidos}`,
                correo: email,
                email_verificado: false,
            });

            if (dbError) {
                setLoading(false);
                Alert.alert("Error", dbError.message);
                return;
            }
        }

        setLoading(false);
        setMostrarModal(true);
    };

    const confirmarCodigo = async () => {
        if (!codigo) {
            alert("Ingresa el código que se envió a tu correo");
            return;
        }

        setLoading(true);

        const { error } = await supabase.auth.verifyOtp({
            email, token: codigo, type: "signup",
        });

        setLoading(false);

        if (error) {
            Alert.alert("Error", "Código incorrecto o expirado");
            return;
        }

        await supabase.from("usuarios")
            .update({ email_verificado: true })
            .eq("correo", email);

        alert("¡Cuenta creada exitosamente!");
        setMostrarModal(false);
        router.push("/login");
    };

    const float1 = noteAnim1.interpolate({ inputRange: [0, 1], outputRange: [0, -40] });
    const float2 = noteAnim2.interpolate({ inputRange: [0, 1], outputRange: [0, 50] });
    const float3 = noteAnim3.interpolate({ inputRange: [0, 1], outputRange: [0, -60] });
    const float4 = noteAnim4.interpolate({ inputRange: [0, 1], outputRange: [0, 40] });
    const float5 = noteAnim5.interpolate({ inputRange: [0, 1], outputRange: [0, -55] });
    const float6 = noteAnim6.interpolate({ inputRange: [0, 1], outputRange: [0, 45] });
    const spinWave1 = waveAnim1.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
    const spinWave2 = waveAnim2.interpolate({ inputRange: [0, 1], outputRange: ['360deg', '0deg'] });

    return (
        <View style={styles.container}>
            <View style={StyleSheet.absoluteFillObject}>
                <View style={styles.darkBackground} />
                <Animated.View style={[styles.floatingNote, { top: 50, left: 30, transform: [{ translateY: float1 }] }]}>
                    <Feather name="music" size={24} color="rgba(227, 47, 236, 0.35)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { top: 120, right: 40, transform: [{ translateY: float2 }] }]}>
                    <Feather name="music" size={20} color="rgba(108, 47, 235, 0.3)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { top: 200, left: 60, transform: [{ translateY: float3 }] }]}>
                    <Feather name="music" size={28} color="rgba(227, 47, 236, 0.4)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { bottom: 200, right: 50, transform: [{ translateY: float4 }] }]}>
                    <Feather name="music" size={22} color="rgba(108, 47, 235, 0.3)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { bottom: 150, left: 40, transform: [{ translateY: float5 }] }]}>
                    <Feather name="music" size={26} color="rgba(108, 47, 235, 0.35)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { bottom: 100, right: 30, transform: [{ translateY: float6 }] }]}>
                    <Feather name="music" size={30} color="rgba(227, 47, 236, 0.35)" />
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

            <Text style={styles.title}>Ingresa los datos para crear la cuenta</Text>

            <Animated.View style={{ transform: [{ scale: scaleNombre }] }}>
                <TextInput
                    placeholder="Nombre" placeholderTextColor="rgba(255,255,255,0.4)"
                    value={nombre} onChangeText={setNombre}
                    onFocus={() => animateScale(scaleNombre, 1.05)}
                    onBlur={() => animateScale(scaleNombre, 1)}
                    style={[styles.input, styles.inputDark]}
                />
            </Animated.View>

            <Animated.View style={{ transform: [{ scale: scaleApellidos }] }}>
                <TextInput
                    placeholder="Apellidos" placeholderTextColor="rgba(255,255,255,0.4)"
                    value={apellidos} onChangeText={setApellidos}
                    onFocus={() => animateScale(scaleApellidos, 1.05)}
                    onBlur={() => animateScale(scaleApellidos, 1)}
                    style={[styles.input, styles.inputDark]}
                />
            </Animated.View>

            <Animated.View style={{ transform: [{ scale: scaleEmail }] }}>
                <TextInput
                    placeholder="Correo" placeholderTextColor="rgba(255,255,255,0.4)"
                    value={email} onChangeText={setEmail}
                    onFocus={() => animateScale(scaleEmail, 1.05)}
                    onBlur={() => animateScale(scaleEmail, 1)}
                    style={[styles.input, styles.inputDark]}
                    autoCapitalize="none" keyboardType="email-address"
                />
            </Animated.View>

            <Animated.View style={{ transform: [{ scale: scalePassword }] }}>
                <TextInput
                    placeholder="Contraseña" placeholderTextColor="rgba(255,255,255,0.4)"
                    value={password} onChangeText={setPassword}
                    secureTextEntry
                    onFocus={() => animateScale(scalePassword, 1.05)}
                    onBlur={() => animateScale(scalePassword, 1)}
                    style={[styles.input, styles.inputDark]}
                />
            </Animated.View>

            <Animated.View style={{ transform: [{ scale: scaleConfirm }] }}>
                <TextInput
                    placeholder="Confirmar contraseña" placeholderTextColor="rgba(255,255,255,0.4)"
                    value={passwordConfirm} onChangeText={setPasswordConfirm}
                    secureTextEntry
                    onFocus={() => animateScale(scaleConfirm, 1.05)}
                    onBlur={() => animateScale(scaleConfirm, 1)}
                    style={[styles.input, styles.inputDark]}
                />
            </Animated.View>

            <Animated.View style={{ transform: [{ scale: scaleButton }], marginTop: 10 }}>
                <TouchableOpacity
                    style={styles.button} activeOpacity={1}
                    onPressIn={() => animateScale(scaleButton, 1.1)}
                    onPressOut={() => animateScale(scaleButton, 1)}
                    onPress={handleLogin} disabled={loading}>
                    {loading ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <Text style={styles.buttonText}>Crear usuario</Text>
                    )}
                </TouchableOpacity>
            </Animated.View>

            <Modal visible={mostratModal} transparent animationType="fade">
                <View style={styles.overlay}>
                    <View style={styles.modalBox}>
                        <Text style={styles.modalTitle}>Ingresa el código de confirmación</Text>

                        <Animated.View style={{ transform: [{ scale: scaleModalInput }] }}>
                            <TextInput
                                placeholder="Código" placeholderTextColor="rgba(0,0,0,0.3)"
                                value={codigo} onChangeText={setCodigo}
                                onFocus={() => animateScale(scaleModalInput, 1.05)}
                                onBlur={() => animateScale(scaleModalInput, 1)}
                                style={styles.input}
                                keyboardType="number-pad"
                            />
                        </Animated.View>

                        <Animated.View style={{ transform: [{ scale: scaleModalBtn }], marginTop: 10 }}>
                            <TouchableOpacity
                                style={styles.button} activeOpacity={1}
                                onPressIn={() => animateScale(scaleModalBtn, 1.1)}
                                onPressOut={() => animateScale(scaleModalBtn, 1)}
                                onPress={confirmarCodigo} disabled={loading}>
                                {loading ? (
                                    <ActivityIndicator color="blue" />
                                ) : (
                                    <Text style={styles.buttonText}>Confirmar</Text>
                                )}
                            </TouchableOpacity>
                        </Animated.View>

                        <TouchableOpacity onPress={() => setMostrarModal(false)}>
                            <Text style={{ marginTop: 10, color: "red" }}>Cancelar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#0a0914",
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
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
    logo: {
        width: 100,
        height: 100,
        marginBottom: 15,
        position: 'absolute',
        top: 60,
        alignSelf: 'center',
    },
    title: {
        fontSize: 18,
        marginBottom: 15,
        marginTop: 170,
        fontFamily: "Montserrat_400Regular",
        color: '#ffffff',
        textAlign: 'center',
        paddingHorizontal: 20,
    },
    input: {
        width: 250,
        height: 40,
        borderWidth: 1,
        marginBottom: 10,
        paddingHorizontal: 10,
        backgroundColor: "#ffffff",
        fontFamily: "Montserrat_400Regular",
        borderRadius: 8,
    },
    inputDark: {
        backgroundColor: 'rgba(255, 255, 255, 0.04)',
        borderColor: 'rgba(255, 255, 255, 0.18)',
        color: '#ffffff',
    },
    button: {
        backgroundColor: "#f285f8",
        padding: 10,
        width: 250,
        alignItems: "center",
        borderRadius: 8,
    },
    buttonText: {
        color: "white",
        fontFamily: "Montserrat_400Regular",
    },
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalBox: {
        width: 300,
        backgroundColor: "white",
        padding: 20,
        borderRadius: 10,
        alignItems: "center",
    },
    modalTitle: {
        fontSize: 18,
        marginBottom: 15,
        fontFamily: "Montserrat_400Regular",
        textAlign: "center",
    },
});