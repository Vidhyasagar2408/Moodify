import { createContext } from "react";
import { useState } from "react";

export const SongContext = createContext();

export const SongContextProvider = ({ children }) => {
  const [song, setSong] = useState({
    url: "https://ik.imagekit.io/mibnczaiz/cohort-2/modify/songs/Naino_Ke_Saamne__DOWNLOAD_MING__xsYb6GHll.mp3",
    posterUrl:
      "https://ik.imagekit.io/mibnczaiz/cohort-2/modify/posters/Aakhir_Tumhein_Aana_Hai__From__From_Your_Humsafar____DOWNLOAD_MING__ucn4AxhH8.jpeg",
    title: "Lady Singham",
    mood: "happy",
  });

  const [loading, setLoading] = useState(false);

  return (
    <SongContext.Provider value={{ loading, setLoading, song, setSong }}>
      {children}
    </SongContext.Provider>
  );
};
