import CardSong from "../card-song/CardSong";
// ↑ Importamos el componente CardSong para reutilizarlo en la lista.

const CardList = ({ songs, onLike, onDelete, isFavorite }) => {
  // ↑ Componente que recibe:
  //   - songs: array de canciones a renderizar.
  //   - onLike: función para agregar a favoritos.
  //   - onDelete: función para eliminar de favoritos.
  //   - isFavorite: indica si esta lista es la de favoritos.

  return (
    <>
      {/* Fragmento vacío para agrupar múltiples CardSong sin añadir un div extra. */}
      {songs.map((song) => (
        // ↑ Recorremos el array de canciones para crear una tarjeta por cada una.
        <CardSong
          key={song.trackId}
          // ↑ key única para que React identifique cada elemento de la lista.
          song={song}
          // ↑ Pasamos la canción completa a la tarjeta.
          onLike={onLike}
          // ↑ Pasamos la función de "Like".
          onDelete={onDelete}
          // ↑ Pasamos la función de "Eliminar".
          isFavorite={isFavorite}
          // ↑ Indicamos si esta tarjeta se debe comportar como "favorito".
        />
      ))}
    </>
  );
};

export default CardList;
// ↑ Exportamos el componente para usarlo en App.
