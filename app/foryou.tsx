import { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { supabase } from "@/app/lib/supabase";
import { useThemeCustom } from "@/components/context/themecontext";
import { useFavorites } from "@/components/context/favoritescontext";
import SongCard from "@/components/ui/songcard";
import Feather from "@expo/vector-icons/Feather";

export default function ForYou() {
    const router = useRouter();
    const { theme } = useThemeCustom();
    const { favorites, toggleFavorite } = useFavorites();
    const [canciones, setCanciones] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchForYou();
    }, []);

    async function fetchForYou() {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session?.user) return;

        const userId = session.user.id;

        // 1. Géneros de preferencias iniciales
        const { data: generosPrefs } = await supabase
            .from("usuario_generos")
            .select("id_genero")
            .eq("id_usuario", userId);

        // 2. Géneros más escuchados en historial
        const { data: historial } = await supabase
            .from("historial_reproduccion")
            .select("id_cancion, canciones(id_genero)")
            .eq("id_usuario", userId)
            .order("fecha_reprod", { ascending: false })
            .limit(50);

        // Combinar y contar géneros del historial
        const generoCount: Record<string, number> = {};
        historial?.forEach((h: any) => {
            const id = h.canciones?.id_genero;
            if (id) generoCount[id] = (generoCount[id] || 0) + 1;
        });

        // Ordenar por frecuencia y tomar top 3
        const generosHistorial = Object.entries(generoCount)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(([id]) => id);

        // Unir géneros de preferencias + historial sin duplicados
        const generosPrefsIds = generosPrefs?.map((g: any) => g.id_genero) || [];
        const todosGeneros = [...new Set([...generosPrefsIds, ...generosHistorial])];

        if (todosGeneros.length === 0) {
            setLoading(false);
            return;
        }

        // 3. Buscar canciones de esos géneros
        const { data: cancionesData } = await supabase
            .from("canciones")
            .select("*, artistas(nombre)")
            .in("id_genero", todosGeneros)
            .limit(20);

        // Canciones ya escuchadas para ponerlas al final
        const cancionesEscuchadas = new Set(
            historial?.map((h: any) => h.id_cancion) || []
        );

        // Ordenar: primero las no escuchadas
        const ordenadas = [...(cancionesData || [])].sort((a, b) => {
            const aEscuchada = cancionesEscuchadas.has(a.id_cancion) ? 1 : 0;
            const bEscuchada = cancionesEscuchadas.has(b.id_cancion) ? 1 : 0;
            return aEscuchada - bEscuchada;
        });

        setCanciones(ordenadas);
        setLoading(false);
    }

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.replace("/(tabs)/main_menu")}>
                    <Feather name="arrow-left" size={26} color={theme.text} />
                </TouchableOpacity>
                <Text style={[styles.title, { color: theme.text }]}>Para ti</Text>
                <View style={{ width: 26 }} />
            </View>

            {loading ? (
                <ActivityIndicator size="large" color={theme.text} style={{ marginTop: 40 }} />
            ) : canciones.length === 0 ? (
                <View style={styles.empty}>
                    <Feather name="music" size={50} color={theme.text} style={{ opacity: 0.3 }} />
                    <Text style={[styles.emptyText, { color: theme.text }]}>
                        Aún no tenemos recomendaciones para ti.{"\n"}¡Escucha más música!
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={canciones}
                    keyExtractor={(item) => item.id_cancion}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 120 }}
                    renderItem={({ item }) => (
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
    empty: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
    },
    emptyText: {
        fontSize: 16,
        textAlign: "center",
        opacity: 0.5,
    },
});