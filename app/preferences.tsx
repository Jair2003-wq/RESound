import { Montserrat_400Regular, useFonts } from "@expo-google-fonts/montserrat";
import Feather from '@expo/vector-icons/Feather';
import { BlurView } from "expo-blur";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Animated, Easing, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { supabase } from "./lib/supabase";

export default function Preferences() {
    const [fontsLoaded] = useFonts({ Montserrat_400Regular });
    const router = useRouter();
    const [visible, setVisible] = useState(false);
    const [generos, setGeneros] = useState<any[]>([]);
    const [seleccionados, setSeleccionados] = useState<string[]>([]);
    const scaleNext = useRef(new Animated.Value(1)).current;
    const scaleOver = useRef(new Animated.Value(1)).current;

    const noteAnim1 = useRef(new Animated.Value(0)).current;
    const noteAnim2 = useRef(new Animated.Value(0)).current;
    const noteAnim3 = useRef(new Animated.Value(0)).current;
    const noteAnim4 = useRef(new Animated.Value(0)).current;
    const noteAnim5 = useRef(new Animated.Value(0)).current;
    const noteAnim6 = useRef(new Animated.Value(0)).current;
    const noteAnim7 = useRef(new Animated.Value(0)).current;
    const noteAnim8 = useRef(new Animated.Value(0)).current;
    const waveAnim1 = useRef(new Animated.Value(0)).current;
    const waveAnim2 = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        fetchGeneros();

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

        startFloating(noteAnim1, 3000);
        startFloating(noteAnim2, 4200);
        startFloating(noteAnim3, 3500);
        startFloating(noteAnim4, 4800);
        startFloating(noteAnim5, 3800);
        startFloating(noteAnim6, 5200);
        startFloating(noteAnim7, 4500);
        startFloating(noteAnim8, 3100);
        startWaves(waveAnim1, 14000);
        startWaves(waveAnim2, 10000);
    }, []);

    async function fetchGeneros() {
        const { data, error } = await supabase
            .from("generos")
            .select("id_genero, nombre");
        if (!error && data) setGeneros(data);
    }

    const toggleGenero = (id: string) => {
        setSeleccionados(prev =>
            prev.includes(id)
                ? prev.filter(g => g !== id)
                : [...prev, id]
        );
    };

    const animateScale = (animatedValue: Animated.Value, toValue: number) => {
        Animated.timing(animatedValue, {
            toValue,
            duration: 150,
            easing: Easing.out(Easing.quad),
            useNativeDriver: true,
        }).start();
    };

    const handleContinuar = async () => {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
            // Guardar géneros seleccionados
            if (seleccionados.length > 0) {
                const inserts = seleccionados.map(id_genero => ({
                    id_usuario: session.user.id,
                    id_genero,
                }));
                await supabase.from("usuario_generos").insert(inserts);
            }

            // Marcar que ya seleccionó géneros
            await supabase
                .from("usuarios")
                .update({ generos_seleccionados: true })
                .eq("id_usuario", session.user.id);
        }
        router.replace("/(tabs)/main_menu" as any);
    };

    const float1 = noteAnim1.interpolate({ inputRange: [0, 1], outputRange: [0, -40] });
    const float2 = noteAnim2.interpolate({ inputRange: [0, 1], outputRange: [0, 50] });
    const float3 = noteAnim3.interpolate({ inputRange: [0, 1], outputRange: [0, -60] });
    const float4 = noteAnim4.interpolate({ inputRange: [0, 1], outputRange: [0, 40] });
    const float5 = noteAnim5.interpolate({ inputRange: [0, 1], outputRange: [0, -55] });
    const float6 = noteAnim6.interpolate({ inputRange: [0, 1], outputRange: [0, 45] });
    const float7 = noteAnim7.interpolate({ inputRange: [0, 1], outputRange: [0, -45] });
    const float8 = noteAnim8.interpolate({ inputRange: [0, 1], outputRange: [0, 55] });
    const spinWave1 = waveAnim1.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
    const spinWave2 = waveAnim2.interpolate({ inputRange: [0, 1], outputRange: ['360deg', '0deg'] });

    if (!fontsLoaded) return null;

    return (
        <View style={styles.container}>
            <View style={StyleSheet.absoluteFillObject}>
                <View style={styles.darkBackground} />
                <Animated.View style={[styles.floatingNote, { top: 70, left: 35, transform: [{ translateY: float1 }] }]}>
                    <Feather name="music" size={26} color="rgba(227, 47, 236, 0.35)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { top: 110, right: 40, transform: [{ translateY: float3 }] }]}>
                    <Feather name="music" size={32} color="rgba(227, 47, 236, 0.4)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { top: 180, left: 70, transform: [{ translateY: float2 }] }]}>
                    <Feather name="music" size={20} color="rgba(108, 47, 235, 0.3)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { top: 220, right: 80, transform: [{ translateY: float4 }] }]}>
                    <Feather name="music" size={22} color="rgba(108, 47, 235, 0.3)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { top: 290, left: 30, transform: [{ translateY: float7 }] }]}>
                    <Feather name="music" size={22} color="rgba(227, 47, 236, 0.3)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { top: 380, right: 35, transform: [{ translateY: float8 }] }]}>
                    <Feather name="music" size={25} color="rgba(108, 47, 235, 0.28)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { bottom: 320, left: 40, transform: [{ translateY: float5 }] }]}>
                    <Feather name="music" size={24} color="rgba(227, 47, 236, 0.28)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { bottom: 200, right: 45, transform: [{ translateY: float6 }] }]}>
                    <Feather name="music" size={26} color="rgba(108, 47, 235, 0.32)" />
                </Animated.View>
                <View style={styles.waveContainer}>
                    <Animated.View style={[styles.waveBack, { transform: [{ rotate: spinWave1 }] }]} />
                    <Animated.View style={[styles.waveFront, { transform: [{ rotate: spinWave2 }] }]} />
                </View>
            </View>

            <Text style={styles.title}>¿Qué música te gusta?</Text>
            <Text style={styles.subtitle}>Toca los géneros que más disfrutes</Text>

            {/* CHIPS DE GÉNEROS */}
            <ScrollView
                contentContainerStyle={styles.chipsContainer}
                showsVerticalScrollIndicator={false}
            >
                {generos.map((genero) => {
                    const selected = seleccionados.includes(genero.id_genero);
                    return (
                        <TouchableOpacity
                            key={genero.id_genero}
                            style={[
                                styles.chip,
                                selected && styles.chipSelected
                            ]}
                            onPress={() => toggleGenero(genero.id_genero)}
                            activeOpacity={0.8}
                        >
                            {selected && (
                                <Feather name="check" size={14} color="white" style={{ marginRight: 6 }} />
                            )}
                            <Text style={[
                                styles.chipText,
                                selected && styles.chipTextSelected
                            ]}>
                                {genero.nombre}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>

            {/* BOTÓN CONTINUAR */}
            <Animated.View style={{ transform: [{ scale: scaleNext }] }}>
                <TouchableOpacity
                    style={[styles.button, styles.buttonNext]}
                    activeOpacity={1}
                    onPressIn={() => animateScale(scaleNext, 1.1)}
                    onPressOut={() => animateScale(scaleNext, 1)}
                    onPress={handleContinuar}
                >
                    <Text style={styles.buttonText}>
                        {seleccionados.length > 0
                            ? `Continuar (${seleccionados.length})`
                            : "Continuar"}
                    </Text>
                </TouchableOpacity>
            </Animated.View>

            <Modal transparent={true} animationType="fade" visible={visible}>
                <View style={styles.overlay}>
                    <BlurView intensity={100} style={StyleSheet.absoluteFillObject}>
                        <View style={styles.overlayBlur}>
                            <View style={styles.modalBox}>
                                <Text style={styles.modalText}>¡Que buen gusto tienes!</Text>
                            </View>
                            <Animated.View style={{ transform: [{ scale: scaleOver }] }}>
                                <TouchableOpacity
                                    style={[styles.button, styles.buttonOver]}
                                    activeOpacity={1}
                                    onPressIn={() => animateScale(scaleOver, 1.1)}
                                    onPressOut={() => animateScale(scaleOver, 1)}
                                    onPress={() => setVisible(false)}
                                >
                                    <Text style={styles.buttonText}>Continuar</Text>
                                </TouchableOpacity>
                            </Animated.View>
                        </View>
                    </BlurView>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#fff",
        flex: 1,
        alignItems: "center",
        paddingTop: 80,
        paddingBottom: 40,
    },
    darkBackground: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#0a0914',
    },
    floatingNote: { position: 'absolute' },
    waveContainer: {
        position: 'absolute',
        bottom: -330,
        width: '100%',
        height: 450,
        alignItems: 'center',
    },
    waveBack: {
        position: 'absolute',
        width: 610,
        height: 540,
        borderTopLeftRadius: 280,
        borderTopRightRadius: 160,
        borderBottomLeftRadius: 220,
        borderBottomRightRadius: 250,
        backgroundColor: 'rgba(108, 47, 235, 0.22)',
        bottom: 0,
    },
    waveFront: {
        position: 'absolute',
        width: 570,
        height: 510,
        borderTopLeftRadius: 150,
        borderTopRightRadius: 290,
        borderBottomLeftRadius: 260,
        borderBottomRightRadius: 180,
        backgroundColor: 'rgba(227, 47, 236, 0.25)',
        bottom: -15,
    },
    title: {
        fontSize: 26,
        marginBottom: 8,
        fontFamily: "Montserrat_400Regular",
        color: '#ffffff',
        textAlign: 'center',
        paddingHorizontal: 30,
    },
    subtitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.6)',
        fontFamily: "Montserrat_400Regular",
        marginBottom: 30,
    },
    chipsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        paddingHorizontal: 20,
        paddingBottom: 20,
        gap: 12,
    },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 25,
        borderWidth: 1.5,
        borderColor: 'rgba(227, 47, 236, 0.5)',
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    chipSelected: {
        backgroundColor: '#e32fec',
        borderColor: '#e32fec',
    },
    chipText: {
        color: 'rgba(255,255,255,0.7)',
        fontFamily: "Montserrat_400Regular",
        fontSize: 14,
    },
    chipTextSelected: {
        color: '#ffffff',
        fontWeight: 'bold',
    },
    button: {
        padding: 10,
        width: 250,
        alignItems: "center",
        marginTop: 10,
        marginBottom: 10,
        borderRadius: 20,
        elevation: 3,
    },
    buttonNext: {
        backgroundColor: "#e32fec",
        width: 200,
        height: 44,
        marginTop: 20,
        borderRadius: 20,
        justifyContent: 'center',
    },
    buttonOver: {
        backgroundColor: "#e32fec",
        width: 120,
        height: 40,
        borderRadius: 20,
    },
    buttonText: {
        color: "white",
        fontWeight: 'bold',
        fontFamily: "Montserrat_400Regular",
    },
    overlay: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    overlayBlur: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(255, 255, 255, 0.65)",
    },
    modalBox: {
        padding: 20,
        borderRadius: 20,
        alignItems: "center",
        width: 250,
        backgroundColor: "rgba(255, 255, 255, 0.75)",
        borderWidth: 1,
        borderColor: "rgba(5, 5, 5, 0.6)",
        marginBottom: 20,
    },
    modalText: { fontFamily: "Montserrat_400Regular" },
});9