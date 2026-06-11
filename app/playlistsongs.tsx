import {  useCallback, useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { useFocusEffect } from "expo-router";

import { useLocalSearchParams, useRouter } from "expo-router";

import { supabase } from "./lib/supabase";

import SongCard from "@/components/ui/songcard";

import { useThemeCustom } from "@/components/context/themecontext";

export default function PlaylistSongsScreen() {

    const { theme } = useThemeCustom();

    const router = useRouter();

    const { id_playlist, nombre } = useLocalSearchParams();

    const [songs, setSongs] = useState<any[]>([]);

    useFocusEffect(

        useCallback(()=>{
            loadSongs();
            return () =>{

            };

    }, [])

    );

    async function loadSongs() {

        const { data, error } = await supabase
            .from("playlist_canciones")
            .select(`
                *,
                canciones(
                    *,
                    artistas(nombre)
                )
            `)
            .eq("id_playlist", id_playlist);

        if (error) {

            console.log(error);

            return;

        }

        setSongs(data || []);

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
                {nombre}
            </Text>

            <TouchableOpacity
                style={[
                    styles.addButton,
                    {
                        backgroundColor: theme.card,
                        borderColor: theme.border
                    }
                ]}
                onPress={() =>
                    router.push({
                        pathname: "/playlistdetail",
                        params: {
                            id_playlist,
                            nombre
                        }
                    })
                }
            >

                <Text
                    style={[
                        styles.addText,
                        {
                            color: theme.text
                        }
                    ]}
                >
                    ➕ Agregar Canciones
                </Text>

            </TouchableOpacity>

            <FlatList
                data={songs}
                keyExtractor={(item) => item.id_play_can}
                contentContainerStyle={{
                    paddingBottom: 120
                }}
                ListEmptyComponent={

                    <Text
                        style={{
                            color: theme.text,
                            textAlign: "center",
                            marginTop: 40
                        }}
                    >
                        Esta playlist está vacía
                    </Text>

                }
                renderItem={({ item }) => (

                    <SongCard
                        title={item.canciones?.titulo}
                        artist={item.canciones?.artistas?.nombre}
                        image={{
                            uri: item.canciones?.portada_url
                        }}
                        onPress={() =>
                            router.push({
                                pathname:"../reproducer",
                                params:{
                                    song:JSON.stringify(item.canciones)
                                }
                            })
                        }
                    />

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
        fontSize: 30,
        fontWeight: "bold",
        marginBottom: 20
    },

    addButton: {
        height: 55,
        borderRadius: 15,
        borderWidth: 2,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 20
    },

    addText: {
        fontSize: 16,
        fontWeight: "700"
    }

});