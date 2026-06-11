import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";

const FavoritesContext = createContext<any>(null);

export function FavoritesProvider({ children }: any) {

    const [favorites, setFavorites] = useState<string[]>([]);

    useEffect(() => {
        loadFavorites();
    }, []);

    async function loadFavorites() {

        const { data: authData } = await supabase.auth.getUser();

        if (!authData.user) return;

        const { data, error } = await supabase
            .from("favoritos")
            .select("id_cancion")
            .eq("id_usuario", authData.user.id);

        if (error) {
            console.log(error);
            return;
        }

        setFavorites(
            data.map((f: any) => f.id_cancion)
        );
    }

    return (
        <FavoritesContext.Provider
            value={{
                favorites,
                setFavorites,
                loadFavorites
            }}
        >
            {children}
        </FavoritesContext.Provider>
    );
}

export function useFavorites() {
    return useContext(FavoritesContext);
}