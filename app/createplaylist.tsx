import { useState } from "react";
import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";

import { useThemeCustom } from "@/components/context/themecontext";
import { supabase } from "./lib/supabase";
import { useRouter } from "expo-router";

export default function CreatePlaylistScreen() {

    const { theme } = useThemeCustom();

    const router = useRouter();

    const [nombre, setNombre] = useState("");

    async function createPlaylist() {

        if (!nombre.trim()) {
            Alert.alert("Error", "Ingresa un nombre");
            return;
        }

        const { data: authData } = await supabase.auth.getUser();

        if (!authData.user) return;

        const { error } = await supabase
            .from("playlists")
            .insert({
                id_usuario: authData.user.id,
                nombre
            });

        if (error) {
            console.log(error);
            Alert.alert("Error", error.message);
            return;
        }

        Alert.alert("Éxito", "Playlist creada");

        router.back();
    }

    return (

        <View
            style={[
                styles.container,
                {
                    backgroundColor: theme.background
                }
            ]}
        >

            <Text
                style={[
                    styles.title,
                    {
                        color: theme.text
                    }
                ]}
            >
                Nueva Playlist
            </Text>

            <TextInput
                placeholder="Nombre de la playlist"
                placeholderTextColor="#888"
                value={nombre}
                onChangeText={setNombre}
                style={[
                    styles.input,
                    {
                        color: theme.text,
                        borderColor: theme.border,
                        backgroundColor: theme.card
                    }
                ]}
            />

            <TouchableOpacity
                style={[
                    styles.button,
                    {
                        backgroundColor: theme.card,
                        borderColor: theme.border
                    }
                ]}
                onPress={createPlaylist}
            >

                <Text
                    style={{
                        color: theme.text,
                        fontWeight: "bold"
                    }}
                >
                    Crear Playlist
                </Text>

            </TouchableOpacity>

        </View>

    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        paddingTop: 80,
        paddingHorizontal: 20
    },

    title: {
        fontSize: 30,
        fontWeight: "bold",
        marginBottom: 20
    },

    input: {
        height: 55,
        borderWidth: 2,
        borderRadius: 15,
        paddingHorizontal: 15
    },

    button: {
        marginTop: 20,
        height: 55,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 15,
        borderWidth: 2
    }

});