import { createContext, useContext, useState, useEffect } from "react";
import { Audio } from "expo-av";
import { supabase } from "@/app/lib/supabase";

const PlayerContext = createContext<any>(null);

export function PlayerProvider({ children }: any) {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(1);
  const [currentSong, setCurrentSong] = useState<any>(null);
  const [songs, setSongs] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  async function fetchSongs() {
    const { data, error } = await supabase
      .from("canciones")
      .select("id_cancion, titulo, archivo_url");
    if (error) {
      console.log("Error cargando canciones:", error);
      return;
    }
    setSongs(data);
  }

  useEffect(() => {
    fetchSongs();
  }, []);

  async function loadAudio(url: string, songData?: any) {
    try {
      if (sound) {
        try {
          await sound.stopAsync();
          await sound.unloadAsync();
        } catch (e) {
          console.log("ERROR UNLOAD:", e);
        }
      }

      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: url },
        { shouldPlay: true }
      );

      setSound(newSound);

      if (songData) {
        setCurrentSong(songData);
        const { error: rpcError } = await supabase.rpc("incrementar_reproducciones", {
          cancion_id: songData.id_cancion,
        });
        if (rpcError) console.log("ERROR RPC:", rpcError);
        const { data: { session } } = await supabase.auth.getSession();
        console.log("SESSION:",session?.user?.id)
        if (session?.user) {
          const { error: histError } = await supabase
            .from("historial_reproduccion")
            .insert({
              id_usuario: session.user.id,
              id_cancion: songData.id_cancion,
              fecha_reprod: new Date().toISOString(),
            });
          console.log("ERROR HISTORIAL:", histError);
          console.log("CANCION ID:", songData.id_cancion);
        }
      }

      newSound.setOnPlaybackStatusUpdate((status: any) => {
        if (status.isLoaded) {
          setPosition(status.positionMillis);
          setDuration(status.durationMillis || 1);
          setIsPlaying(status.isPlaying);
        }
      });
    } catch (error) {
      console.log("ERROR AUDIO:", error);
    }
  }

  async function togglePlay() {
    try {
      if (!sound) return;
      const status = await sound.getStatusAsync();
      if (!status.isLoaded) return;
      if (isPlaying) {
        await sound.pauseAsync();
      } else {
        await sound.playAsync();
      }
    } catch (error) {
      console.log("ERROR PLAY:", error);
    }
  }

  async function nextSong() {
    if (songs.length === 0) return;
    const nextIndex = currentIndex + 1 >= songs.length ? 0 : currentIndex + 1;
    const next = songs[nextIndex];
    setCurrentIndex(nextIndex);
    setCurrentSong(next);
    await loadAudio(next.archivo_url, next);
  }

  async function previousSong() {
    if (songs.length === 0) return;
    const prevIndex = currentIndex - 1 < 0 ? songs.length - 1 : currentIndex - 1;
    const prev = songs[prevIndex];
    setCurrentIndex(prevIndex);
    setCurrentSong(prev);
    await loadAudio(prev.archivo_url, prev);
  }

  return (
    <PlayerContext.Provider
      value={{
        sound,
        isPlaying,
        position,
        duration,
        loadAudio,
        currentSong,
        setCurrentSong,
        togglePlay,
        songs,
        setSongs,
        currentIndex,
        setCurrentIndex,
        nextSong,
        previousSong,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  return useContext(PlayerContext);
}