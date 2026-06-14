import { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { supabase } from "@/app/lib/supabase";
import { useThemeCustom } from "@/components/context/themecontext";
import { useFavorites } from "@/components/context/favoritescontext";
import { usePlayer } from "@/components/context/playercontext";
import SongCard from "@/components/ui/songcard";
import Feather from "@expo/vector-icons/Feather";

export default function Top10() {
    const router = useRouter();
    const { theme } = useThemeCustom();
    const { favorites, toggleFavorite } = useFavorites();
    const { loadAudio } = usePlayer();
    const [topCanciones, setTopCanciones] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTop10();
    }, []);

    async function fetchTop10() {
        const { data, error } = await supabase
            .from("canciones")
            .select("id_cancion, titulo, portada_url, archivo_url, reproducciones, artistas(nombre)")
            .order("reproducciones", { ascending: false })
            .limit(10);

        if (error) {
            console.log("Error cargando top 10:", error);
        } else {
            setTopCanciones(data || []);
        }
        setLoading(false);
    }

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>

            {/* HEADER */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.replace("/(tabs)/main_menu")}>
                    <Feather name="arrow-left" size={26} color={theme.text} />
                </TouchableOpacity>
                <Text style={[styles.title, { color: theme.text }]}>Top 10 mas escuchados</Text>
                <View style={{ width: 26 }} />
            </View>

            {loading ? (
                <ActivityIndicator
                    size="large"
                    color={theme.text}
                    style={{ marginTop: 40 }}
                />
            ) : (
                <FlatList
                    data={topCanciones}
                    keyExtractor={(item) => item.id_cancion}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 120 }}
                    renderItem={({ item, index }) => (
                        <View style={styles.row}>
                            <Text style={[styles.rank, { color: theme.text }]}>
                                {index + 1}
                            </Text>
                            <View style={{ flex: 1 }}>
                                <SongCard
                                    title={item.titulo}
                                    artist={item.artistas?.nombre}
                                    image={{ uri: item.portada_url }}
                                    liked={favorites.includes(item.id_cancion)}
                                    onLike={() => toggleFavorite(item)}
                                    onPress={() => router.replace({
                                        pathname: "/reproducer",
                                        params: { song: JSON.stringify(item) }
                                    })}
                                />
                            </View>
                        </View>
                    )}
                />
            )}

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 60,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 24,
    },
    title: {
        fontSize: 22,
        fontWeight: "700",
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    rank: {
        fontSize: 20,
        fontWeight: "800",
        width: 28,
        textAlign: "center",
    },
});