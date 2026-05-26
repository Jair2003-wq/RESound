import { StyleSheet, Text, TextInput, TouchableOpacity, View, Image, Modal, Alert, ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { Montserrat_400Regular, useFonts } from "@expo-google-fonts/montserrat";
import { useRouter } from "expo-router";
import { useState } from "react";
import { supabase } from "./lib/supabase";

export default function RecoverPassword({navigation}: any) {
    const [fontsLoaded] = useFonts({Montserrat_400Regular});
    const router = useRouter();
    const [user, setUser] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmNewPassword, setConfirmNewPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [mostrarModal, setMostrarModal] = useState(false);
    const [codigo, setCodigo] = useState("");

    if (!fontsLoaded) return null;

    const handleModify = async () => {
        if (!user || !newPassword || !confirmNewPassword) {
            alert("Completa todos los campos");
            return;
        }
        if (newPassword !== confirmNewPassword) {
            alert("Las contraseñas no coinciden");
            return;
        }
        if (newPassword.length < 6) {
            alert("La contraseña debe tener al menos 6 caracteres");
            return;
        }

        setLoading(true);
        const { error } = await supabase.auth.resetPasswordForEmail(user);
        setLoading(false);

        if (error) {
            Alert.alert("Error", error.message);
        } else {
            Alert.alert("Código enviado", "Revisa tu correo para obtener el código de verificación");
            setMostrarModal(true);
        }
    };

    const confirmarCodigo = async () => {
        if (!codigo) {
            alert("Ingresa el código que se envió a tu correo");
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
            Alert.alert("Error", "Código incorrecto o expirado");
            return;
        }

        const { error: updateError } = await supabase.auth.updateUser({
            password: newPassword,
        });

        setLoading(false);

        if (updateError) {
            Alert.alert("Error", updateError.message);
        } else {
            Alert.alert("¡Listo!", "Contraseña actualizada exitosamente", [
                { text: "OK", onPress: () => router.push("../login") }
            ]);
            setMostrarModal(false);
        }
    };

    return (
        <KeyboardAvoidingView 
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <ScrollView 
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled"
            >
                <Image
                    source={require("@/assets/images/logo.png")}
                    style={styles.logo}
                />
                <Text style={styles.titulo}>Recuperar contraseña</Text>
                <TextInput
                    style={styles.input1}
                    placeholder="Correo"
                    value={user}
                    onChangeText={setUser}
                    autoCapitalize="none"
                    keyboardType="email-address"
                />
                <TextInput
                    style={styles.input2}
                    placeholder="Nueva contraseña"
                    secureTextEntry
                    value={newPassword}
                    onChangeText={setNewPassword}
                />
                <TextInput
                    style={styles.input3}
                    placeholder="Confirmar nueva contraseña"
                    secureTextEntry
                    value={confirmNewPassword}
                    onChangeText={setConfirmNewPassword}
                />
                <TouchableOpacity
                    style={styles.button1}
                    onPress={handleModify}
                    disabled={loading}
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
                        <Text style={styles.modalTitle}>
                            Ingresa el código de verificación
                        </Text>
                        <Text style={styles.modalSubtitle}>
                            Se envió un código a {user}
                        </Text>
                        <TextInput
                            placeholder="6 digitos"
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
                                <Text style={styles.textbut1}>Confirmar</Text>
                            )}
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => setMostrarModal(false)}>
                            <Text style={styles.cancelar}>Cancelar</Text>
                        </TouchableOpacity>
                    </View>
                </KeyboardAvoidingView>
            </Modal>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#fff",
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 40,
    },
    logo: {
        width: 120,
        height: 120,
        marginBottom: 20,
    },
    titulo: {
        fontSize: 20,
        fontFamily: "Montserrat_400Regular",
        marginBottom: 20,
        color: "#333",
    },
    input1: {
        width: 250,
        height: 40,
        borderWidth: 1,
        paddingHorizontal: 10,
        backgroundColor: "#ffffff",
        fontFamily: "Montserrat_400Regular",
        marginVertical: 10,
    },
    input2: {
        width: 250,
        height: 40,
        borderWidth: 1,
        paddingHorizontal: 10,
        backgroundColor: "#ffffff",
        fontFamily: "Montserrat_400Regular",
        marginVertical: 10,
    },
    input3: {
        width: 250,
        height: 40,
        borderWidth: 1,
        paddingHorizontal: 10,
        backgroundColor: "#ffffff",
        fontFamily: "Montserrat_400Regular",
        marginVertical: 10,
    },
 inputModal: {
    width: 220,
    height: 45,
    borderWidth: 1,
    paddingHorizontal: 10,
    backgroundColor: "#ffffff",
    fontFamily: "Montserrat_400Regular",
    marginVertical: 10,
    textAlign: 'center',
    fontSize: 18,
    letterSpacing: 6,
    borderRadius: 8,
},
    button1: {
        backgroundColor: "#f285f8",
        padding: 10,
        width: 250,
        marginTop: 20,
        paddingHorizontal: 10,
        alignItems: "center",
        borderRadius: 5,
    },
    buttonModal: {
        backgroundColor: "#f285f8",
        padding: 10,
        width: 220,
        alignItems: "center",
        marginTop: 10,
        borderRadius: 5,
    },
    textbut1: {
        fontFamily: 'Montserrat_400Regular',
        color: 'white',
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
        marginBottom: 8,
        fontFamily: "Montserrat_400Regular",
        textAlign: "center",
    },
    modalSubtitle: {
        fontSize: 13,
        marginBottom: 15,
        color: "#757575",
        fontFamily: "Montserrat_400Regular",
        textAlign: "center",
    },
    cancelar: {
        marginTop: 10,
        color: "red",
        fontFamily: "Montserrat_400Regular",
    },
});