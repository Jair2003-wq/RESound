import { usePlayer } from "./playercontext";

function normalize(text: string) {

  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

}

export function useVoiceCommands() {

  const {
    nextSong,
    previousSong,
    togglePlay,
    loadAudio,
    songs,
    setCurrentSong
  } = usePlayer();

  function handleVoiceCommand(text: string) {

    const command = normalize(text);

    console.log("COMANDO:", command);

    // =========================
    // SIGUIENTE
    // =========================

    if (command.includes("siguiente")) {

      nextSong();

    }

    // =========================
    // ANTERIOR
    // =========================

    else if (command.includes("anterior")) {

      previousSong();

    }

    // =========================
    // PAUSA
    // =========================

    else if (command.includes("pausa")) {

      togglePlay();

    }

    // =========================
    // REPRODUCIR
    // =========================

    else if (
      command.includes("pon") ||
      command.includes("reproduce") ||
      command.includes("escuchar")
    ) {

      // LIMPIAR TEXTO
      const songName = command
        .replace("pon", "")
        .replace("reproduce", "")
        .replace("escuchar", "")
        .replace("la cancion", "")
        .trim();

      console.log("BUSCANDO:", songName);

      // BUSQUEDA INTELIGENTE
      const found = songs.find((s: any) => {

        if (!s?.titulo) return false;

        const title = normalize(s.titulo);

        // Coincidencia exacta
        if (title.includes(songName)) {

          return true;

        }

        // Coincidencia aproximada
        let matches = 0;

        for (let i = 0; i < songName.length; i++) {

          if (title.includes(songName[i])) {

            matches++;

          }

        }

        // 70% coincidencia
        return matches >= Math.floor(songName.length * 0.7);

      });

      // =========================
      // SI ENCUENTRA
      // =========================

      if (found) {

        console.log("REPRODUCIENDO:", found.titulo);

        setCurrentSong(found);

        loadAudio(found.archivo_url, found);

      }

      // =========================
      // SI NO ENCUENTRA
      // =========================

      else {

        console.log("Canción no encontrada:", songName);

      }

    }

    // =========================
    // NO RECONOCIDO
    // =========================

    else {

      console.log("Comando no reconocido:", command);

    }

  }

  return { handleVoiceCommand };

}
