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
import { useRouter } from "expo-router";

export default function GenerosScreen() {

    const { theme } = useThemeCustom();

    const router = useRouter();

    const [generos, setGeneros] = useState<any[]>([]);

    useEffect(() => {
        getGeneros();
    }, []);

    async function getGeneros() {

        const { data, error } = await supabase
            .from("generos")
            .select("*")
            .order("nombre");

        if (error) {

            console.log(error);

            return;

        }

        setGeneros(data || []);
    }

    return (

        <View
            style={[
                styles.container,
                { backgroundColor: theme.background }
            ]}
        >

            <Text
                style={[
                    styles.title,
                    { color: theme.text }
                ]}
            >
                Géneros
            </Text>

            <FlatList
                data={generos}
                keyExtractor={(item) => item.id_genero}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (

                    <TouchableOpacity
                        style={[
                            styles.card,
                            {
                                backgroundColor: theme.card,
                                borderColor: theme.border
                            }
                        ]}
                        onPress={() =>{
                            console.log(item);

                            router.push({
                                pathname: "/songsbygenre",
                                params: {
                                    id_genero: item.id_genero,
                                    nombre: item.nombre
                                }
                            });
                        }}
                    >

                        <Text
                            style={[
                                styles.genreText,
                                { color: theme.text }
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
        marginBottom: 25
    },

    card: {
        height: 70,
        borderRadius: 20,
        justifyContent: "center",
        paddingHorizontal: 20,
        marginBottom: 15,
        borderWidth: 2
    },

    genreText: {
        fontSize: 18,
        fontWeight: "700"
    }

});