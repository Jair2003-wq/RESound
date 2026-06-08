import { createContext, useContext, useState } from "react";

const FavoritesContext = createContext<any>(null);

export function FavoritesProvider({ children }: any) {
  const [favorites, setFavorites] = useState<string[]>([]);

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        setFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}