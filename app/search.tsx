import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    View
} from "react-native";

import Feather from '@expo/vector-icons/Feather';

import { useEffect, useMemo, useState } from "react";

import SongCard from "@/components/ui/songcard";

import { useRouter } from "expo-router";

import { supabase } from "./lib/supabase";

export default function SearchScreen() {

    const router = useRouter();

    const [search, setSearch] = useState("");

    const [songs, setSongs] = useState<any[]>([]);

    useEffect(() => {

        getSongs();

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

        console.log(data);

        setSongs(data || []);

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

    }, [search, songs]);

    return (

        <View style={styles.container}>

            <Text style={styles.title}>
                Buscar
            </Text>

            <View style={styles.searchContainer}>

                <Feather
                    name="search"
                    size={20}
                    color="gray"
                />

                <TextInput
                    placeholder="Busca canciones o artistas"
                    placeholderTextColor="gray"
                    value={search}
                    onChangeText={setSearch}
                    style={styles.input}
                />

            </View>

            <FlatList
                showsVerticalScrollIndicator={false}
                data={filteredSongs}
                keyExtractor={(item) => item.id_cancion}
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
                        liked={false}
                        onPress={() => router.push({
                            pathname:'../reproducer',
                            params:{
                                song:JSON.stringify(item)
                            }
                        })}
                    />

                )}
            />

        </View>

    )

}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        paddingTop: 70,
        paddingHorizontal: 20,
    },

    title: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 25,
    },

    searchContainer: {
        width: '100%',
        height: 55,
        backgroundColor: '#fff',
        borderRadius: 18,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
        marginBottom: 25,
        elevation: 3,
    },

    input: {
        flex: 1,
        marginLeft: 10,
        fontSize: 15,
    }

});