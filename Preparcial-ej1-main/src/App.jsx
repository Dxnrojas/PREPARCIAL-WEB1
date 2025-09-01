import { use } from "react";                           // ⚠️ Esto no se usa. Puedes borrarlo.
import "./App.css";                                    // Importas estilos globales.
import { useState } from "react";                      // Hook para manejar estado.
import { useEffect } from "react";                     // Hook para efectos (llamadas, subscripciones, etc).
import { SongCard } from "./components/SongCard";      // (Ya no lo necesitas directo si usas SongList en todo).
import { SongList } from "./components/SongList";      // Importas tu lista de canciones.

function App() {
  const [search, setSearch] = useState("");            // Texto que escribe el usuario en el input.
  const [songs, setSongs] = useState([]);              // Lista de canciones de la API.
  const [like, setLike] = useState([]);                // Lista de canciones favoritas (liked).

  // Función asíncrona que hace la petición a la API de iTunes
  const getSongs = async () => {
    try {
      const res = await fetch(
        `https://itunes.apple.com/search?term=${search}&entity=song&limit=12`
      );                                               // Llamada a la API con el término de búsqueda.
      if (res.ok) {                                    // Si la respuesta es 200-299...
        // Si la respuesta es correcta, la convertimos a JSON
        const data = await res.json();                 // Parseamos JSON.
        setSongs(data.results);                        // Guardamos el array en 'songs'.
        console.log(songs);                            // ⚠️ OJO: aquí 'songs' aún no refleja el setState (es async).
                                                       // Si quieres ver lo nuevo, usa console.log(data.results)
      }
    } catch (error) {}                                 // Podrías manejar el error (mostrar mensaje).
  };

  // useEffect se ejecuta cada vez que cambian "search" o "like"
  useEffect(() => {
    getSongs();                                        // Llamas a la API cada vez que cambia 'search'.
  }, [search]);                                        // Se ejecuta al montar y cuando 'search' cambia.

  // aca actuizo el estado de search con lo que escribe el usario
  const handleOnChange = (e) => {
    setSearch(e.target.value);                         // Actualiza el término de búsqueda según el input.
  };

  // aca esta la funcion que maneja que se le pueda dar like a la song
  const handleOnClickLike = (song) => {
    // Verificamos que la canción no esté ya en la lista de favoritos
    if (!like.some((likedSong) => likedSong.trackId === song.trackId)) {
      //(likedSong) => likedSong.trackId === song.trackId) voy a mirar si alguna de la like song ya esta en likedSong por el id
      // Si no está, la agregamos al array de favoritos
      setLike([...like, song]);                        // Agregas la canción al final del array.
    }
  };

  const handleOnClickDelete = (song) => {
    setLike(like.filter((likedSong) => likedSong.trackId !== song.trackId));
                                                      // Filtras la que tenga distinto id (eliminando la actual).
  };

  return (
    <>
      <form>                                          
        <input
          type="text"
          name="search"
          value={search}
          placeholder="Search"
          onChange={handleOnChange}                    // Cada cambio en el input actualiza 'search'.
        />
        <button>Search</button>                       
      </form>

      <SongList                                        // Lista de resultados (no-favoritas).
        songs={songs}
        onLike={handleOnClickLike}
        isLikedList={false}
      />

      <h1>liked songs</h1>                            
      <SongList                                        // Lista de favoritas (muestra botón Delete).
        songs={like}
        onDelete={handleOnClickDelete}
        isLikedList={true}
      />
    </>
  );
}

export default App;                                    // Exportas el componente principal.
