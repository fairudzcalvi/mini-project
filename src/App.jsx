import { useState, useEffect } from "react";
import MovieCard from "./components/Moviecard.jsx";

function App() {
  const [movies, setMovies] = useState(() => {
    const saved = localStorage.getItem("movies");
    return saved ? JSON.parse(saved) : [];
  });

  const [newMovie, setNewMovie] = useState({ title: "", year: "", rating: "" });

  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(movies));
  }, [movies]);

  const handleAddMovie = (e) => {
    e.preventDefault();
    if (!newMovie.title || !newMovie.year || !newMovie.rating) return;
    setMovies([...movies, { id: Date.now(), ...newMovie }]);
    setNewMovie({ title: "", year: "", rating: "" });
  };

  const handleRemoveMovie = (id) => setMovies(movies.filter((m) => m.id !== id));

  const accent = "#7C3AED";
  const cardBg = "#23272f";
  const pageBg = "#181A20";

  return (
    <div style={{display: "flex",flexDirection: "column",alignItems: "center",padding: "40px 20px",minHeight: "100vh",background: pageBg,color: "#FAFAFA"}}>
      <h1 style={{ fontSize: "2.8rem", fontWeight: 700, marginBottom: 32 }}>Movie List App</h1>

      <form onSubmit={handleAddMovie} style={{display: "flex",flexWrap: "wrap",gap: 12,background: cardBg,padding: 20,borderRadius: 12,maxWidth: 800,width: "100%",marginBottom: 40,justifyContent: "center"}}>
        {["title", "year", "rating"].map((field) => (
          <input key={field} type={field === "title" ? "text" : "number"} placeholder={field.charAt(0).toUpperCase() + field.slice(1)} value={newMovie[field]} onChange={(e) => setNewMovie({ ...newMovie, [field]: e.target.value })} style={{ flex: field === "title" ? 2 : 1, padding: 12, borderRadius: 8, border: `1.5px solid ${accent}`, outline: "none", background: "#EDE9FE", color: "#222", }}/>
        ))}

        <button style={{ background: accent, color: "#fff", border: "none", borderRadius: 8, padding: "0 24px", fontWeight: 600, cursor: "pointer", fontSize: "1rem",}}>Add Movie</button>
      </form>

      <div style={{display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", width: "100%", maxWidth: 1000,
      }}>
        {movies.map((movie) => (
          <MovieCard key={movie.id} {...movie} onRemove={handleRemoveMovie} accent={accent} cardBg={cardBg} />
        ))}
      </div>
    </div>
  );
}

export default App;
