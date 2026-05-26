import { Montserrat_400Regular, useFonts } from "@expo-google-fonts/montserrat";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { supabase } from "./lib/supabase";

export default function EditProfile() {
    const router = useRouter();
    const [fontsLoaded] = useFonts({ Montserrat_400Regular });
    const [loading, setLoading] = useState(false);
    const [fotoPerfil, setFotoPerfil] = useState<string | null>(null);
    const [userId, setUserId] = useState<string | null>(null);
    const [nombre, setNombre] = useState("");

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
                    // Agregar timestamp para evitar caché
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
            Alert.alert("Permiso denegado", "Necesitamos acceso a tu galería para cambiar la foto");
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

            // Nombre único con timestamp para forzar nueva imagen
            const fileName = `${userId}/avatar_${Date.now()}.jpg`;

            const { error: uploadError } = await supabase.storage
                .from("avatars")
                .upload(fileName, arrayBuffer, {
                    contentType: "image/jpeg",
                    upsert: true,
                });

            if (uploadError) {
                Alert.alert("Error", uploadError.message);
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
                Alert.alert("Error", updateError.message);
            } else {
                // Forzar recarga con timestamp
                setFotoPerfil(`${publicUrl}?t=${Date.now()}`);
                Alert.alert("¡Listo!", "Foto de perfil actualizada");
            }
        } catch (error) {
            Alert.alert("Error", "No se pudo subir la foto");
        }

        setLoading(false);
    };

    if (!fontsLoaded) return null;

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Editar perfil</Text>

            <TouchableOpacity onPress={seleccionarFoto} disabled={loading}>
                <View style={styles.avatarContainer}>
                    {fotoPerfil ? (
                        <Image
                            source={{ uri: fotoPerfil }}
                            style={styles.avatar}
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
                        <View style={styles.editBadge}>
                            <Text style={styles.editBadgeText}>✎</Text>
                        </View>
                    )}
                </View>
            </TouchableOpacity>

            <Text style={styles.hint}>Toca la foto para cambiarla</Text>
            <Text style={styles.nombre}>{nombre}</Text>

            <TouchableOpacity style={styles.button} onPress={() => router.back()}>
                <Text style={styles.buttonText}>Regresar</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center",
    },
    titulo: {
        fontSize: 24,
        fontFamily: "Montserrat_400Regular",
        fontWeight: "bold",
        marginBottom: 30,
        color: "#333",
    },
    avatarContainer: {
        position: "relative",
        marginBottom: 10,
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 3,
        borderColor: "#f285f8",
    },
    avatarPlaceholder: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: "#EEE",
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 3,
        borderColor: "#f285f8",
    },
    avatarPlaceholderText: {
        fontSize: 48,
        fontWeight: "bold",
        color: "#aaa",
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
        backgroundColor: "#f285f8",
        width: 34,
        height: 34,
        borderRadius: 17,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 2,
        borderColor: "white",
    },
    editBadgeText: {
        color: "white",
        fontSize: 16,
    },
    hint: {
        color: "gray",
        fontFamily: "Montserrat_400Regular",
        fontSize: 13,
        marginBottom: 10,
    },
    nombre: {
        fontSize: 20,
        fontFamily: "Montserrat_400Regular",
        fontWeight: "bold",
        marginBottom: 40,
        color: "#333",
    },
    button: {
        backgroundColor: "#f285f8",
        padding: 12,
        width: 200,
        alignItems: "center",
        borderRadius: 8,
    },
    buttonText: {
        color: "white",
        fontFamily: "Montserrat_400Regular",
        fontSize: 16,
    },
});