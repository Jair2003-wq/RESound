import { useThemeCustom } from '@/components/context/themecontext';
import { useFavorites } from '@/components/context/favoritescontext';
import { supabase } from './lib/supabase';
import SongCard from "@/components/ui/songcard";
import { useRouter } from "expo-router";

import {
    FlatList,
    StyleSheet,
    Text,
    View
} from "react-native";

import { useEffect, useState } from "react";

export default function LikesScreen() {

    const { theme } = useThemeCustom();
    const { favorites, setFavorites } = useFavorites();
    const router = useRouter();

    const [likedSongs, setLikedSongs] = useState<any[]>([]);

    useEffect(() => {
        getFavorites();
    }, []);

    async function getFavorites() {

        const { data: authData } = await supabase.auth.getUser();

        if (!authData.user) return;

        const { data, error } = await supabase
            .from("favoritos")
            .select(`
                id_cancion,
                canciones (
                    *,
                    artistas(nombre)
                )
            `)
            .eq("id_usuario", authData.user.id);

        if (error) {
            console.log(error);
            return;
        }

        const songs = data.map((item: any) => item.canciones);

        setLikedSongs(songs);
    }

    async function toggleFavorite(song: any) {

        const { data: authData } = await supabase.auth.getUser();

        if (!authData.user) return;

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

        setLikedSongs((prev) =>
            prev.filter(
                (s) => s.id_cancion !== song.id_cancion
            )
        );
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
                Tus favoritos
            </Text>

            <FlatList
                data={likedSongs}
                keyExtractor={(item) => item.id_cancion}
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
                        No tienes canciones favoritas
                    </Text>
                }
                renderItem={({ item }) => (

                    <SongCard
                        title={item.titulo}
                        artist={item.artistas?.nombre}
                        image={{
                            uri: item.portada_url
                        }}
                        liked={true}
                        onLike={() => toggleFavorite(item)}
                        onPress={() =>
                            router.replace({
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
        paddingHorizontal: 20,
    },

    title: {
        fontSize: 32,
        fontWeight: "bold",
        marginBottom: 25,
    }

});