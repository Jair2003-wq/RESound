import { supabase } from "@/app/lib/supabase";
import { useThemeCustom } from '@/components/context/themecontext';
import CustomAlert from "@/components/CustomAlert";
import { Montserrat_400Regular, useFonts } from "@expo-google-fonts/montserrat";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function EditProfile() {
    const {theme}=useThemeCustom();
    const router = useRouter();
    const [fontsLoaded] = useFonts({ Montserrat_400Regular });
    const [loading, setLoading] = useState(false);
    const [fotoPerfil, setFotoPerfil] = useState<string | null>(null);
    const [userId, setUserId] = useState<string | null>(null);
    const [nombre, setNombre] = useState("");

    const [alertVisible, setAlertVisible] = useState(false);
    const [alertTitle, setAlertTitle] = useState("");
    const [alertMessage, setAlertMessage] = useState("");
    const showAlert = (title: string, message: string) => { setAlertTitle(title); setAlertMessage(message); setAlertVisible(true); };

    useEffect(() => {
        const cargarPerfil = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (session?.user) {
                setUserId(session.user.id);
                const { data } = await supabase
                    .from("usuarios")
                    .select("nombre, foto_perfil")
                    .eq("id_usuario", session.user.id)
                    .single();
                if (data) {
                    setNombre(data.nombre || "");
                    if (data.foto_perfil) {
                        setFotoPerfil(`${data.foto_perfil}?t=${Date.now()}`);
                    }
                }
            }
        };
        cargarPerfil();
    }, []);

    const seleccionarFoto = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== "granted") {
            showAlert("Permiso denegado", "Necesitamos acceso a tu galería para cambiar la foto");
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.7,
        });

        if (!result.canceled && result.assets[0]) {
            await subirFoto(result.assets[0].uri);
        }
    };

    const subirFoto = async (uri: string) => {
        if (!userId) return;
        setLoading(true);

        try {
            const response = await fetch(uri);
            const blob = await response.blob();
            const arrayBuffer = await new Response(blob).arrayBuffer();

            const fileName = `${userId}/avatar_${Date.now()}.jpg`;

            const { error: uploadError } = await supabase.storage
                .from("avatars")
                .upload(fileName, arrayBuffer, {
                    contentType: "image/jpeg",
                    upsert: true,
                });

            if (uploadError) {
                showAlert("Error", uploadError.message);
                setLoading(false);
                return;
            }

            const { data: urlData } = supabase.storage
                .from("avatars")
                .getPublicUrl(fileName);

            const publicUrl = urlData.publicUrl;

            const { error: updateError } = await supabase
                .from("usuarios")
                .update({ foto_perfil: publicUrl })
                .eq("id_usuario", userId);

            if (updateError) {
                showAlert("Error", updateError.message);
            } else {
                setFotoPerfil(`${publicUrl}?t=${Date.now()}`);
                showAlert("¡Listo! 🎉", "Foto de perfil actualizada correctamente");
            }
        } catch (error) {
            showAlert("Error", "No se pudo subir la foto");
        }

        setLoading(false);
    };

    if (!fontsLoaded) return null;

    return (
        <View style={styles.container}>
            <CustomAlert visible={alertVisible} title={alertTitle} message={alertMessage} onClose={() => setAlertVisible(false)} />

            <View style={StyleSheet.absoluteFillObject}>
                <View style={[styles.darkBackground,{backgroundColor:theme.background}]} />
            </View>

            <Text style={[styles.titulo,{color:theme.text}]}>Editar perfil</Text>

            <TouchableOpacity onPress={seleccionarFoto} disabled={loading}>
                <View style={styles.avatarContainer}>
                    {fotoPerfil ? (
                        <Image
                            source={{ uri: fotoPerfil }}
                            style={[styles.avatar,{borderColor:theme.border}]}
                        />
                    ) : (
                        <View style={styles.avatarPlaceholder}>
                            <Text style={styles.avatarPlaceholderText}>
                                {nombre ? nombre[0].toUpperCase() : "U"}
                            </Text>
                        </View>
                    )}
                    {loading ? (
                        <View style={styles.loadingOverlay}>
                            <ActivityIndicator color="white" />
                        </View>
                    ) : (
                        <View style={[styles.editBadge,{backgroundColor:theme.border}]}>
                            <Text style={styles.editBadgeText}>✎</Text>
                        </View>
                    )}
                </View>
            </TouchableOpacity>

            <Text style={styles.hint}>Toca la foto para cambiarla</Text>
            <Text style={[styles.nombre,{color:theme.text}]}>{nombre}</Text>

            <TouchableOpacity style={[styles.button,{borderColor:theme.border},{backgroundColor:theme.card}]} onPress={() => router.back()}>
                <Text style={[styles.buttonText,{color:theme.text}]}>Regresar</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0a0914",
        alignItems: "center",
        justifyContent: "center",
    },
    darkBackground: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#0a0914', 
    },
    titulo: {
        fontSize: 24,
        fontFamily: "Montserrat_400Regular",
        marginBottom: 30,
        color: "#ffffff",
    },
    avatarContainer: {
        position: "relative",
        marginBottom: 10,
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 2,
    },
    avatarPlaceholder: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: "rgba(255, 255, 255, 0.05)",
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#D5346F",
    },
    avatarPlaceholderText: {
        fontSize: 48,
        fontFamily: "Montserrat_400Regular",
        color: "#ffffff",
    },
    loadingOverlay: {
        position: "absolute",
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "center",
        alignItems: "center",
    },
    editBadge: {
        position: "absolute",
        bottom: 0,
        right: 0,
        backgroundColor: "#D5346F",
        width: 34,
        height: 34,
        borderRadius: 17,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#0a0914",
    },
    editBadgeText: {
        color: "white",
        fontSize: 16,
    },
    hint: {
        color: "rgba(255, 255, 255, 0.5)",
        fontFamily: "Montserrat_400Regular",
        fontSize: 13,
        marginBottom: 10,
    },
    nombre: {
        fontSize: 24,
        fontFamily: "Montserrat_400Regular",
        marginBottom: 40,
        color: "#ffffff",
    },
    button: {
        width: 150,
        height: 50,
        borderWidth: 1,
        borderColor: '#D5346F', 
        borderRadius: 20,       
        backgroundColor: 'rgba(255, 255, 255, 0.04)',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    buttonText: {
        color: "white",
        fontFamily: "Montserrat_400Regular",
        fontSize: 16,
    },
});