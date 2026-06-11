import { useEffect, useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import { useThemeCustom } from "@/components/context/themecontext";
import { supabase } from "./lib/supabase";
import { useRouter, useFocusEffect } from "expo-router";
import { useCallback } from "react";

export default function PlaylistsScreen() {

    const { theme } = useThemeCustom();

    const router = useRouter();

    const [playlists, setPlaylists] = useState<any[]>([]);

    useFocusEffect(
        useCallback(() => {
            getPlaylists();
        }, [])
    );

    async function getPlaylists() {

        const { data: authData } = await supabase.auth.getUser();

        if (!authData.user) return;

        const { data, error } = await supabase
            .from("playlists")
            .select("*")
            .eq("id_usuario", authData.user.id)
            .order("fecha_creacion", {
                ascending: false
            });

        if (error) {

            console.log(error);

            return;

        }

        setPlaylists(data || []);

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
                Mis Playlists
            </Text>

            <TouchableOpacity
                style={[
                    styles.newButton,
                    {
                        backgroundColor: theme.card,
                        borderColor: theme.border
                    }
                ]}
                onPress={() =>
                    router.push("/createplaylist")
                }
            >

                <Text
                    style={[
                        styles.newButtonText,
                        {
                            color: theme.text
                        }
                    ]}
                >
                    ➕ Nueva Playlist
                </Text>

            </TouchableOpacity>

            <FlatList
                data={playlists}
                keyExtractor={(item) => item.id_playlist}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    paddingBottom: 120
                }}
                ListEmptyComponent={
                    <Text
                        style={{
                            color: theme.text,
                            textAlign: "center",
                            marginTop: 50
                        }}
                    >
                        No tienes playlists creadas
                    </Text>
                }
                renderItem={({ item }) => (

                    <TouchableOpacity
                        style={[
                            styles.card,
                            {
                                backgroundColor: theme.card,
                                borderColor: theme.border
                            }
                        ]}
                        onPress={() =>
                            router.push({
                                pathname: "/playlistsongs",
                                params: {
                                    id_playlist: item.id_playlist,
                                    nombre: item.nombre
                                }
                            })
                        }
                    >

                        <Text
                            style={[
                                styles.name,
                                {
                                    color: theme.text
                                }
                            ]}
                        >
                           {item.nombre}
                        </Text>

                    </TouchableOpacity>

                )}
            />

        </View>

    );

}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        paddingTop: 70,
        paddingHorizontal: 20
    },

    title: {
        fontSize: 32,
        fontWeight: "bold",
        marginBottom: 20
    },

    newButton: {
        height: 55,
        borderRadius: 15,
        borderWidth: 2,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 20
    },

    newButtonText: {
        fontSize: 16,
        fontWeight: "700"
    },

    card: {
        height: 70,
        borderRadius: 20,
        borderWidth: 2,
        justifyContent: "center",
        paddingHorizontal: 20,
        marginBottom: 15
    },

    name: {
        fontSize: 18,
        fontWeight: "700"
    }

});