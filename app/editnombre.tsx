import { supabase } from "@/app/lib/supabase";
import CustomAlert from "@/components/CustomAlert";
import { useThemeCustom } from '@/components/context/themecontext';
import { Montserrat_400Regular, useFonts } from "@expo-google-fonts/montserrat";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { ActivityIndicator, Animated, Easing, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function EditNombre() {
    const { theme } = useThemeCustom();
    const router = useRouter();
    const [fontsLoaded] = useFonts({ Montserrat_400Regular });
    const [nombreActual, setNombreActual] = useState("");
    const [nombreNuevo, setNombreNuevo] = useState("");
    const [userId, setUserId] = useState<string | null>(null);
    const [correo, setCorreo] = useState("");
    const [loading, setLoading] = useState(false);
    const [mostrarModal, setMostrarModal] = useState(false);
    const [codigo, setCodigo] = useState("");

    const scaleModalInput = useRef(new Animated.Value(1)).current;
    const scaleModalBtn = useRef(new Animated.Value(1)).current;

    const [alertVisible, setAlertVisible] = useState(false);
    const [alertTitle, setAlertTitle] = useState("");
    const [alertMessage, setAlertMessage] = useState("");
    const alertOnClose = useRef<(() => void) | null>(null);
    const showAlert = (title: string, message: string, onClose?: () => void) => {
        setAlertTitle(title); setAlertMessage(message); setAlertVisible(true);
        if (onClose) alertOnClose.current = onClose;
    };

    const animateScale = (animatedValue: Animated.Value, toValue: number) => {
        Animated.timing(animatedValue, { toValue, duration: 150, easing: Easing.out(Easing.quad), useNativeDriver: true }).start();
    };

    useEffect(() => {
        const cargar = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (session?.user) {
                setUserId(session.user.id);
                setCorreo(session.user.email || "");
                const { data } = await supabase
                    .from("usuarios")
                    .select("nombre")
                    .eq("id_usuario", session.user.id)
                    .single();
                if (data?.nombre) setNombreActual(data.nombre);
            }
        };
        cargar();
    }, []);

    const enviarCodigo = async () => {
        if (!nombreNuevo.trim()) { showAlert("Error", "El nombre no puede estar vacío"); return; }
        setLoading(true);
        const { error } = await supabase.auth.resetPasswordForEmail(correo);
        setLoading(false);
        if (error) {
            showAlert("Error", error.message);
        } else {
            showAlert("Código enviado", "Revisa tu correo para obtener el código de verificación");
            setMostrarModal(true);
        }
    };

    const confirmarCodigo = async () => {
        if (!codigo) { showAlert("Error", "Ingresa el código que se envió a tu correo"); return; }
        setLoading(true);
        const { error: otpError } = await supabase.auth.verifyOtp({
            email: correo,
            token: codigo,
            type: "recovery",
        });
        if (otpError) { setLoading(false); showAlert("Error", "Código incorrecto o expirado"); return; }
        const { error } = await supabase.from("usuarios").update({ nombre: nombreNuevo }).eq("id_usuario", userId!);
        setLoading(false);
        if (error) {
            showAlert("Error", error.message);
        } else {
            setMostrarModal(false);
            showAlert("¡Listo! 🎉", "Nombre actualizado correctamente", () => router.back());
        }
    };

    if (!fontsLoaded) return null;

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <CustomAlert
                visible={alertVisible}
                title={alertTitle}
                message={alertMessage}
                onClose={() => {
                    setAlertVisible(false);
                    if (alertOnClose.current) { alertOnClose.current(); alertOnClose.current = null; }
                }}
            />
            <View style={StyleSheet.absoluteFillObject}><View style={[styles.bg, { backgroundColor: theme.background }]} /></View>

            <Text style={[styles.titulo, { color: theme.text }]}>Editar nombre</Text>

            <Text style={[styles.label, { color: theme.text }]}>Nombre actual</Text>
            <View style={[styles.inputDisabled, { borderColor: theme.border }]}>
                <Text style={[styles.inputDisabledText, { color: theme.text }]}>{nombreActual}</Text>
            </View>

            <Text style={[styles.label, { color: theme.text }]}>Nuevo nombre</Text>
            <TextInput
                value={nombreNuevo}
                onChangeText={setNombreNuevo}
                placeholder="Escribe el nuevo nombre"
                placeholderTextColor="rgba(255,255,255,0.4)"
                style={[styles.input, { color: theme.text, borderColor: theme.border }]}
            />

            <TouchableOpacity style={styles.button} onPress={enviarCodigo} disabled={loading}>
                {loading ? <ActivityIndicator color="white" /> : <Text style={styles.buttonText}>Guardar</Text>}
            </TouchableOpacity>

            <TouchableOpacity style={[styles.buttonBack, { borderColor: theme.border }]} onPress={() => router.back()}>
                <Text style={[styles.buttonBackText, { color: theme.text }]}>Cancelar</Text>
            </TouchableOpacity>

            <Modal visible={mostrarModal} transparent animationType="fade">
                <View style={styles.overlay}>
                    <View style={[styles.modalBox, { backgroundColor: theme.background }]}>
                        <Text style={[styles.modalTitle, { color: theme.text }]}>Ingresa el código de verificación</Text>
                        <Text style={styles.modalSubtitle}>Se envió un código a {correo}</Text>
                        <Animated.View style={{ transform: [{ scale: scaleModalInput }] }}>
                            <TextInput
                                placeholder="6 dígitos"
                                placeholderTextColor="#888888"
                                value={codigo}
                                onChangeText={setCodigo}
                                onFocus={() => animateScale(scaleModalInput, 1.05)}
                                onBlur={() => animateScale(scaleModalInput, 1)}
                                style={styles.inputModal}
                                keyboardType="number-pad"
                                maxLength={6}
                            />
                        </Animated.View>
                        <Animated.View style={{ transform: [{ scale: scaleModalBtn }], marginTop: 10 }}>
                            <TouchableOpacity
                                style={styles.button}
                                activeOpacity={1}
                                onPressIn={() => animateScale(scaleModalBtn, 1.1)}
                                onPressOut={() => animateScale(scaleModalBtn, 1)}
                                onPress={confirmarCodigo}
                                disabled={loading}>
                                {loading ? <ActivityIndicator color="white" /> : <Text style={styles.buttonText}>Confirmar</Text>}
                            </TouchableOpacity>
                        </Animated.View>
                        <TouchableOpacity onPress={() => setMostrarModal(false)}>
                            <Text style={styles.cancelar}>Cancelar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: "center", justifyContent: "center" },
    bg: { ...StyleSheet.absoluteFillObject },
    titulo: { fontSize: 24, fontFamily: "Montserrat_400Regular", marginBottom: 30 },
    label: { alignSelf: 'flex-start', marginLeft: '12%', fontSize: 13, fontFamily: "Montserrat_400Regular", marginBottom: 5, opacity: 0.7 },
    inputDisabled: { width: 250, height: 45, borderWidth: 1, borderRadius: 10, paddingHorizontal: 15, justifyContent: 'center', marginBottom: 15, backgroundColor: 'rgba(255,255,255,0.02)' },
    inputDisabledText: { fontFamily: "Montserrat_400Regular", fontSize: 16, opacity: 0.6 },
    input: { width: 250, height: 45, borderWidth: 1, borderRadius: 10, paddingHorizontal: 15, fontFamily: "Montserrat_400Regular", fontSize: 16, marginBottom: 20, backgroundColor: 'rgba(255,255,255,0.04)' },
    button: { backgroundColor: "#e32fec", padding: 12, width: 250, borderRadius: 20, alignItems: "center", elevation: 3, marginBottom: 10 },
    buttonText: { color: "white", fontWeight: 'bold', fontFamily: "Montserrat_400Regular" },
    buttonBack: { padding: 12, width: 250, borderRadius: 20, alignItems: "center", borderWidth: 1, marginTop: 5 },
    buttonBackText: { fontFamily: "Montserrat_400Regular", fontSize: 15 },
    overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.7)", justifyContent: "center", alignItems: "center" },
    modalBox: { width: 300, padding: 20, borderRadius: 15, alignItems: "center", elevation: 5, borderWidth: 1, borderColor: '#e32fec' },
    modalTitle: { fontSize: 18, marginBottom: 10, fontFamily: "Montserrat_400Regular", textAlign: "center" },
    modalSubtitle: { fontSize: 13, marginBottom: 10, color: "rgba(255,255,255,0.5)", fontFamily: "Montserrat_400Regular", textAlign: "center" },
    inputModal: { width: 220, height: 45, borderWidth: 1, borderColor: 'rgba(255,255,255,0.18)', paddingHorizontal: 10, backgroundColor: "rgba(255,255,255,0.04)", color: "#ffffff", fontFamily: "Montserrat_400Regular", marginVertical: 10, textAlign: 'center', fontSize: 18, letterSpacing: 6, borderRadius: 8 },
    cancelar: { marginTop: 15, color: "#e32fec", fontFamily: "Montserrat_400Regular", fontWeight: 'bold' },
});