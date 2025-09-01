import React from 'react'                              // (Opcional en Vite+React nuevo, pero no hace daño).
import { SongCard } from './SongCard'                  // Importamos la tarjeta para reutilizarla.

 /**
  * SongList
  * Lista de tarjetas de canciones.
  * Props:
  * - songs: array de canciones (como viene del API de iTunes)
  * - onLike: función (song) cuando se hace clic en "Like" (opcional)
  * - onDelete: función (song) cuando se hace clic en "Delete" (opcional)
  * - isLikedList: true = lista de favoritas (muestra Delete), false = resultados (muestra Like)
  *
  * Ejemplo:
  *   <SongList songs={songs} onLike={handleOnClickLike} isLikedList={false} />
  *   <SongList songs={like}  onDelete={handleOnClickDelete} isLikedList={true} />
  */
export const SongList = ({ songs = [], onLike, onDelete, isLikedList = false }) => { // Recibe lista y handlers. songs tiene default [].
  return (
    <section className="song-list">                    
      {songs.map((song) => (                           // Recorremos el array de canciones y renderizamos una tarjeta por cada una.
        <SongCard
          key={song.trackId}                           // 'key' única por performance en listas.
          img={song.artworkUrl100}                     // Pasamos portada (100x100).
          title={song.trackName}                       // Pasamos título.
          artist={song.artistName}                     // Pasamos artista.
          // Si es lista de liked => botón Delete. Si es resultados => botón Like.
          likeSong={!isLikedList ? (() => onLike && onLike(song)) : undefined}  // Si NO es lista de favoritos, definimos la función Like.
          deleteSong={isLikedList ? (() => onDelete && onDelete(song)) : undefined} // Si SÍ es lista de favoritos, definimos Delete.
          isLiked={isLikedList}                        // Le decimos a la tarjeta si se muestra como "liked" o no.
        />
      ))}
    </section>
  )
}

export default SongList                                // Export default por si prefieres importarlo sin llaves.
