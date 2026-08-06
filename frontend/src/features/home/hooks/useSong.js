import { useContext } from "react";
import { getSong } from "../service/song.api";
import { SongContext } from "../song.context";

export const useSong = () => {
  const context = useContext(SongContext);
  const { loading, setLoading, song, setSong } = context;
  async function handleGetSong({ mood }) {
    setLoading(true);
    try {
      const data = await getSong({ mood });

      if (data.song) {
        setSong(data.song);
      } else {
        console.warn(`No song found for mood: ${mood}`);
      }
    } finally {
      setLoading(false);
    }
  }
  return { loading, song, handleGetSong };
};
