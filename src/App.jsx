import { useReducer, useState, useEffect, useMemo, useCallback } from "react";
import useFetchPhotos from "./hooks/useFetchPhotos";
import { favouritesReducer } from "./reducer/favouritesReducer";
import Gallery from "./components/Gallery";
import SearchBar from "./components/SearchBar";
import Spinner from "./components/Spinner";

function App() {
  const { photos, loading, error } = useFetchPhotos();

  const [search, setSearch] = useState("");

  const [favourites, dispatch] = useReducer(
    favouritesReducer,
    JSON.parse(localStorage.getItem("favourites")) || [],
  );

  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(search.toLowerCase()),
    );
  }, [photos, search]);

  if (loading) return <Spinner />;
  if (error) return <p className="p-6">{error}</p>;

  return (
    <div className="min-h-screen bg-[#0f0f13] text-gray-100">
      {/* Header */}
      <div className=" py-10 text-center shadow-lg">
        <h1 className="text-4xl font-bold">Photo Gallery</h1>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-10">
        <SearchBar value={search} onChange={handleSearch} />

        <Gallery
          photos={filteredPhotos}
          favourites={favourites}
          dispatch={dispatch}
        />
      </div>
    </div>
  );
}

export default App;
