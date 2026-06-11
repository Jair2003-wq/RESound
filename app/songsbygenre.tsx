import { useEffect, useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    View
} from "react-native";

import { useLocalSearchParams, useRouter } from "expo-router";

import { supabase } from "./lib/supabase";

import SongCard from "@/components/ui/songcard";
import { useThemeCustom } from "@/components/context/themecontext";
import { useFavorites } from "@/components/context/favoritescontext";

export default function SongsByGenreScreen() {

    const { theme } = useThemeCustom();
    const { favorites, setFavorites,loadFavorites } = useFavorites();

    const router = useRouter();

    const { id_genero, nombre } = useLocalSearchParams();

    const [songs, setSongs] = useState<any[]>([]);

    useEffect(() => {
        getSongsByGenre();
        loadFavorites();
    }, []);

    async function getSongsByGenre() {

        const { data, error } = await supabase
            .from("canciones")
            .select(`
                *,
                artistas(nombre)
            `)
            .eq("id_genero", id_genero);

        if (error) {
            console.log(error);
            return;
        }

        setSongs(data || []);
    }

    async function toggleFavorite(song: any) {

        const { data: authData } = await supabase.auth.getUser();

        if (!authData.user) return;

        const isFavorite = favorites.includes(song.id_cancion);

        if (isFavorite) {

            await supabase
                .from("favoritos")
                .delete()
                .eq("id_usuario", authData.user.id)
                .eq("id_cancion", song.id_cancion);

            setFavorites((prev: string[]) =>
                prev.filter(
                    (id: string) => id !== song.id_cancion
                )
            );

        } else {

            await supabase
                .from("favoritos")
                .insert({
                    id_usuario: authData.user.id,
                    id_cancion: song.id_cancion
                });

            setFavorites((prev: string[]) => [
                ...prev,
                song.id_cancion
            ]);
        }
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

            <FlatList
                data={songs}
                keyExtractor={(item) => item.id_cancion}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    paddingBottom: 120
                }}
                renderItem={({ item }) => (

                    <SongCard
                        title={item.titulo}
                        artist={item.artistas?.nombre}
                        image={{
                            uri: item.portada_url
                        }}
                        liked={favorites.includes(item.id_cancion)}
                        onLike={() => toggleFavorite(item)}
                        onPress={() =>
                            router.push({
                                pathname: "../reproducer",
                                params: {
                                    song: JSON.stringify(item)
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
        fontSize: 32,
        fontWeight: "bold",
        marginBottom: 25
    }

});