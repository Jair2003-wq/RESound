import { useEffect, useMemo, useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    View
} from "react-native";

import { useLocalSearchParams } from "expo-router";

import Feather from "@expo/vector-icons/Feather";

import SongCard from "@/components/ui/songcard";
import { useThemeCustom } from "@/components/context/themecontext";
import { supabase } from "./lib/supabase";

export default function PlaylistDetailScreen() {

    const { theme } = useThemeCustom();

    const { id_playlist, nombre } = useLocalSearchParams();

    const [songs, setSongs] = useState<any[]>([]);
    const [search, setSearch] = useState("");

    const [playlistSongs, setPlaylistSongs] = useState<string[]>([]);

    useEffect(() => {
        getSongs();
        getPlaylistSongs();
    }, []);

    async function getSongs() {

        const { data, error } = await supabase
            .from("canciones")
            .select(`
                *,
                artistas(nombre)
            `);

        if (error) {
            console.log(error);
            return;
        }

        setSongs(data || []);
    }

    async function getPlaylistSongs() {

        const { data, error } = await supabase
            .from("playlist_canciones")
            .select("id_cancion")
            .eq("id_playlist", id_playlist);

        if (error) {
            console.log(error);
            return;
        }

        setPlaylistSongs(
            data.map((x:any) => x.id_cancion)
        );
    }

    async function addSong(song:any) {

        if (playlistSongs.includes(song.id_cancion))
            return;

        const { error } = await supabase
            .from("playlist_canciones")
            .insert({
                id_playlist,
                id_cancion: song.id_cancion
            });

        if (error) {
            console.log(error);
            return;
        }

        setPlaylistSongs(prev => [
            ...prev,
            song.id_cancion
        ]);
    }

    const filteredSongs = useMemo(() => {

        return songs.filter((song) =>
            song.titulo
                ?.toLowerCase()
                .includes(search.toLowerCase()) ||

            song.artistas?.nombre
                ?.toLowerCase()
                .includes(search.toLowerCase())
        );

    }, [songs, search]);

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

            <View
                style={[
                    styles.searchContainer,
                    {
                        backgroundColor: theme.card
                    }
                ]}
            >

                <Feather
                    name="search"
                    size={20}
                    color={theme.text}
                />

                <TextInput
                    placeholder="Buscar canción"
                    placeholderTextColor={theme.text}
                    value={search}
                    onChangeText={setSearch}
                    style={[
                        styles.input,
                        {
                            color: theme.text
                        }
                    ]}
                />

            </View>

            <FlatList
                data={filteredSongs}
                keyExtractor={(item) => item.id_cancion}
                renderItem={({ item }) => (

                    <SongCard
                        title={item.titulo}
                        artist={item.artistas?.nombre}
                        image={{
                            uri: item.portada_url
                        }}
                        showAddButton
                        added={
                            playlistSongs.includes(
                                item.id_cancion
                            )
                        }
                        onAdd={() =>
                            addSong(item)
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

    searchContainer: {
        height: 55,
        borderRadius: 15,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 15,
        marginBottom: 20
    },

    input: {
        flex: 1,
        marginLeft: 10
    }

});