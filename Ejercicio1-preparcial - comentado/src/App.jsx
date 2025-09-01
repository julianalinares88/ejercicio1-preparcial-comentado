import "./App.css";
// ↑ Importamos estilos globales de la app.

import CardList from "./components/CardList";
// ↑ Importamos la lista de tarjetas para mostrar canciones.

import { useEffect, useState } from "react";
// ↑ Importamos hooks de React para manejar estado y efectos.

function App() {
  // ↑ Componente principal de la aplicación.

  const [search, setSearch] = useState("");
  // ↑ Estado para el texto de búsqueda que escribe el usuario.

  const [song, setSong] = useState([]);
  // ↑ Estado que guarda el listado de canciones obtenidas desde la API.

  const [error, setError] = useState("");
  // ↑ Estado para guardar un mensaje de error si algo falla.

  const [loading, setLoading] = useState(true);
  // ↑ Estado para indicar si estamos cargando datos.

  const [favorites, setFavorites] = useState([]);
  // ↑ Estado con el listado de canciones favoritas.

  const filteredSongs = song.filter((song) =>
    // ↑ Creamos una lista filtrada según lo que el usuario escribe.
    song.collectionName.toLowerCase().includes(search.toLowerCase())
    // ↑ Coincidencia por nombre del álbum/colección ignorando mayúsculas.
  );

  console.log(song);
  // ↑ Consola para ver las canciones que llegaron (útil para depurar).

  const sendForm = (e) => {
    // ↑ Manejador del submit del formulario de búsqueda.
    console.log([e.target[0].value]);
    // ↑ Muestra en consola el valor del primer input del formulario.
    e.preventDefault();
    // ↑ Evita que la página se recargue al enviar el formulario.
  };

  // Función para agregar a favoritos
  const handleLike = (song) => {
    // ↑ Recibe una canción y la intenta agregar a favoritos.
    if (!favorites.find((fav) => fav.trackId === song.trackId)) {
      // ↑ Solo la agrega si no existe ya en favoritos (comparando por id).
      const songsAdded = [...favorites, song];
      // ↑ Crea un nuevo arreglo con los favoritos actuales + la nueva canción.
      setFavorites(songsAdded);
      // ↑ Actualiza el estado de favoritos.
    }
  };

  const handleDelete = (id) => {
    // ↑ Elimina una canción de favoritos por su id.
    const songsFiltered = favorites.filter((song) => song.trackId !== id);
    // ↑ Crea un nuevo arreglo excluyendo la canción cuyo id coincide.
    setFavorites(songsFiltered);
    // ↑ Actualiza el estado con el nuevo listado sin esa canción.
  };

  useEffect(() => {
    // ↑ Efecto que se ejecuta una única vez cuando el componente se monta.
    fetch('https://itunes.apple.com/search?term=${query}&entity=song&limit=12')
    // ↑ Llamada a la API de iTunes PARA BUSCAR CANCIONES.
    //    OJO: aquí se usan comillas simples y la variable "query" NO existe.
    //    Así la interpolación no funciona. Ver nota al final para corregirlo.
      .then((res) => res.json())
      // ↑ Convertimos la respuesta en JSON.
      .then((datos) => setSong(datos.results))
      // ↑ Guardamos en el estado "song" el array de resultados.
      .catch((error) => setError(error))
      // ↑ Si algo sale mal, guardamos el error en el estado "error".
      .finally(() => setLoading(false));
      // ↑ Cuando termina (bien o mal), apagamos el indicador de carga.
  }, []);
  // ↑ El array vacío [] indica que el efecto solo corre una vez (montaje).

  if (error) return <p>Hay un error: {error}</p>;
  // ↑ Si existe un error, mostramos un mensaje y no renderizamos el resto.

  if (loading) return <p>Cargando.....</p>;
  // ↑ Si todavía está cargando, mostramos un loader simple y salimos.

  return (
    // ↑ Si no hay error y no está cargando, renderizamos la UI principal.
    <>
      {/* Fragmento para agrupar todo sin un div extra. */}

      <form onSubmit={(e) => sendForm(e)}>
        {/* Formulario de búsqueda controlado. */}
        <input
          type="text"
          // ↑ Campo de texto para escribir el término de búsqueda.
          placeholder="Search Song"
          // ↑ Placeholder que guía al usuario.
          value={search}
          // ↑ Valor vinculado al estado "search".
          onChange={(e) => setSearch(e.target.value)}
          // ↑ Actualiza "search" cada vez que el usuario escribe.
        />
        <button type="submit">Buscar</button>
        {/* ↑ Botón para enviar el formulario (ahora mismo solo previene recarga). */}
      </form>

      {!loading && !error && filteredSongs.length === 0 && (
        // ↑ Si ya cargó, no hay error y el filtro no encontró nada...
        <p>No hay resultados</p>
        // ↑ ...mostramos este mensaje.
      )}

      <CardList
        songs={filteredSongs}
        // ↑ Pasamos la lista filtrada para la sección principal.
        onLike={handleLike}
        // ↑ Función para dar "Like" (agregar a favoritos).
        onDelete={handleDelete}
        // ↑ Función para eliminar (solo la usa el botón de cada CardSong).
        isFavorite={false}
        // ↑ Esta lista NO es la de favoritos.
      ></CardList>

      <h2>Canciones Favoritas</h2>
      {/* ↑ Título de la sección de favoritos. */}

      {favorites.length === 0 ? (
        // ↑ Si no hay favoritas todavía...
        <p>No hay canciones favoritas</p>
        // ↑ ...mostramos este mensaje.
      ) : (
        // ↑ Si existen favoritas, mostramos una CardList con esas canciones.
        <CardList
          songs={favorites}
          // ↑ Lista de favoritas.
          onDelete={handleDelete}
          // ↑ Pasamos la función para poder eliminar desde la tarjeta.
          isFavorite={true}
          // ↑ Indicamos que esta lista es de favoritos (así sale el botón "Eliminar").
        />
      )}
    </>
  );
}

export default App;
// ↑ Exportamos el componente principal.
