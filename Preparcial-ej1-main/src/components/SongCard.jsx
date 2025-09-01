// hago la card como un componente. 
// le digo que va la SongCard espera recibir estos props img,title,artist,likeSong, que esos son los pongo en la etiquetas html, dentro {} porque js.
// en App.jsx la etiqueta va asi <SongCard key={song.trackId} img={song.artworkUrl100} title={song.trackName} artist={song.artistName} likeSong={() => handleOnClick(song)} />
// es title={song.trackName} porque es title es lo que espera el componente y song.trackName es lo que lo va a llenar.

export const SongCard = ({img,title,artist,likeSong,deleteSong, isLiked}) =>{  // Componente funcional que recibe props por destructuring.
    return (                                           // Devuelve JSX (lo que se renderiza en pantalla).
           <article>                                   
            <img src= {img}/>                         
            <h1>{title}</h1>                           
            <p>{artist}</p>                            
            {isLiked ? (                               // Si 'isLiked' es true (está en favoritos)...
              <button onClick={deleteSong}>Delete</button>)   // ...mostramos botón Delete que llama a deleteSong.
              : (                                      // Si NO está en favoritos...
              <button onClick={likeSong} >Like</button>)       // ...mostramos botón Like que llama a likeSong.
            }
          </article>
    )
}

// se hace una validacion con liked para ver si la card ya le dieron clik en like, si esta liked se agrega el boton de delet y si no like
// los handles de ambos botones estan dentro de app en su respective handle
