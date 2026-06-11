import { useThemeCustom } from '@/components/context/themecontext';
import CustomAlert from '@/components/CustomAlert';
import { Montserrat_400Regular, useFonts } from "@expo-google-fonts/montserrat";
import Feather from '@expo/vector-icons/Feather';
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { ActivityIndicator, Animated, Easing, KeyboardAvoidingView, Modal, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { supabase } from "./lib/supabase";

export default function RecoverPassword({ navigation }: any) {
    const {theme}=useThemeCustom();
    const [fontsLoaded] = useFonts({ Montserrat_400Regular });
    const router = useRouter();
    
    const [user, setUser] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmNewPassword, setConfirmNewPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [mostrarModal, setMostrarModal] = useState(false);
    const [codigo, setCodigo] = useState("");

    const [alertVisible, setAlertVisible] = useState(false);
    const [alertTitle, setAlertTitle] = useState("");
    const [alertMessage, setAlertMessage] = useState("");
    const alertOnClose = useRef<(() => void) | null>(null);
    const showAlert = (title: string, message: string, onClose?: () => void) => {
        setAlertTitle(title);
        setAlertMessage(message);
        setAlertVisible(true);
        if (onClose) alertOnClose.current = onClose;
    };

    const logoTranslateY = useRef(new Animated.Value(-50)).current; 
    const logoOpacity = useRef(new Animated.Value(0)).current;
    const logoBeatScale = useRef(new Animated.Value(1)).current;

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

    const handleModify = async () => {
        if (!user || !newPassword || !confirmNewPassword) {
            showAlert("Campos vacíos", "Por favor completa todos los campos");
            return;
        }
        if (newPassword !== confirmNewPassword) {
            showAlert("Error", "Las contraseñas no coinciden");
            return;
        }
        if (newPassword.length < 6) {
            showAlert("Contraseña débil", "La contraseña debe tener al menos 6 caracteres");
            return;
        }

        setLoading(true);
        const { error } = await supabase.auth.resetPasswordForEmail(user);
        setLoading(false);

        if (error) {
            showAlert("Error", "Espera un momento antes de solicitar otro código");
        } else {
            showAlert("Código enviado", "Revisa tu correo para obtener el código de verificación");
            setMostrarModal(true);
        }
    };

    const confirmarCodigo = async () => {
        if (!codigo) {
            showAlert("Código requerido", "Ingresa el código que se envió a tu correo");
            return;
        }

        setLoading(true);

        const { error: otpError } = await supabase.auth.verifyOtp({
            email: user,
            token: codigo,
            type: "recovery",
        });

        if (otpError) {
            setLoading(false);
            showAlert("Error", "Código incorrecto o expirado");
            return;
        }

        const { error: updateError } = await supabase.auth.updateUser({
            password: newPassword,
        });

        setLoading(false);

        if (updateError) {
            showAlert("Error", updateError.message);
        } else {
            setMostrarModal(false);
            showAlert("¡Listo! 🎉", "Contraseña actualizada exitosamente", () => router.push("/login"));
        }
    };

    const float1 = noteAnim1.interpolate({ inputRange: [0, 1], outputRange: [0, -40] });
    const float2 = noteAnim2.interpolate({ inputRange: [0, 1], outputRange: [0, 50] });
    const float3 = noteAnim3.interpolate({ inputRange: [0, 1], outputRange: [0, -60] });
    const float4 = noteAnim4.interpolate({ inputRange: [0, 1], outputRange: [0, 40] });
    const float5 = noteAnim5.interpolate({ inputRange: [0, 1], outputRange: [0, -55] });
    const float6 = noteAnim6.interpolate({ inputRange: [0, 1], outputRange: [0, 45] });

    const spinWave1 = waveAnim1.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
    const spinWave2 = waveAnim2.interpolate({ inputRange: [0, 1], outputRange: ['360deg', '0deg'] });

    if (!fontsLoaded) return null;

    return (
        <KeyboardAvoidingView 
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <View style={styles.container}>
                <CustomAlert
                    visible={alertVisible}
                    title={alertTitle}
                    message={alertMessage}
                    onClose={() => {
                        setAlertVisible(false);
                        if (alertOnClose.current) { alertOnClose.current(); alertOnClose.current = null; }
                    }}
                />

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

                <ScrollView 
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                >
                    <Animated.Image
                        source={require("@/assets/images/logo.png")}
                        style={[styles.logo, { opacity: logoOpacity, transform: [{ translateY: logoTranslateY }, { scale: logoBeatScale }] }]}
                    />

                    <Text style={styles.modalTitle}>Recuperar contraseña</Text>

                    <TextInput
                        style={[styles.input1, styles.inputDark]}
                        placeholder="Correo"
                        placeholderTextColor="rgba(255,255,255,0.4)"
                        value={user}
                        onChangeText={setUser}
                        autoCapitalize="none"
                        keyboardType="email-address"
                    />

                    <TextInput
                        style={[styles.input2, styles.inputDark]}
                        placeholder="Nueva contraseña"
                        placeholderTextColor="rgba(255,255,255,0.4)"
                        secureTextEntry
                        value={newPassword}
                        onChangeText={setNewPassword}
                    />

                    <TextInput
                        style={[styles.input3, styles.inputDark]}
                        placeholder="Confirmar nueva contraseña"
                        placeholderTextColor="rgba(255,255,255,0.4)"
                        secureTextEntry
                        value={confirmNewPassword}
                        onChangeText={setConfirmNewPassword}
                    />

                    <TouchableOpacity
                        style={styles.button1}
                        onPress={handleModify}
                        disabled={loading}
                        activeOpacity={0.8}
                    >
                        {loading ? (
                            <ActivityIndicator color="white" />
                        ) : (
                            <Text style={styles.textbut1}>Validar</Text>
                        )}
                    </TouchableOpacity>
                </ScrollView>

                <Modal visible={mostrarModal} transparent animationType="fade">
                    <KeyboardAvoidingView
                        style={styles.overlay}
                        behavior={Platform.OS === "ios" ? "padding" : "height"}
                    >
                        <View style={styles.modalBox}>
                            <Text style={[styles.modalTitle, { color: '#ffffff' }]}>
                                Ingresa el código de verificación
                            </Text>
                            <Text style={styles.modalSubtitle}>
                                Se envió un código a {user}
                            </Text>
                            <TextInput
                                placeholder="6 dígitos"
                                placeholderTextColor="#888888"
                                value={codigo}
                                onChangeText={setCodigo}
                                style={styles.inputModal}
                                keyboardType="number-pad"
                                maxLength={6}
                                autoFocus={true}
                            />
                            <TouchableOpacity
                                style={styles.buttonModal}
                                onPress={confirmarCodigo}
                                disabled={loading}
                            >
                                {loading ? (
                                    <ActivityIndicator color="white" />
                                ) : (
                                    <Text style={styles.textbutModal}>Confirmar</Text>
                                )}
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => setMostrarModal(false)}>
                                <Text style={styles.cancelar}>Cancelar</Text>
                            </TouchableOpacity>
                        </View>
                    </KeyboardAvoidingView>
                </Modal>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "transparent",
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 40,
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
        backgroundColor: '#6C2FEB38', 
        bottom: 0,
    },
    waveFront: {
        position: 'absolute',
        width: 550,
        height: 530,
        borderRadius: 220, 
        backgroundColor: '#D5346F38', 
        bottom: -20,
    },
    inputDark: {
        backgroundColor: 'rgba(255, 255, 255, 0.04)', 
        borderColor: 'rgba(255, 255, 255, 0.18)',   
        color: '#ffffff',                                                                                                                     
    },
    logo: {
        width: 160,
        height: 160,
        marginBottom: 20,
    },
    input1: {
        width: 250,
        height: 40,
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 10,
        fontFamily: "Montserrat_400Regular",
        marginBottom: 15,
    },
    input2: {
        width: 250,
        height: 40,
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 10,
        fontFamily: "Montserrat_400Regular",
        marginBottom: 15,
    },
    input3: {
        width: 250,
        height: 40,
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 10,
        fontFamily: "Montserrat_400Regular",
        marginBottom: 20,
    },
    button1: {
        backgroundColor: "#D5346F",
        padding: 10,
        width: 250,
        borderRadius: 20,
        paddingHorizontal: 10,
        alignItems: "center",
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
    },
    textbut1: {
        color: "white",
        fontWeight: 'bold',
        fontFamily: 'Montserrat_400Regular'
    },
    inputModal: {
        width: 220,
        height: 45,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.18)',
        paddingHorizontal: 10,
        backgroundColor: "rgba(255,255,255,0.04)",
        color: "#ffffff",
        fontFamily: "Montserrat_400Regular",
        marginVertical: 10,
        textAlign: 'center',
        fontSize: 18,
        letterSpacing: 6,
        borderRadius: 8,
    },
    buttonModal: {
        backgroundColor: "#D5346F",
        padding: 10,
        width: 220,
        alignItems: "center",
        marginTop: 10,
        borderRadius: 20,
    },
    textbutModal: {
        fontFamily: 'Montserrat_400Regular',
        color: 'white',
        fontWeight: 'bold',
    },
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.7)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalBox: {
        width: 300,
        backgroundColor: "#0a0914",
        padding: 20,
        borderRadius: 15,
        alignItems: "center",
        elevation: 5,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    modalTitle: {
        fontSize: 18,
        marginBottom: 15,
        fontFamily: "Montserrat_400Regular",
        textAlign: "center",
        color: "#ffffff",
    },
    modalSubtitle: {
        fontSize: 13,
        marginBottom: 15,
        color: "rgba(255,255,255,0.5)",
        fontFamily: "Montserrat_400Regular",
        textAlign: "center",
    },
    cancelar: {
        marginTop: 15,
        color: "red",
        fontFamily: "Montserrat_400Regular",
        fontWeight: 'bold',
    },
});