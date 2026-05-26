import { createContext, useContext, useState } from "react";
import { Audio } from "expo-av";

const PlayerContext = createContext<any>(null);

export function PlayerProvider({ children }: any) {

    const [sound, setSound] = useState<Audio.Sound | null>(null);

    const [isPlaying, setIsPlaying] = useState(false);

    const [position, setPosition] = useState(0);

    const [duration, setDuration] = useState(1);

    const [currentSong, setCurrentSong] = useState<any>(null);
    
    const [songs, setSongs] = useState<any[]>([]);

    const [currentIndex, setCurrentIndex] = useState(0);

    async function loadAudio(url: string, songData?:any) {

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
                {
                    uri: url
                },
                {
                    shouldPlay: true
                }
            );

            setSound(newSound);
            if (songData){
                setCurrentSong(songData);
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

    const nextIndex =
        currentIndex + 1 >= songs.length
            ? 0
            : currentIndex + 1;

    const next = songs[nextIndex];

    setCurrentIndex(nextIndex);

    setCurrentSong(next);

    await loadAudio(next.archivo_url, next);

    }
    async function previousSong() {

    if (songs.length === 0) return;

    const prevIndex =
        currentIndex - 1 < 0
            ? songs.length - 1
            : currentIndex - 1;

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
                previousSong
            }}
        >
            {children}
        </PlayerContext.Provider>

    )

}

export function usePlayer() {

    return useContext(PlayerContext);

}