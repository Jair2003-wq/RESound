import { useThemeCustom } from '@/components/context/themecontext';
import Feather from '@expo/vector-icons/Feather';
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    View
} from "react-native";

import { useEffect, useMemo, useState } from "react";

import SongCard from "@/components/ui/songcard";

import { useRouter } from "expo-router";

import { supabase } from "./lib/supabase";
import { useFavorites } from "@/components/context/favoritescontext";

export default function SearchScreen() {
    const {theme}=useThemeCustom();

    const {favorites,setFavorites}=useFavorites();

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

    useEffect(()=>{
        loadFavorites();
    },[]);
    async function loadFavorites() {
        const {data:authData}=await supabase.auth.getUser();
        if(!authData.user)return;
        const{data,error}= await supabase
           .from("favoritos")
           .select("id_cancion")
           .eq("id_usuario",authData.user.id);
        if(error){
            console.log(error);
            return;
        }
        setFavorites(data.map(f =>f.id_cancion));

        
    }
    async function toggleFavorite(song:any) {

    const { data: authData } = await supabase.auth.getUser();

    if (!authData.user) return;

    const isFavorite = favorites.includes(song.id_cancion);

    if (isFavorite) {

        await supabase
            .from("favoritos")
            .delete()
            .eq("id_usuario", authData.user.id)
            .eq("id_cancion", song.id_cancion);

        setFavorites((prev:string[])=>
            prev.filter(
                (id:string) => id !== song.id_cancion
            )
        );
        

        } else {
            console.log("Guardando favorito...");
        const {data,error}=await supabase
            .from("favoritos")
            .insert({
                id_usuario: authData.user.id,
                id_cancion: song.id_cancion
            });
            console.log("DATA",data);
            console.log("EROOR",error);

        setFavorites((prev:string[]) =>[
            ...prev,
            song.id_cancion
        ]);
        console.log("Favorito:", song.titulo);
         console.log("ID canción:", song.id_cancion);
        }
    }

    return (

        <View style={[styles.container,{backgroundColor:theme.background}]}>

            <Text style={[styles.title,{color:theme.text}]}>
                Buscar
            </Text>

            <View style={[styles.searchContainer,{backgroundColor:theme.card}]}>

                <Feather
                    name="search"
                    size={20}
                    color={theme.text}
                />

                <TextInput
                    placeholder="Busca canciones o artistas"
                    placeholderTextColor={theme.text}
                    value={search}
                    onChangeText={setSearch}
                    style={[styles.input,{backgroundColor:theme.card}]}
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
                        liked={favorites.includes(item.id_cancion)}
                        onLike={()=>toggleFavorite(item)}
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
        backgroundColor: '#cc9797',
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