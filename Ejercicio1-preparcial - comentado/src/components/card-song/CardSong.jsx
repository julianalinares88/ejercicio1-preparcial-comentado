// CardSong: muestra portada, título, artista y un botón "Like" o "Eliminar".
const CardSong = ({ song, onLike, onDelete, isFavorite }) => {
  // ↑ Definimos un componente funcional que recibe 4 props:
  //   - song: objeto con los datos de la canción.
  //   - onLike: función para agregar a favoritos.
  //   - onDelete: función para eliminar de favoritos.
  //   - isFavorite: booleano que indica si la tarjeta se está mostrando en la sección de favoritos.

  return (
    // ↑ Todo componente debe retornar el JSX que va a renderizar.
    <div className="song">
      {/* Contenedor principal con clase CSS "song" para estilos. */}

      <img
        src={song.artworkUrl100}
        // ↑ Mostramos la portada de la canción.
        alt={song.collectionName}
        // ↑ Texto alternativo accesible con el nombre del álbum/colección.
      />

      <p>{song.collectionName}</p>
      {/* ↑ Título del álbum/colección. */}

      <p>{song.artistName}</p>
      {/* ↑ Nombre del artista. */}

      {isFavorite ? (
        // ↑ Si isFavorite es true, mostramos el botón para eliminar.
        <button onClick={() => onDelete(song.trackId)}>
          {/* ↑ Al hacer clic, llamamos a onDelete pasando el id de la canción. */}
          Eliminar
        </button>
      ) : (
        // ↑ Si NO está en favoritos, mostramos el botón "Like".
        <button onClick={() => onLike(song)}>
          {/* ↑ Al hacer clic, llamamos a onLike pasando el objeto canción. */}
          Like
        </button>
      )}
    </div>
  );
};

export default CardSong;
// ↑ Exportamos el componente para poder importarlo en otros archivos.
